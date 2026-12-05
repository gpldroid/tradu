# Tradu Web

A static browser-based companion to the Tradu Android app.

## Features

- Text input and translation between languages supported by the configured provider.
- Speech input through the browser Web Speech API where available.
- Speech playback through the device's SpeechSynthesis voices.
- Language swapping, clear, copy, responsive layout, Arabic/English interface.
- Uses the browser's built-in Translator API when available; otherwise uses a configured LibreTranslate-compatible endpoint.

## Translation provider setup

1. Open Tradu and select Settings.
2. Enter the HTTPS URL of a LibreTranslate-compatible `/translate` endpoint.
3. Optionally enter an API key. The key is kept in page memory only and is not written to localStorage.
4. Save the settings and test the connection.

The endpoint URL is stored in local browser storage. Translation text is sent to that endpoint when the browser's built-in Translator API is unavailable. Choose a provider whose data handling policy you accept. A self-hosted LibreTranslate service is recommended for deployments requiring control over translation traffic.

## Browser requirements and differences from Android

- Serve the page over HTTPS (GitHub Pages does this) for microphone permissions.
- Speech recognition is not supported in every browser and may use the browser vendor's remote recognition service.
- Speech synthesis voices are supplied by the operating system/browser and vary by device.
- The browser Translator API is experimental/limited to selected browser versions and language packs.
- LibreTranslate availability, supported languages, CORS, API-key requirements, quotas, and privacy depend on the endpoint operator.
- Unlike the Android app's ML Kit models, this web page does not bundle offline translation models.

## Deploy

The workflow `.github/workflows/deploy-pages.yml` publishes the contents of this directory to GitHub Pages after changes are merged to `main`. In repository Settings → Pages, select **GitHub Actions** as the build and deployment source if it is not already selected.

Expected URL: `https://gpldroid.github.io/tradu/`
