export interface Light {
  id: string;
  name: string;
  room: string;
  isOn: boolean;
  brightness: number; // 0-100
  color?: string; // hex color if supported
  supportsColor: boolean;
  supportsBrightness: boolean;
  isOnline: boolean;
}

export interface Room {
  id: string;
  name: string;
  lightIds: string[];
}

export interface GoogleUser {
  id: string;
  email: string;
  name: string;
  picture: string;
}

export interface AppState {
  // Connection
  isDemo: boolean;
  isConnected: boolean;
  isLoading: boolean;
  error: string | null;

  // User
  user: GoogleUser | null;
  accessToken: string | null;

  // Devices
  lights: Light[];
  rooms: Room[];

  // Actions
  setDemo: (isDemo: boolean) => void;
  setConnected: (isConnected: boolean) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  setUser: (user: GoogleUser | null) => void;
  setAccessToken: (token: string | null) => void;
  setLights: (lights: Light[]) => void;
  setRooms: (rooms: Room[]) => void;

  // Light actions
  toggleLight: (id: string) => void;
  setBrightness: (id: string, brightness: number) => void;
  setLightColor: (id: string, color: string) => void;
  setAllLights: (isOn: boolean) => void;
  setRoomLights: (roomId: string, isOn: boolean) => void;

  // Persistence
  loadFromStorage: () => void;
  saveToStorage: () => void;
}
