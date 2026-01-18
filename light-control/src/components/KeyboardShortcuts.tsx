import { useEffect } from 'react';
import { useAppStore } from '../store';

export function KeyboardShortcuts() {
  const { setAllLights } = useAppStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl+Shift+O = All lights off
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'o') {
        e.preventDefault();
        setAllLights(false);
      }

      // Ctrl+Shift+I = All lights on
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'i') {
        e.preventDefault();
        setAllLights(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setAllLights]);

  return null;
}
