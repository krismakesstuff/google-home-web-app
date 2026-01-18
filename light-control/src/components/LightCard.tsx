import { Lightbulb, WifiOff } from 'lucide-react';
import { useAppStore } from '../store';
import type { Light } from '../types';

interface LightCardProps {
  light: Light;
}

export function LightCard({ light }: LightCardProps) {
  const { toggleLight, setBrightness, setLightColor } = useAppStore();

  const handleToggle = () => {
    if (light.isOnline) {
      toggleLight(light.id);
    }
  };

  const handleBrightnessChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBrightness(light.id, parseInt(e.target.value, 10));
  };

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLightColor(light.id, e.target.value);
  };

  const glowColor = light.isOn && light.isOnline
    ? light.color || '#f9a825'
    : 'transparent';

  return (
    <div
      className={`
        relative bg-gray-800 rounded-xl p-4 border transition-all duration-200
        ${light.isOnline
          ? 'border-gray-700 hover:border-gray-600'
          : 'border-gray-800 opacity-60'
        }
        ${light.isOn && light.isOnline ? 'ring-1 ring-brand-500/30' : ''}
      `}
    >
      {!light.isOnline && (
        <div className="absolute top-2 right-2 text-red-400" title="Device offline">
          <WifiOff className="w-4 h-4" />
        </div>
      )}

      <button
        onClick={handleToggle}
        disabled={!light.isOnline}
        className={`
          w-full flex flex-col items-center gap-3 mb-3
          ${light.isOnline ? 'cursor-pointer' : 'cursor-not-allowed'}
        `}
      >
        <div
          className={`
            p-4 rounded-full transition-all duration-300
            ${light.isOn && light.isOnline
              ? 'bg-brand-500/20'
              : 'bg-gray-700'
            }
          `}
          style={{
            boxShadow: light.isOn && light.isOnline
              ? `0 0 20px ${glowColor}40, 0 0 40px ${glowColor}20`
              : 'none',
          }}
        >
          <Lightbulb
            className={`w-8 h-8 transition-colors duration-300 ${
              light.isOn && light.isOnline ? 'text-brand-500' : 'text-gray-500'
            }`}
            style={{
              color: light.isOn && light.isOnline ? glowColor : undefined,
            }}
          />
        </div>

        <div className="text-center">
          <p className="text-white font-medium truncate max-w-full">
            {light.name}
          </p>
          <p className="text-sm text-gray-400">
            {light.isOnline
              ? light.isOn
                ? `On · ${light.brightness}%`
                : 'Off'
              : 'Offline'}
          </p>
        </div>
      </button>

      {light.isOnline && light.supportsBrightness && (
        <div className="mt-2">
          <input
            type="range"
            min="1"
            max="100"
            value={light.brightness}
            onChange={handleBrightnessChange}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-brand-500"
            disabled={!light.isOn}
          />
        </div>
      )}

      {light.isOnline && light.supportsColor && (
        <div className="mt-3 flex items-center gap-2">
          <input
            type="color"
            value={light.color || '#f9a825'}
            onChange={handleColorChange}
            className="w-8 h-8 rounded cursor-pointer bg-transparent border-0"
            disabled={!light.isOn}
          />
          <span className="text-xs text-gray-500">Color</span>
        </div>
      )}
    </div>
  );
}
