package com.gpldroid.tradu

import android.Manifest
import android.app.Activity
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Bundle
import android.speech.RecognitionListener
import android.speech.RecognizerIntent
import android.speech.SpeechRecognizer
import android.speech.tts.TextToSpeech
import android.view.View
import android.widget.AdapterView
import android.widget.ArrayAdapter
import android.widget.Button
import android.widget.EditText
import android.widget.Spinner
import android.widget.TextView
import android.widget.Toast
import com.google.mlkit.common.model.DownloadConditions
import com.google.mlkit.nl.translate.Translation
import com.google.mlkit.nl.translate.Translator
import com.google.mlkit.nl.translate.TranslatorOptions
import com.google.mlkit.nl.translate.TranslateLanguage
import java.util.Locale

class MainActivity : Activity(), TextToSpeech.OnInitListener {
    private data class LanguageOption(val code: String, val label: String) {\n        override fun toString(): String = label\n    }

    private lateinit var sourceSpinner: Spinner
    private lateinit var targetSpinner: Spinner
    private lateinit var sourceText: EditText
    private lateinit var translatedText: TextView
    private lateinit var statusText: TextView
    private lateinit var microphoneButton: Button

    private var languages: List<LanguageOption> = emptyList()
    private var translator: Translator? = null
    private var speechRecognizer: SpeechRecognizer? = null
    private var textToSpeech: TextToSpeech? = null
    private var ttsReady = false
    private var isListening = false

    private val sourceLanguage: String
        get() = (sourceSpinner.selectedItem as? LanguageOption)?.code ?: TranslateLanguage.ENGLISH

    private val targetLanguage: String
        get() = (targetSpinner.selectedItem as? LanguageOption)?.code ?: TranslateLanguage.ARABIC

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        sourceSpinner = findViewById(R.id.spinnerSourceLanguage)
        targetSpinner = findViewById(R.id.spinnerTargetLanguage)
        sourceText = findViewById(R.id.etSourceText)
        translatedText = findViewById(R.id.tvTranslatedText)
        statusText = findViewById(R.id.tvStatus)
        microphoneButton = findViewById(R.id.btnMicrophone)

        setupLanguages()
        findViewById<Button>(R.id.btnSwapLanguages).setOnClickListener { swapLanguages() }
        findViewById<Button>(R.id.btnTranslate).setOnClickListener { translateText() }
        findViewById<Button>(R.id.btnSpeakTranslation).setOnClickListener { speakTranslation() }
        microphoneButton.setOnClickListener { toggleListening() }

