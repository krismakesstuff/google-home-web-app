# Light Control Dashboard

A desktop-first web app for controlling smart lights without reaching for your phone.

![Light Control Dashboard](https://via.placeholder.com/800x400/1f2937/f9a825?text=Light+Control+Dashboard)

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173 - the app starts in **Demo Mode** with simulated devices.

## Features

- **Quick Controls**: Toggle lights, adjust brightness, change colors
- **Room Groups**: Organize lights by room with batch controls
- **Keyboard Shortcuts**:
  - `Ctrl+Shift+O` - All lights off
  - `Ctrl+Shift+I` - All lights on
- **Dark Theme**: Easy on the eyes, especially at night
- **Persistent State**: Your light states are saved locally

## Connecting Real Devices

The app can connect to Google Smart Home devices. Setup requires:

### 1. Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable the **Smart Device Management API**

### 2. Device Access Console

1. Go to [Device Access Console](https://console.nest.google.com/device-access)
2. Pay the one-time $5 registration fee
3. Create a Device Access project
4. Note your **Project ID**

### 3. OAuth Credentials

1. In Google Cloud Console, go to **APIs & Services > Credentials**
2. Create an **OAuth 2.0 Client ID** (Web application)
3. Add `http://localhost:5173` to Authorized JavaScript origins
4. Note your **Client ID**

### 4. Environment Variables

Create `.env` in the project root:

```env
VITE_GOOGLE_CLIENT_ID=your-client-id-here
VITE_GOOGLE_DEVICE_ACCESS_PROJECT_ID=your-project-id-here
```

### 5. Link Your Account

1. Start the app with `npm run dev`
2. Click Settings (gear icon)
3. Click "Continue with Google"
4. Authorize access to your smart home devices

## Technical Details

- **Framework**: React 18 + TypeScript
- **Bundler**: Vite
- **Styling**: Tailwind CSS
- **State**: Zustand
- **Auth**: @react-oauth/google
- **API**: Google Smart Device Management API

## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Supported Devices

Works with any light device connected to Google Home that supports:
- On/Off control
- Brightness adjustment (if device supports it)
- Color control (if device supports it)

This includes smart bulbs from: Philips Hue, LIFX, TP-Link, Wiz, and many others when connected through Google Home.

## License

MIT
