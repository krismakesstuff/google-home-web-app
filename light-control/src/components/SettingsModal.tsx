import { X, Keyboard, Info, Wifi, RefreshCw } from 'lucide-react';
import { useAppStore } from '../store';
import { discoverDevices } from '../services/kasa';
import { useState } from 'react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const {
    isDemo,
    setDemo,
    setLights,
    setRooms,
    setError,
    setLoading,
    setConnected,
    lights,
  } = useAppStore();

  const [isDiscovering, setIsDiscovering] = useState(false);

  if (!isOpen) return null;

  const handleConnectKasa = async () => {
    setIsDiscovering(true);
    setLoading(true);
    setError(null);

    try {
      const { lights: newLights, rooms: newRooms } = await discoverDevices();

      if (newLights.length === 0) {
        setError('No Kasa devices found. Make sure the backend is running and devices are on the network.');
      } else {
        setLights(newLights);
        setRooms(newRooms);
        setDemo(false);
        setConnected(true);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to discover devices. Is the backend running?');
    } finally {
      setIsDiscovering(false);
      setLoading(false);
    }
  };

  const handleSwitchToDemo = () => {
    setDemo(true);
    setConnected(true);
    onClose();
  };

  const kasaDeviceCount = !isDemo ? lights.length : 0;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <h2 className="text-xl font-semibold text-white">Settings</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 space-y-6">
          {/* Connection Mode */}
          <section>
            <h3 className="text-lg font-medium text-white mb-3">Connection</h3>

            <div className="space-y-3">
              <button
                onClick={handleSwitchToDemo}
                className={`w-full p-4 rounded-lg border text-left transition-colors ${
                  isDemo
                    ? 'border-brand-500 bg-brand-500/10'
                    : 'border-gray-700 hover:border-gray-600'
                }`}
              >
                <p className="font-medium text-white">Demo Mode</p>
                <p className="text-sm text-gray-400 mt-1">
                  Use simulated devices to try out the app
                </p>
              </button>

              <div
                className={`p-4 rounded-lg border transition-colors ${
                  !isDemo
                    ? 'border-brand-500 bg-brand-500/10'
                    : 'border-gray-700'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Wifi className="w-5 h-5 text-brand-500" />
                  <p className="font-medium text-white">Kasa Local Control</p>
                </div>
                <p className="text-sm text-gray-400 mt-1 mb-3">
                  Discover and control TP-Link Kasa devices on your network
                </p>

                {!isDemo && kasaDeviceCount > 0 ? (
                  <div className="space-y-3">
                    <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                      <p className="text-sm text-green-400">
                        Connected to {kasaDeviceCount} device{kasaDeviceCount !== 1 ? 's' : ''}
                      </p>
                    </div>
                    <button
                      onClick={handleConnectKasa}
                      disabled={isDiscovering}
                      className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors disabled:opacity-50"
                    >
                      <RefreshCw className={`w-4 h-4 ${isDiscovering ? 'animate-spin' : ''}`} />
                      Refresh Devices
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={handleConnectKasa}
                    disabled={isDiscovering}
                    className="w-full px-4 py-3 bg-brand-500 hover:bg-brand-600 text-white font-medium rounded-lg transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isDiscovering ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        Discovering...
                      </>
                    ) : (
                      <>
                        <Wifi className="w-4 h-4" />
                        Connect to Kasa Devices
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </section>

          {/* Keyboard Shortcuts */}
          <section>
            <h3 className="text-lg font-medium text-white mb-3 flex items-center gap-2">
              <Keyboard className="w-5 h-5" />
              Keyboard Shortcuts
            </h3>

            <div className="bg-gray-900/50 rounded-lg p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">All lights on</span>
                <kbd className="px-2 py-1 bg-gray-700 rounded text-gray-300 font-mono text-xs">
                  Ctrl+Shift+I
                </kbd>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">All lights off</span>
                <kbd className="px-2 py-1 bg-gray-700 rounded text-gray-300 font-mono text-xs">
                  Ctrl+Shift+O
                </kbd>
              </div>
            </div>
          </section>

          {/* Setup Instructions */}
          <section>
            <h3 className="text-lg font-medium text-white mb-3 flex items-center gap-2">
              <Info className="w-5 h-5" />
              Local Control Setup
            </h3>

            <div className="bg-gray-900/50 rounded-lg p-4 space-y-3 text-sm text-gray-400">
              <p>To control your Kasa devices locally:</p>
              <ol className="list-decimal list-inside space-y-2">
                <li>Make sure your Kasa devices are connected to the same network</li>
                <li>
                  Start the Python backend:
                  <pre className="mt-1 p-2 bg-gray-800 rounded text-xs overflow-x-auto">
{`cd backend
pip install -r requirements.txt
python main.py`}
                  </pre>
                </li>
                <li>Click "Connect to Kasa Devices" above</li>
              </ol>
              <p className="mt-3 text-gray-500">
                Supports TP-Link Kasa smart plugs (HS103, HS105, etc.) and smart bulbs.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
