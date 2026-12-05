# Tradu — Voice Translator for Android and Web

Tradu is a free voice-translation project with a native Android app and a responsive browser-based companion.

## Android application

Built with Kotlin, Android SpeechRecognizer, Google ML Kit on-device Translation, and Android TextToSpeech.

- Kotlin 2.0.21 / Android Gradle Plugin 8.9.2 / Gradle 8.11.1
- JDK 17; compileSdk / targetSdk 35; minSdk 23
- ML Kit Translate 17.0.3
- Runtime microphone permission, source/target language selection, language swapping, translation, and speech playback.

Translation models are downloaded on demand. Speech recognition and speech synthesis availability depend on device services and installed voice data.

## Web application

The responsive Arabic/English web app is in `web/`. It includes text translation, browser speech recognition, speech playback, language selection and swapping, copy/clear controls, and translation provider settings.

- Uses the browser Translator API when it is available.
- Otherwise connects to a LibreTranslate-compatible endpoint configured by the user.
- Speech recognition and speech synthesis depend on browser/device support.
- Web translation is not equivalent to ML Kit offline translation: the web app does not bundle offline translation models and sends text to the configured translation provider when browser-native translation is unavailable.

See [web/README.md](web/README.md) for provider configuration, privacy notes, and deployment details.

## GitHub Actions

- `.github/workflows/build.yml` builds the Android debug APK and uploads `tradu-debug-apk` as an artifact.
- `.github/workflows/deploy-pages.yml` deploys the `web/` directory to GitHub Pages when changes are merged into `main`.

Expected web URL: https://gpldroid.github.io/tradu/

If GitHub Pages is not already configured, set Repository Settings → Pages → Build and deployment → Source to **GitHub Actions**.

## Production signing

A production-signed Android APK or AAB requires a keystore and protected GitHub Actions secrets supplied by the repository owner. No signing credentials are embedded in the repository or generated automatically.

## Important limitations

- Android speech services and browser speech APIs vary by platform, language, and installed voice data.
- The browser translation endpoint must support the LibreTranslate API and CORS for the deployed site origin.
- Translation quality varies by language pair and context.
- Add a project license before redistributing source or binaries.
