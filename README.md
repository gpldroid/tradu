# Tradu — Android Voice Translator

Tradu is a free Android voice-translation application built with Kotlin, Android SpeechRecognizer, Google ML Kit on-device Translation, and Android TextToSpeech.

## Build configuration

- Kotlin 2.0.21
- Android Gradle Plugin 8.9.2
- Gradle 8.11.1
- JDK 17
- compileSdk / targetSdk 35; minSdk 23
- ML Kit Translate 17.0.3

## Features

- Speech-to-text input through the Android speech recognition service.
- On-device translation using ML Kit language models.
- Text-to-speech playback of translated text.
- Language selectors populated from ML Kit's supported-language list.
- Runtime microphone permission request.
- Swap source and target languages.

Translation models are downloaded on demand. After a model is present on the device, translation runs locally. Speech recognition and speech synthesis language availability depend on the device's installed services and voice data.

## Build with GitHub Actions

The workflow at `.github/workflows/build.yml` provisions JDK 17, Android SDK, and Gradle 8.11.1, then builds the debug APK. The repository currently invokes the provisioned Gradle distribution directly; it does not yet contain the binary Gradle Wrapper JAR.

After a successful workflow run, download the `tradu-debug-apk` artifact from the run's Artifacts section. The debug APK is for installation/testing and is not a Play Store production release.

## Production signing

A production-signed APK or AAB requires a keystore and protected GitHub Actions secrets supplied by the repository owner. No signing credentials are embedded in the repository or generated automatically.

## Important limitations

- Android SpeechRecognizer availability, language coverage, and network/offline behavior vary by device and recognition provider.
- TextToSpeech requires a compatible installed voice for the selected target language.
- ML Kit translation is intended for casual translation; quality varies by language pair and context.
- Add a project license before redistributing source or binaries.
