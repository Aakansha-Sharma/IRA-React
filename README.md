# IRA - Intelligent Reflective Assistant

A mental health companion mobile app with photorealistic AI-generated avatars, built with React Native and Expo.

## 🎯 Features

- **Photorealistic Avatars**: 6 customizable avatars with 8 emotional expressions each
- **Realistic Animations**: Breathing, blinking, micro-movements, and expression transitions
- **Daily Check-Ins**: Track mood, activities, stress levels, and notes
- **Conversational Chat**: Quick replies and preset conversation flows
- **Pattern Detection**: AI analyzes your check-ins to find mood correlations
- **Personalized Insights**: 7-day mood charts and actionable recommendations
- **Streak Tracking**: Motivational streak counter to encourage consistency
- **100% Private**: All data stored locally on device, no cloud sync

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (Mac) or Android Emulator

### Installation

```bash
# Install dependencies
npm install

# Start the development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

## 📁 Project Structure

```
IRA/
├── App.js                          # Main entry point
├── src/
│   ├── components/
│   │   └── Avatar/
│   │       ├── AvatarRenderer.js   # Avatar display with animations
│   │       └── ExpressionManager.js # Expression state management
│   ├── screens/
│   │   ├── HomeTab.js              # Home screen with mood selector
│   │   ├── CheckInTab.js           # Daily check-in form
│   │   ├── ChatTab.js              # Conversational interface
│   │   ├── InsightsTab.js          # Patterns and charts
│   │   └── Onboarding/
│   │       └── AvatarSelectionScreen.js
│   ├── services/
│   │   ├── DataManager.js          # Local storage (AsyncStorage)
│   │   ├── ResponseGenerator.js    # 50+ preset responses
│   │   └── PatternAnalyzer.js      # Mood correlation detection
│   ├── navigation/
│   │   └── AppNavigator.js         # Tab and stack navigation
│   ├── styles/
│   │   └── theme.js                # Design system
│   └── utils/
│       ├── avatarConfig.js         # Avatar metadata
│       └── sampleData.js           # Demo data
└── assets/
    └── avatars/                    # 48 avatar images (to be generated)
```

## 🎨 Avatar Images - IMPORTANT

**This app requires 48 photorealistic avatar images to be generated:**

- 6 base avatars (3 male, 3 female)
- 8 expressions per avatar (neutral, happy, very_happy, concerned, listening, thinking, encouraging, celebrating)

### Avatar Naming Convention:
```
assets/avatars/male_1_neutral.png
assets/avatars/male_1_happy.png
...
assets/avatars/female_3_celebrating.png
```

Each image should be 1024x1024px, PNG/WEBP format, <200KB file size.

## 🧠 How It Works

### Data Flow:
1. User completes daily check-in (mood, activities, stress, notes)
2. Data saved locally via AsyncStorage
3. PatternAnalyzer detects correlations (e.g., "Exercise improves mood")
4. Insights tab displays patterns and recommendations
5. Avatar expressions change based on context

### Avatar Animation System:
- **Breathing**: Continuous 4-second loop with subtle scale transform
- **Blinking**: Random intervals (3-6 seconds) with 200ms duration
- **Expression Changes**: Smooth 400ms cross-fade transitions
- **Micro-movements**: Subtle head rotation every 5-10 seconds

## 🔒 Privacy

- **No external APIs**: All processing happens on-device
- **No cloud storage**: Data never leaves your device
- **Fully offline**: Works without internet connection
