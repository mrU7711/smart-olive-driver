# Smart Olive Driver 🇹🇳

**Developed for the ARCAS Challenge**

Smart Olive Driver is a specialized mobile application designed for the logistics of **Tunisian olive oil**. It ensures the premium quality of Tunisia's "green gold" during transport by monitoring real-time conditions using simulated IoT sensors and AI-driven predictions.

## Features

### 🚚 Transport Management
- **View Offers**: Browse available transport jobs with details on remuneration, distance, and route.
- **Trip Management**: End-to-end flow from accepting an offer, pre-departure checks, to delivery completion.

### 🛡️ Safety & Quality Assurance
- **Pre-Departure Checklist**: Mandatory checks for documents, sensors calibration, and cargo security.
- **Departure Advisor**: AI-powered recommendations based on traffic and weather conditions.

### 📊 Real-Time Monitoring (IoT Simulation)
- **Sensor Dashboard**: Live monitoring of crucial metrics:
  - **Oil Temperature**: Alarms for overheating (potential quality loss).
  - **Vibration Levels**: Alerts for rough driving (potential agitation damage).
  - **Oil Quality**: Real-time score based on transport conditions.
- **AI Quality Predictor**:
  - Predicts the final grade of the oil (e.g., Extra Virgin, Virgin, Lampante).
  - Estimates acidity levels based on temperature and vibration history.
- **Smart Alerts**: Instant warnings for high temperature, excessive vibration, or dropping quality scores.

### 🗺️ Navigation & Tracking
- **Interactive Map**: Route visualization for pickup and delivery points.
- **Driver Score**: Gamified rating system based on driving smoothness and safety.

## Technology Stack

- **Framework**: React Native (Expo)
- **Navigation**: Expo Router
- **Language**: TypeScript
- **State Management**: React Context API
- **Maps**: React Native Maps

## Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Start the App**:
    ```bash
    npx expo start
    ```

3.  **Run on Device/Emulator**:
    - Scan the QR code with the Expo Go app (Android/iOS).
    - Or press `a` for Android Emulator / `i` for iOS Simulator.
