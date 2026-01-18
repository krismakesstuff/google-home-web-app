import { create } from 'zustand';
import type { AppState, Light, Room, GoogleUser } from '../types';
import { DEMO_LIGHTS, DEMO_ROOMS } from '../services/demo';
import * as kasa from '../services/kasa';

const STORAGE_KEY = 'light-control-state';

interface StoredState {
  lights: Light[];
  rooms: Room[];
  isDemo: boolean;
}

export const useAppStore = create<AppState>((set, get) => ({
  // Initial state
  isDemo: true,
  isConnected: false,
  isLoading: false,
  error: null,
  user: null,
  accessToken: null,
  lights: [],
  rooms: [],

  // Setters
  setDemo: (isDemo) => {
    set({ isDemo });
    if (isDemo) {
      set({ lights: DEMO_LIGHTS, rooms: DEMO_ROOMS, isConnected: true });
    }
  },

  setConnected: (isConnected) => set({ isConnected }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),

  setUser: (user: GoogleUser | null) => set({ user }),
  setAccessToken: (accessToken: string | null) => set({ accessToken }),

  setLights: (lights: Light[]) => set({ lights }),
  setRooms: (rooms: Room[]) => set({ rooms }),

  // Light actions
  toggleLight: (id: string) => {
    const { lights, isDemo } = get();
    const light = lights.find((l) => l.id === id);
    if (!light || !light.isOnline) return;

    const newIsOn = !light.isOn;

    // Optimistic update
    set({
      lights: lights.map((l) =>
        l.id === id ? { ...l, isOn: newIsOn } : l
      ),
    });

    // If not demo mode, make Kasa API call
    if (!isDemo) {
      kasa.setDeviceState(id, newIsOn).catch(() => {
        // Rollback on failure
        set({
          lights: get().lights.map((l) =>
            l.id === id ? { ...l, isOn: !newIsOn } : l
          ),
        });
      });
    }

    get().saveToStorage();
  },

  setBrightness: (id: string, brightness: number) => {
    const { lights, isDemo } = get();
    const light = lights.find((l) => l.id === id);
    if (!light || !light.isOnline || !light.supportsBrightness) return;

    const clampedBrightness = Math.max(0, Math.min(100, brightness));

    set({
      lights: lights.map((l) =>
        l.id === id ? { ...l, brightness: clampedBrightness } : l
      ),
    });

    if (!isDemo) {
      kasa.setDeviceBrightness(id, clampedBrightness);
    }

    get().saveToStorage();
  },

  setLightColor: (id: string, color: string) => {
    const { lights } = get();
    const light = lights.find((l) => l.id === id);
    if (!light || !light.isOnline || !light.supportsColor) return;

    set({
      lights: lights.map((l) =>
        l.id === id ? { ...l, color } : l
      ),
    });

    get().saveToStorage();
  },

  setAllLights: (isOn: boolean) => {
    const { lights, isDemo } = get();

    set({
      lights: lights.map((l) => (l.isOnline ? { ...l, isOn } : l)),
    });

    if (!isDemo) {
      if (isOn) {
        kasa.allDevicesOn();
      } else {
        kasa.allDevicesOff();
      }
    }

    get().saveToStorage();
  },

  setRoomLights: (roomId: string, isOn: boolean) => {
    const { lights, rooms, isDemo } = get();
    const room = rooms.find((r) => r.id === roomId);
    if (!room) return;

    set({
      lights: lights.map((l) =>
        room.lightIds.includes(l.id) && l.isOnline ? { ...l, isOn } : l
      ),
    });

    if (!isDemo) {
      // For Kasa, if it's the "all" room, use the batch endpoint
      if (roomId === 'all') {
        if (isOn) {
          kasa.allDevicesOn();
        } else {
          kasa.allDevicesOff();
        }
      } else {
        // Otherwise toggle individual devices
        lights
          .filter((l) => room.lightIds.includes(l.id) && l.isOnline)
          .forEach((l) => {
            kasa.setDeviceState(l.id, isOn);
          });
      }
    }

    get().saveToStorage();
  },

  // Persistence
  loadFromStorage: () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const data: StoredState = JSON.parse(stored);
        set({
          lights: data.lights,
          rooms: data.rooms,
          isDemo: data.isDemo,
          isConnected: true,
        });
      } else {
        // Default to demo mode
        set({
          lights: DEMO_LIGHTS,
          rooms: DEMO_ROOMS,
          isDemo: true,
          isConnected: true,
        });
      }
    } catch {
      // If parsing fails, use demo data
      set({
        lights: DEMO_LIGHTS,
        rooms: DEMO_ROOMS,
        isDemo: true,
        isConnected: true,
      });
    }
  },

  saveToStorage: () => {
    const { lights, rooms, isDemo } = get();
    const data: StoredState = { lights, rooms, isDemo };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  },
}));