        textToSpeech = TextToSpeech(this, this)
    }

    private fun setupLanguages() {
        val displayLocale = Locale.getDefault()
        languages = TranslateLanguage.getAllLanguages()
            .map { code ->
                val languageLocale = Locale.forLanguageTag(code)
                LanguageOption(code, languageLocale.getDisplayName(displayLocale)
                    .replaceFirstChar { if (it.isLowerCase()) it.titlecase(displayLocale) else it.toString() })
            }
            .sortedBy { it.label.lowercase(displayLocale) }

        val adapter = ArrayAdapter(this, android.R.layout.simple_spinner_item, languages)
        adapter.setDropDownViewResource(android.R.layout.simple_spinner_dropdown_item)
        sourceSpinner.adapter = adapter
        targetSpinner.adapter = adapter

        sourceSpinner.setSelection(languages.indexOfFirst { it.code == TranslateLanguage.ENGLISH }.coerceAtLeast(0))
        targetSpinner.setSelection(languages.indexOfFirst { it.code == TranslateLanguage.ARABIC }.coerceAtLeast(0))

        val selectionListener = object : AdapterView.OnItemSelectedListener {
            override fun onNothingSelected(parent: AdapterView<*>?) = Unit
            override fun onItemSelected(parent: AdapterView<*>?, view: View?, position: Int, id: Long) {
                translator?.close()
                translator = null
            }
        }
        sourceSpinner.onItemSelectedListener = selectionListener
        targetSpinner.onItemSelectedListener = selectionListener
    }

    override fun onInit(status: Int) {
        ttsReady = status == TextToSpeech.SUCCESS
        if (ttsReady) updateTtsLanguage()
    }

    private fun updateTtsLanguage() {
        val locale = Locale.forLanguageTag(targetLanguage)
        val result = textToSpeech?.setLanguage(locale)
        if (result == TextToSpeech.LANG_MISSING_DATA || result == TextToSpeech.LANG_NOT_SUPPORTED) {
            statusText.text = "Text-to-speech voice is unavailable for this language on this device."
        }
    }

    private fun translateText() {
        val input = sourceText.text.toString().trim()
        if (input.isEmpty()) {
            sourceText.error = "Enter text or use the microphone"
            return
        }
        if (sourceLanguage == targetLanguage) {
            translatedText.text = input
            statusText.text = "Source and target languages are the same."
            return
        }

        translator?.close()
        val options = TranslatorOptions.Builder()
            .setSourceLanguage(sourceLanguage)
            .setTargetLanguage(targetLanguage)
            .build()
        val currentTranslator = Translation.getClient(options)
        translator = currentTranslator
        findViewById<Button>(R.id.btnTranslate).isEnabled = false
        statusText.text = "Preparing translation model…"

        val conditions = DownloadConditions.Builder().build()
        currentTranslator.downloadModelIfNeeded(conditions)
            .addOnSuccessListener {
                if (translator !== currentTranslator) return@addOnSuccessListener
                statusText.text = "Translating…"
                currentTranslator.translate(input)
                    .addOnSuccessListener { result ->
                        if (translator !== currentTranslator) return@addOnSuccessListener
                        translatedText.text = result
                        statusText.text = "Translation complete"
                        updateTtsLanguage()
                    }
                    .addOnFailureListener { error ->
                        if (translator !== currentTranslator) return@addOnFailureListener
                        statusText.text = "Translation failed: ${error.localizedMessage ?: "unknown error"}"
                    }
                    .addOnCompleteListener {
                        findViewById<Button>(R.id.btnTranslate).isEnabled = true
                    }
            }
            .addOnFailureListener { error ->
                if (translator !== currentTranslator) return@addOnFailureListener
                statusText.text = "Could not download language model: ${error.localizedMessage ?: "check your connection"}"
                findViewById<Button>(R.id.btnTranslate).isEnabled = true
            }
    }

    private fun swapLanguages() {
        val oldSource = sourceLanguage
        val oldTarget = targetLanguage
        val sourceIndex = languages.indexOfFirst { it.code == oldTarget }
        val targetIndex = languages.indexOfFirst { it.code == oldSource }
        if (sourceIndex >= 0) sourceSpinner.setSelection(sourceIndex)
        if (targetIndex >= 0) targetSpinner.setSelection(targetIndex)
        val oldInput = sourceText.text.toString()
        val oldOutput = translatedText.text.toString()
        sourceText.setText(oldOutput.takeIf { it.isNotBlank() && it != getString(R.string.translation_placeholder) } ?: oldInput)
        translatedText.text = oldInput.ifBlank { getString(R.string.translation_placeholder) }
        updateTtsLanguage()
    }

    private fun toggleListening() {
        if (isListening) {
            speechRecognizer?.stopListening()
            statusText.text = "Processing speech…"
            return
        }
        if (!SpeechRecognizer.isRecognitionAvailable(this)) {
            statusText.text = "Speech recognition is not available on this device."
            return
        }
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(arrayOf(Manifest.permission.RECORD_AUDIO), REQUEST_RECORD_AUDIO)
            return
        }
        startListening()
    }

    private fun startListening() {
        if (speechRecognizer == null) {
            speechRecognizer = SpeechRecognizer.createSpeechRecognizer(this).also { recognizer ->
                recognizer.setRecognitionListener(object : RecognitionListener {
                    override fun onReadyForSpeech(params: Bundle?) {
                        isListening = true
                        microphoneButton.text = getString(R.string.stop_listening)
                        statusText.text = "Listening…"
                    }
                    override fun onBeginningOfSpeech() { statusText.text = "Listening…" }
                    override fun onRmsChanged(rmsdB: Float) = Unit
                    override fun onBufferReceived(buffer: ByteArray?) = Unit
                    override fun onEndOfSpeech() { statusText.text = "Processing speech…" }
                    override fun onError(error: Int) {
                        isListening = false
                        microphoneButton.text = getString(R.string.listen)
                        statusText.text = "Speech recognition error ($error). Try again."
                    }
                    override fun onResults(results: Bundle?) {
                        isListening = false
                        microphoneButton.text = getString(R.string.listen)
                        val matches = results?.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION)
                        val recognized = matches?.firstOrNull().orEmpty()
                        if (recognized.isNotBlank()) {
                            sourceText.setText(recognized)
                            translateText()
                        } else {
                            statusText.text = "No speech was recognized."
                        }
                    }
                    override fun onPartialResults(partialResults: Bundle?) = Unit
                    override fun onEvent(eventType: Int, params: Bundle?) = Unit
                })
            }
        }

        val intent = Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).apply {
            putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
            putExtra(RecognizerIntent.EXTRA_LANGUAGE, sourceLanguage)
            putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, sourceLanguage)
            putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, false)
            putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1)
        }
        try {
            isListening = true
            microphoneButton.text = getString(R.string.stop_listening)
            speechRecognizer?.startListening(intent)
            statusText.text = "Starting microphone…"
        } catch (error: Exception) {
            isListening = false
            microphoneButton.text = getString(R.string.listen)
            statusText.text = "Could not start speech recognition: ${error.localizedMessage}"
        }
    }

    private fun speakTranslation() {
        val text = translatedText.text.toString().trim()
        if (text.isEmpty() || text == getString(R.string.translation_placeholder)) return
        if (!ttsReady) {
            statusText.text = "Text-to-speech is not ready on this device."
            return
        }
        updateTtsLanguage()
        val result = textToSpeech?.speak(text, TextToSpeech.QUEUE_FLUSH, null, "tradu-output")
        if (result == TextToSpeech.ERROR) statusText.text = "Could not play this translation."
    }

    override fun onRequestPermissionsResult(
        requestCode: Int,
        permissions: Array<out String>,
        grantResults: IntArray
    ) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults)
        if (requestCode == REQUEST_RECORD_AUDIO) {
            if (grantResults.firstOrNull() == PackageManager.PERMISSION_GRANTED) {
                startListening()
            } else {
                statusText.text = "Microphone permission is required for voice input."
            }
        }
    }

    override fun onDestroy() {
        isListening = false
        speechRecognizer?.destroy()
        speechRecognizer = null
        translator?.close()
        translator = null
        textToSpeech?.stop()
        textToSpeech?.shutdown()
        textToSpeech = null
        super.onDestroy()
    }

    companion object {
        private const val REQUEST_RECORD_AUDIO = 1001
    }
}
