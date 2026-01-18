import { Lightbulb, Power, User, LogOut, Settings } from 'lucide-react';
import { useAppStore } from '../store';

interface HeaderProps {
  onSettingsClick: () => void;
}

export function Header({ onSettingsClick }: HeaderProps) {
  const { user, isDemo, setAllLights, lights, setUser, setAccessToken, setDemo } = useAppStore();

  const onLights = lights.filter((l) => l.isOn && l.isOnline).length;
  const totalLights = lights.filter((l) => l.isOnline).length;

  const handleLogout = () => {
    setUser(null);
    setAccessToken(null);
    setDemo(true);
  };

  return (
    <header className="bg-gray-800 border-b border-gray-700 px-4 py-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-brand-500/20 p-2 rounded-lg">
            <Lightbulb className="w-6 h-6 text-brand-500" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-white">Light Control</h1>
            <p className="text-sm text-gray-400">
              {onLights} of {totalLights} lights on
              {isDemo && <span className="ml-2 text-brand-500">(Demo Mode)</span>}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setAllLights(true)}
            className="px-3 py-2 text-sm bg-brand-500 hover:bg-brand-600 text-gray-900 font-medium rounded-lg transition-colors flex items-center gap-2"
            title="Turn all lights on (Ctrl+Shift+I)"
          >
            <Power className="w-4 h-4" />
            All On
          </button>

          <button
            onClick={() => setAllLights(false)}
            className="px-3 py-2 text-sm bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors flex items-center gap-2"
            title="Turn all lights off (Ctrl+Shift+O)"
          >
            <Power className="w-4 h-4" />
            All Off
          </button>

          <div className="w-px h-8 bg-gray-700 mx-2" />

          <button
            onClick={onSettingsClick}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
            title="Settings"
          >
            <Settings className="w-5 h-5" />
          </button>

          {user ? (
            <div className="flex items-center gap-2">
              <img
                src={user.picture}
                alt={user.name}
                className="w-8 h-8 rounded-full"
              />
              <button
                onClick={handleLogout}
                className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <div className="p-2 text-gray-500">
              <User className="w-5 h-5" />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
