import { X, ExternalLink, Keyboard, Info } from 'lucide-react';
import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google';
import { useAppStore } from '../store';
import { getUserProfile, fetchDevices } from '../services/google';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';

export function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const {
    isDemo,
    setDemo,
    user,
    setUser,
    setAccessToken,
    setLights,
    setRooms,
    setError,
    setLoading,
  } = useAppStore();

  if (!isOpen) return null;

  const handleGoogleSuccess = async (credentialResponse: { credential?: string }) => {
    if (!credentialResponse.credential) return;

    setLoading(true);
    try {
      // Note: In a real app, you'd exchange this for an access token via your backend
      // For demo purposes, we'll just show the flow
      const profile = await getUserProfile(credentialResponse.credential);
      if (profile) {
        setUser(profile);
        setAccessToken(credentialResponse.credential);

        // Try to fetch devices
        try {
          const { lights, rooms } = await fetchDevices(credentialResponse.credential);
          setLights(lights);
          setRooms(rooms);
          setDemo(false);
        } catch (e) {
          setError(e instanceof Error ? e.message : 'Failed to fetch devices');
        }
      }
    } catch {
      setError('Failed to authenticate with Google');
    } finally {
      setLoading(false);
    }
  };

  const handleSwitchToDemo = () => {
    setDemo(true);
    setUser(null);
    setAccessToken(null);
    onClose();
  };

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
                  !isDemo && user
                    ? 'border-brand-500 bg-brand-500/10'
                    : 'border-gray-700'
                }`}
              >
                <p className="font-medium text-white">Google Smart Home</p>
                <p className="text-sm text-gray-400 mt-1 mb-3">
                  Connect your Google account to control real devices
                </p>

                {GOOGLE_CLIENT_ID ? (
                  user ? (
                    <div className="flex items-center gap-3 p-2 bg-gray-700/50 rounded-lg">
                      <img
                        src={user.picture}
                        alt={user.name}
                        className="w-10 h-10 rounded-full"
                      />
                      <div>
                        <p className="text-white font-medium">{user.name}</p>
                        <p className="text-sm text-gray-400">{user.email}</p>
                      </div>
                    </div>
                  ) : (
                    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
                      <GoogleLogin
                        onSuccess={handleGoogleSuccess}
                        onError={() => setError('Google login failed')}
                        theme="filled_black"
                        shape="rectangular"
                        text="continue_with"
                      />
                    </GoogleOAuthProvider>
                  )
                ) : (
                  <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                    <p className="text-sm text-yellow-400">
                      Google Client ID not configured. See setup instructions below.
                    </p>
                  </div>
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
              Google Smart Home Setup
            </h3>

            <div className="bg-gray-900/50 rounded-lg p-4 space-y-3 text-sm text-gray-400">
              <p>To connect real devices:</p>
              <ol className="list-decimal list-inside space-y-2">
                <li>
                  Create a project at{' '}
                  <a
                    href="https://console.cloud.google.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-500 hover:underline inline-flex items-center gap-1"
                  >
                    Google Cloud Console
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
                <li>Enable the Smart Device Management API</li>
                <li>
                  Register at{' '}
                  <a
                    href="https://console.nest.google.com/device-access"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-500 hover:underline inline-flex items-center gap-1"
                  >
                    Device Access Console
                    <ExternalLink className="w-3 h-3" />
                  </a>{' '}
                  ($5 one-time fee)
                </li>
                <li>Create OAuth 2.0 credentials</li>
                <li>
                  Add to <code className="text-brand-400">.env</code>:
                  <pre className="mt-1 p-2 bg-gray-800 rounded text-xs overflow-x-auto">
{`VITE_GOOGLE_CLIENT_ID=your-client-id
VITE_GOOGLE_DEVICE_ACCESS_PROJECT_ID=your-project-id`}
                  </pre>
                </li>
              </ol>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
