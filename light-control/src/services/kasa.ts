import type { Light, Room } from '../types';

const API_BASE = 'http://localhost:8001/api';

interface KasaDevice {
  id: string;
  ip: string;
  name: string;
  model: string;
  is_on: boolean;
  is_dimmable: boolean;
  brightness: number | null;
}

interface DevicesResponse {
  devices: KasaDevice[];
}

export async function discoverDevices(): Promise<{ lights: Light[]; rooms: Room[] }> {
  const response = await fetch(`${API_BASE}/devices`);

  if (!response.ok) {
    throw new Error('Failed to discover devices. Is the backend running?');
  }

  const data: DevicesResponse = await response.json();

  const lights: Light[] = data.devices.map((device) => ({
    id: device.ip, // Use IP as ID for direct addressing
    name: device.name,
    room: 'all', // Kasa doesn't have rooms, group all together
    isOn: device.is_on,
    brightness: device.brightness ?? 100,
    supportsColor: false, // HS103 doesn't support color
    supportsBrightness: device.is_dimmable,
    isOnline: true,
  }));

  // Create a single room for all devices
  const rooms: Room[] = lights.length > 0
    ? [{ id: 'all', name: 'All Devices', lightIds: lights.map(l => l.id) }]
    : [];

  return { lights, rooms };
}

export async function toggleDevice(ip: string): Promise<boolean> {
  const response = await fetch(`${API_BASE}/devices/${ip}/toggle`, {
    method: 'POST',
  });

  if (!response.ok) return false;

  const data = await response.json();
  return data.is_on;
}

export async function setDeviceState(ip: string, on: boolean): Promise<boolean> {
  const response = await fetch(`${API_BASE}/devices/${ip}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ on }),
  });

  return response.ok;
}

export async function setDeviceBrightness(ip: string, brightness: number): Promise<boolean> {
  const response = await fetch(`${API_BASE}/devices/${ip}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ brightness }),
  });

  return response.ok;
}

export async function allDevicesOn(): Promise<boolean> {
  const response = await fetch(`${API_BASE}/all/on`, { method: 'POST' });
  return response.ok;
}

export async function allDevicesOff(): Promise<boolean> {
  const response = await fetch(`${API_BASE}/all/off`, { method: 'POST' });
  return response.ok;
}
