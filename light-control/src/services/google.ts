import type { Light, Room, GoogleUser } from '../types';

const DEVICE_ACCESS_PROJECT_ID = import.meta.env.VITE_GOOGLE_DEVICE_ACCESS_PROJECT_ID || '';

interface GoogleDevice {
  name: string;
  type: string;
  traits: Record<string, unknown>;
  parentRelations?: Array<{ parent: string; displayName: string }>;
}

interface DeviceListResponse {
  devices?: GoogleDevice[];
}

export async function getUserProfile(accessToken: string): Promise<GoogleUser | null> {
  try {
    const response = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (!response.ok) return null;

    const data = await response.json();
    return {
      id: data.id,
      email: data.email,
      name: data.name,
      picture: data.picture,
    };
  } catch {
    return null;
  }
}

export async function fetchDevices(accessToken: string): Promise<{ lights: Light[]; rooms: Room[] }> {
  if (!DEVICE_ACCESS_PROJECT_ID) {
    throw new Error('Device Access Project ID not configured. Set VITE_GOOGLE_DEVICE_ACCESS_PROJECT_ID in .env');
  }

  const response = await fetch(
    `https://smartdevicemanagement.googleapis.com/v1/enterprises/${DEVICE_ACCESS_PROJECT_ID}/devices`,
    { headers: { Authorization: `Bearer ${accessToken}` } }
  );

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to fetch devices: ${error}`);
  }

  const data: DeviceListResponse = await response.json();
  const devices = data.devices || [];

  const lights: Light[] = [];
  const roomMap = new Map<string, Room>();

  for (const device of devices) {
    // Check if it's a light device
    const isLight = device.type?.includes('LIGHT') ||
                    device.traits?.['sdm.devices.traits.Light'] ||
                    device.traits?.['action.devices.traits.OnOff'];

    if (!isLight) continue;

    const deviceId = device.name.split('/').pop() || device.name;
    const displayName = (device.traits?.['sdm.devices.traits.Info'] as { customName?: string })?.customName || 'Unknown Light';

    // Extract room from parent relations
    const roomRelation = device.parentRelations?.[0];
    const roomId = roomRelation?.parent.split('/').pop() || 'ungrouped';
    const roomName = roomRelation?.displayName || 'Ungrouped';

    // Check device capabilities
    const onOffTrait = device.traits?.['sdm.devices.traits.OnOff'] as { on?: boolean } | undefined;
    const brightnessTrait = device.traits?.['sdm.devices.traits.Brightness'] as { brightness?: number } | undefined;
    const colorTrait = device.traits?.['sdm.devices.traits.ColorSetting'] as { color?: { spectrumRgb?: number } } | undefined;

    const light: Light = {
      id: deviceId,
      name: displayName,
      room: roomId,
      isOn: onOffTrait?.on ?? false,
      brightness: brightnessTrait?.brightness ?? 100,
      color: colorTrait?.color?.spectrumRgb
        ? `#${colorTrait.color.spectrumRgb.toString(16).padStart(6, '0')}`
        : undefined,
      supportsColor: !!colorTrait,
      supportsBrightness: !!brightnessTrait,
      isOnline: true,
    };

    lights.push(light);

    // Add to room
    if (!roomMap.has(roomId)) {
      roomMap.set(roomId, { id: roomId, name: roomName, lightIds: [] });
    }
    roomMap.get(roomId)!.lightIds.push(deviceId);
  }

  return { lights, rooms: Array.from(roomMap.values()) };
}

export async function executeDeviceCommand(
  accessToken: string,
  deviceId: string,
  command: string,
  params: Record<string, unknown>
): Promise<boolean> {
  if (!DEVICE_ACCESS_PROJECT_ID) return false;

  try {
    const response = await fetch(
      `https://smartdevicemanagement.googleapis.com/v1/enterprises/${DEVICE_ACCESS_PROJECT_ID}/devices/${deviceId}:executeCommand`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ command, params }),
      }
    );

    return response.ok;
  } catch {
    return false;
  }
}

export async function setLightOnOff(accessToken: string, deviceId: string, on: boolean): Promise<boolean> {
  return executeDeviceCommand(accessToken, deviceId, 'sdm.devices.commands.OnOff.SetOnOff', { on });
}

export async function setLightBrightness(accessToken: string, deviceId: string, brightness: number): Promise<boolean> {
  return executeDeviceCommand(accessToken, deviceId, 'sdm.devices.commands.Brightness.SetBrightness', { brightness });
}
