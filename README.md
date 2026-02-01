# PoM Player

**PoM Player** is a feature-rich, modern YouTube client built with React Native. It offers a premium user experience with a sleek UI, background playback capabilities, and advanced search features.

## 🚀 Features

*   **📺 Home Feed**: Discover trending and popular videos seamlessly.
*   **🔍 Smart Search**:
    *   Real-time video search using the YouTube Data API.
    *   **Persistent Search History**: Quickly access your recent queries.
    *   User-friendly error handling for quota limits.
*   **⏯️ Advanced Video Player**:
    *   **Mini Player**: Keep watching while you browse the app.
    *   **Full Screen Experience**: Immersive playback with gesture controls.
    *   **Playback Controls**: Adjustable playback speed (0.5x - 2.0x).
    *   **Related Videos**: Infinite discovery with related content suggestions.
*   **📚 Library**: Easy access to your personalized content and history.

## 🛠️ Tech Stack

*   **Framework**: [React Native](https://reactnative.dev/)
*   **Language**: [TypeScript](https://www.typescriptlang.org/)
*   **Navigation**: [React Navigation](https://reactnavigation.org/)
*   **Video Engine**: `react-native-youtube-iframe`
*   **Networking**: Axios
*   **Icons**: `react-native-vector-icons`

## 🏁 Getting Started

### Prerequisites

*   Node.js & npm
*   React Native CLI environment (Android Studio or Xcode)
*   Watchman (for macOS)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/pom-player.git
    cd youtube
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

### 🔑 API Configuration

This app requires a **YouTube Data API v3** key to function.

1.  Go to the [Google Cloud Console](https://console.cloud.google.com/).
2.  Create a project and enable the **YouTube Data API v3**.
3.  Create an API Key (Credentials).
4.  Open `src/utils/constants.ts` and replace the key:

    ```typescript
    // src/utils/constants.ts
    export const API_KEY = "YOUR_NEW_GENERATED_API_KEY";
    ```

> [!IMPORTANT]
> If you encounter a `403 Forbidden` error during search, it likely means your API key quota has been exceeded or the key is invalid.

## 📱 Running the App

Start the Metro Bundler and your emulator/device:

**Android:**
```bash
npm run android
```

**iOS:**
```bash
npm run ios
```

## 📂 Project Structure

```
src/
├── api/             # API service calls (YouTube Data API)
├── components/      # Reusable UI components (VideoCard, MiniPlayer)
├── context/         # App-wide state (PlayerContext)
├── navigation/      # Navigation configuration
├── screens/         # Main application screens (Home, Search, Library)
└── utils/           # Helper functions and constants
```

## 🤝 Contributing

Contributions are welcome! Please fork the repository and submit a pull request for any enhancements or bug fixes.
