# Tradu — Android Voice Translator

Tradu is a free Android voice-translation app built with Kotlin, Android SpeechRecognizer, Google ML Kit on-device Translation, and Android TextToSpeech.

## Planned build configuration

- Kotlin 2.0.21
- Android Gradle Plugin 8.9.2
- Gradle 8.11.1
- JDK 17; compile/target SDK 35; minimum SDK 23
- ML Kit Translate 17.0.3

The first CI build will produce a debug APK as a GitHub Actions artifact. A production-signed release requires signing credentials supplied by the repository owner; no signing secrets are assumed or generated.

## Build

The GitHub Actions workflow builds the debug APK. Once the workflow completes, download `tradu-debug-apk` from the run's Artifacts section.

## Translation and speech notes

Translation runs on-device after the required language models have been downloaded. Speech recognition and text-to-speech language availability depend on the Android device's installed speech services and voice data.

## License

Add the project's chosen license before distributing source or binaries publicly.
