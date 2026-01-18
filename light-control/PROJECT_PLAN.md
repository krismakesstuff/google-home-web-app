# Light Control Dashboard

A desktop-first web app for controlling smart lights without reaching for your phone.

## Overview

When you're at your computer and want to adjust your lights, pulling out your phone feels unnecessary. This web app provides quick, keyboard-friendly access to your smart lights through a clean dashboard. It supports Google Smart Home devices and provides a demo mode for development and testing.

## Core Features

| Feature | Description |
|---------|-------------|
| Light Dashboard | Grid view of all connected lights with on/off toggles and brightness |
| Quick Actions | Keyboard shortcuts for common actions (all off, all on, presets) |
| Room Groups | Organize lights by room for batch control |
| Brightness Control | Slider control with visual feedback |
| Demo Mode | Fully functional simulation for development without real devices |
| Dark Theme | Easy on the eyes, especially at night when adjusting lights |

## Technical Stack

- **Framework**: Vite + React + TypeScript
- **Styling**: Tailwind CSS (fast prototyping, dark mode built-in)
- **State**: Zustand (lightweight, no boilerplate)
- **Auth**: Google OAuth 2.0 via `@react-oauth/google`
- **API**: Google Smart Device Management API (for compatible devices)
- **Why**: Standard modern stack, fast development, good DX

## Architecture Notes

### Google Smart Home Integration

Google's Smart Device Management API allows controlling Nest and partner devices. Requirements:
1. Google Cloud Project with Device Access enabled
2. OAuth 2.0 consent screen configured
3. Device Access Project ($5 one-time fee at partner.google.com/nest)

For MVP, we provide:
- **Demo Mode**: Simulated devices that behave like real ones
- **Real Mode**: Connect with Google OAuth when user provides their own credentials

### Device Control Flow

```
User Action → UI State Update (optimistic) → API Call → Confirm/Rollback
```

## MVP Scope

### Phase 1: Foundation
- [x] Create project structure with Vite + React + TypeScript
- [x] Set up Tailwind CSS with dark theme
- [x] Create basic app layout with header and main content area
- [x] Implement Zustand store for device state

### Phase 2: Core Features
- [x] Build light card component with toggle and brightness
- [x] Create room grouping functionality
- [x] Add demo mode with simulated devices
- [x] Implement keyboard shortcuts (Ctrl+Shift+O = all off, etc.)

### Phase 3: Google Integration
- [x] Add Google OAuth login flow
- [x] Implement device discovery from Google Smart Home
- [x] Create API service for device control
- [x] Add connection status indicator

### Phase 4: Polish
- [x] Add loading states and error handling
- [x] Implement device state persistence (localStorage)
- [x] Add responsive design for different screen sizes
- [x] Create setup instructions for Google Cloud configuration
