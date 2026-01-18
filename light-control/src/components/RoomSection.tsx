import { Power, Home } from 'lucide-react';
import { useAppStore } from '../store';
import { LightCard } from './LightCard';
import type { Room } from '../types';

interface RoomSectionProps {
  room: Room;
}

export function RoomSection({ room }: RoomSectionProps) {
  const { lights, setRoomLights } = useAppStore();

  const roomLights = lights.filter((l) => room.lightIds.includes(l.id));
  const onlineLights = roomLights.filter((l) => l.isOnline);
  const onLights = onlineLights.filter((l) => l.isOn);

  const allOn = onlineLights.length > 0 && onLights.length === onlineLights.length;
  const someOn = onLights.length > 0 && onLights.length < onlineLights.length;

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="bg-gray-800 p-2 rounded-lg">
            <Home className="w-5 h-5 text-gray-400" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">{room.name}</h2>
            <p className="text-sm text-gray-400">
              {onLights.length} of {onlineLights.length} on
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setRoomLights(room.id, true)}
            className={`
              p-2 rounded-lg transition-colors
              ${allOn
                ? 'bg-brand-500 text-gray-900'
                : someOn
                  ? 'bg-brand-500/50 text-white hover:bg-brand-500'
                  : 'bg-gray-700 text-gray-400 hover:bg-gray-600 hover:text-white'
              }
            `}
            title="Turn room on"
          >
            <Power className="w-4 h-4" />
          </button>
          <button
            onClick={() => setRoomLights(room.id, false)}
            className="p-2 bg-gray-700 text-gray-400 hover:bg-gray-600 hover:text-white rounded-lg transition-colors"
            title="Turn room off"
          >
            <Power className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {roomLights.map((light) => (
          <LightCard key={light.id} light={light} />
        ))}
      </div>
    </section>
  );
}
