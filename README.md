This is a new [**React Native**](https://reactnative.dev) project, bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

### React Native image gallery application demonstrating

1- architectural best practices,
2- Redux state management,
3- GraphQL integration via Apollo Client,
4- Reanimated animations, and
5- A custom Android & ios native bridge module.

## Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                     React Native UI                     │
│   Screens  →  Components  →  Hooks  →  Store Selectors  │
└─────────────────────────────┬───────────────────────────┘
                              │ dispatch / select
┌─────────────────────────────▼───────────────────────────┐
│                    Redux (RTK + Persist)                │
│   authSlice  │  gallerySlice  │  deviceSlice            │
└──────┬──────────────┬───────────────────────────────────┘
       │              │ setPhotos (after fetch)
       │   ┌──────────▼──────────────────────┐
       │   │   Apollo Client (GraphQL)       │
       │   └─────────────────────────────────┘
       │
┌──────▼─────────────────────────────────────────────────┐
│  Native Bridge (Android & Ios)                         │
│  DeviceDetailsModule.kt  →  DeviceDetailsPackage.kt    │
│  JS Wrapper: src/modules/DeviceDetails.ts              │
└────────────────────────────────────────────────────────┘
```

**Key principle:** Apollo is the transport layer. Redux is the source of truth. When a GraphQL query succeeds, `onCompleted` dispatches the normalized result into Redux. All screens read from Redux - never from Apollo cache directly. This prevents scattered cache reads from becoming implicit state.

---

## Tech Stack

| Category   | Library                         | Rationale                                              |
| ---------- | ------------------------------- | ------------------------------------------------------ |
| Framework  | React Native CLI 0.85.2         | Optional                                               |
| Language   | TypeScript                      | Strict mode, full type safety                          |
| State      | Redux Toolkit + Redux Persist   | RTK eliminates boilerplate; Persist survives app kills |
| GraphQL    | Apollo Client 3                 | Required; configured with InMemoryCache type policies  |
| Forms      | react-hook-form + yup           | Uncontrolled inputs = no re-render per keystroke       |
| Animations | Reanimated 3                    | 60fps on UI thread via worklets                        |
| Images     | react-native-fast-image         | Caching, priority queuing, progressive loading         |
| Navigation | React Navigation (Native Stack) | Native performance, typed params                       |

---

## Prerequisites

- **Node.js** 22+
- **JDK** 17+
- **Android Studio** with Android SDK (API 33+)
- **React Native CLI** environment configured per the [official setup guide](https://reactnative.dev/docs/environment-setup)
- An Android emulator or physical device connected via ADB

---

## Installation

```bash
# 1. Clone the repository
git clone https://github.com/{your-username}/ImageGallery.git
cd ImageGallery

# 2. Install JS dependencies
yarn install

# 3. Install iOS pods (if running on iOS)
cd ios && pod install && cd ..
```

---

## Running the App

### Android

```bash
# Start Metro bundler in one terminal
yarn start | yarn start --reset-cache

# Build and launch on Android in another terminal
yarn android
```

### iOS

```bash
yarn ios
```

---

## Native Module Setup (Android & IOS)


## Android Setup

1. Add native files

create device folder
add DeviceDetailsModule.kt
add DeviceDetailsPackage.kt // must be registered in MainApplication.kt

The `DeviceDetails` native module is implemented in Kotlin and must be registered in `MainApplication.kt`.

**Add the package to `MainApplication.kt`:**

```kotlin
// android/app/src/main/java/com/imagegallery/MainApplication.kt

// Add this import
import com.imagegallery.device.DeviceDetailsPackage

override val reactHost: ReactHost by lazy {
    getDefaultReactHost(
      context = applicationContext,
      packageList =
        PackageList(this).packages.apply {
          // Packages that cannot be autolinked yet can be added manually here, for example:
          // add(MyReactNativePackage())
          add(DeviceDetailsPackage()) // Add Package here
        },
    )
  }
```

## iOS Setup

On iOS, the module is implemented in Swift and exposed via a bridging file.

1. Add native files:

Create NativeModules folder
Add DeviceDetailsModule.swift 
Add DeviceDetailsBridge.m to expose the module to React Native

## The module exposes the following data to the JS layer:

| Field          | Type      | Description                          |
| -------------- | --------- | ------------------------------------ |
| `manufacturer` | `string`  | Device manufacturer (e.g., Samsung)  |
| `model`        | `string`  | Device model name                    |
| `osVersion`    | `string`  | Android version string               |
| `appVersion`   | `string`  | App version from build config        |
| `batteryLevel` | `number`  | Battery % (0–100), -1 if unavailable |
| `isCharging`   | `boolean` | Whether device is currently charging |
| `screenWidth`  | `number`  | Screen width in pixels               |
| `screenHeight` | `number`  | Screen height in pixels              |
| `deviceId`     | `string`  | Android Build.ID                     |

The JS-side wrapper lives in `src/modules/DeviceDetails.ts`

---

## Project Structure

```
src/
├── api/
│   ├── apollo/
│   │   ├── client.ts          # Apollo singleton with cache policy
│   │   └── queries/
│   │       └── photos.ts      # GQL query definitions
│   └── types/
│       └── normalizers.ts     # API → domain model transformation
├── components/
│   ├── common/                # Shared primitives (Button, Input, etc.)
│   ├── gallery/               # Gallery-specific (ImageCard, LikeButton)
│   └── details/               # Details-specific (AnimatedImage, ImageModal)
├── hooks/
│   ├── useDeviceDetails.ts    # Native bridge abstraction
│   ├── useImageLike.ts        # Like toggle + optimistic update
├── modules/
│   └── DeviceDetails.ts       # JS wrapper for native module
├── navigation/
│   ├── RootNavigator.tsx      # Auth-gated root navigator
│   ├── AuthNavigator.tsx      # Pre-auth stack
│   └── AppNavigator.tsx       # Post-auth stack
├── screens/
│   ├── Auth/RegisterScreen/   # Form + validation schema
│   ├── Gallery/               # Apollo fetch → Redux → FlatList
│   └── Details/               # Animated detail view + device info
├── store/
|   |── persistConfig.ts       # persistor
│   ├── index.ts               # Store config
│   ├── rootReducer.ts         # combine reducers
│   ├── hooks.ts               # Typed useAppDispatch / useAppSelector
│   └── slices/                # authSlice, gallerySlice, deviceSlice
├── theme/                     # Design (colors, spacing, typography)
├── types/                     # Domain types + navigation types
└── utils/                     # Pure validators + formatters
```

---

## Key Engineering Decisions

### 1. Apollo as Transport, Redux as Truth

Apollo's `onCompleted` callback dispatches normalized data to Redux. Screens select from Redux exclusively. This means:
- One read path regardless of caching strategy
- Redux DevTools shows the full app state
- No "split brain" between Apollo cache and component state

### 2. Yup Schema in Its Own File

`registerSchema.ts` is decoupled from `RegisterScreen.tsx`. This means the validation contract can be unit-tested without mounting any React component, and schema changes are isolated from UI changes.

### 3. Native Module Wrapped in a Hook

`useDeviceDetails` abstracts the native bridge call. Screens never import from `NativeModules` directly. This enables:
- Testing by mocking the hook, not the native module
- iOS fallback in one place
- Future swap to `react-native-device-info` without touching screens

### 4. Optimistic Like Updates

`useImageLike` dispatches two actions simultaneously: `toggleLike` (adds/removes the ID) and `updatePhotoLikes` (adjusts the count). The UI feels instant without a round-trip. In production, a failed API call would dispatch a rollback action.

### 5. Redux Persist Whitelist

Only `auth` and `gallery` slices are persisted. Within `gallery`, the liked IDs survive restarts (important UX) but the photo list re-fetches fresh on each launch. Device info is never persisted — it's cheap to re-query from the native module.

### 6. FlatList Performance

`getItemLayout`, `removeClippedSubviews`, `maxToRenderPerBatch`, `windowSize`, and `initialNumToRender` are all configured. `ImageCard` is `React.memo`'d. `renderItem` and `keyExtractor` are `useCallback`'d to prevent referential changes causing unnecessary re-renders.

### 7. Reanimated 3 Worklets

All animations use `useSharedValue` and `useAnimatedStyle` — the modern Reanimated 3 API. Animations run on the UI thread via worklets, avoiding the JS bridge entirely for 60fps performance even during heavy JS work.

---

## Feature Walkthrough

### Registration Screen
- react-hook-form with `mode: 'onBlur'` — validates on field blur, not on every keystroke
- Keyboard `returnKeyType` chains inputs: Name → Email → Phone → Password → Submit
- `KeyboardAvoidingView` with platform-specific behavior

### Gallery Screen
- Skeleton shimmer on initial load (no spinner flash)
- Pull-to-refresh calls Apollo `refetch()` which re-triggers `onCompleted` → Redux update
- 2-column FlatList with stable key extraction and layout optimization

### Image Detail Screen
- Three animations: 
(1) hero image spring zoom on mount, 
(2) content slide-up with delay, 
- Reads photo from Redux store — zero additional network requests
- Device info panel at bottom populated via native bridge

### Like System
- Persisted across app restarts via Redux Persist
- Optimistic UI — instant feedback, count updates immediately
- Visual state: filled ❤️ / outline 🤍 with heart burst animation on like

---

## Data Normalization (Photos)

API response is normalized before use in the app to ensure a consistent and UI-friendly data structure.

### Purpose

The API does not provide all required UI fields (like `author`, `description`, `likes`). This function:

* Maps API data to app model
* Adds fallback values for missing fields
* Generates extra UI-friendly data

---

### Output Structure

Each photo is normalized into:

| Field          | Description                       |
| -------------- | --------------------------------- |
| `id`           | Unique photo ID                   |
| `title`        | Photo title from API              |
| `url`          | Full image URL                    |
| `thumbnailUrl` | Thumbnail image URL               |
| `author`       | User name or `"Unknown Artist"`   |
| `description`  | Auto-generated description for UI |
| `likes`        | Stable pseudo-random like count   |

---

###  Key Enhancements

* **Author fallback:** Uses `"Unknown Artist"` if missing
* **Description generation:** Creates meaningful UI text when API lacks it
* **Likes generation:** Deterministic value based on `id + index` for consistency

---

###  Function

```ts
normalizePhoto(raw, index?): Photo
```

---

### Summary

Ensures all photo data is consistent, complete, and ready for UI rendering regardless of API limitations.
