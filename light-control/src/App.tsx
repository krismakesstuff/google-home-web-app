import { useEffect, useState } from 'react';
import { useAppStore } from './store';
import { Header, RoomSection, KeyboardShortcuts, SettingsModal } from './components';
import { Loader2, AlertCircle } from 'lucide-react';

function App() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { rooms, isLoading, error, setError, loadFromStorage, isConnected } = useAppStore();

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <KeyboardShortcuts />
      <Header onSettingsClick={() => setSettingsOpen(true)} />

      <main className="max-w-6xl mx-auto px-4 py-6">
        {/* Error Banner */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
            <p className="text-red-400 flex-1">{error}</p>
            <button
              onClick={() => setError(null)}
              className="text-red-400 hover:text-red-300 text-sm"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-brand-500 animate-spin" />
          </div>
        )}

        {/* Content */}
        {!isLoading && isConnected && (
          <>
            {rooms.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-400 mb-4">No devices found</p>
                <button
                  onClick={() => setSettingsOpen(true)}
                  className="px-4 py-2 bg-brand-500 hover:bg-brand-600 text-gray-900 font-medium rounded-lg transition-colors"
                >
                  Configure Connection
                </button>
              </div>
            ) : (
              rooms.map((room) => (
                <RoomSection key={room.id} room={room} />
              ))
            )}
          </>
        )}

        {/* Not Connected */}
        {!isLoading && !isConnected && (
          <div className="text-center py-20">
            <p className="text-gray-400 mb-4">Not connected to any devices</p>
            <button
              onClick={() => setSettingsOpen(true)}
              className="px-4 py-2 bg-brand-500 hover:bg-brand-600 text-gray-900 font-medium rounded-lg transition-colors"
            >
              Get Started
            </button>
          </div>
        )}

        {/* Footer with shortcuts hint */}
        {isConnected && rooms.length > 0 && (
          <footer className="mt-8 pt-6 border-t border-gray-800 text-center text-sm text-gray-500">
            <p>
              Tip: Press{' '}
              <kbd className="px-1.5 py-0.5 bg-gray-800 rounded text-gray-400 font-mono text-xs">
                Ctrl+Shift+O
              </kbd>{' '}
              to turn all lights off, or{' '}
              <kbd className="px-1.5 py-0.5 bg-gray-800 rounded text-gray-400 font-mono text-xs">
                Ctrl+Shift+I
              </kbd>{' '}
              to turn them on
            </p>
          </footer>
        )}
      </main>

      <SettingsModal isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  );
}

export default App;
