import { Toaster } from 'react-hot-toast';
import { useAppStore } from '../../store/appStore';

export default function Toast() {
  const theme = useAppStore((s) => s.theme);
  const isLight = theme === 'light';

  return (
    <Toaster
      position="bottom-right"
      toastOptions={{
        duration: 3000,
        style: {
          background: isLight ? '#ffffff' : '#1a1a1a',
          color: isLight ? '#111827' : '#fff',
          border: `1px solid ${isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.08)'}`,
          borderRadius: '12px',
          fontSize: '13px',
          fontFamily: 'monospace',
          padding: '12px 16px',
          boxShadow: isLight
            ? '0 8px 32px rgba(0,0,0,0.12)'
            : '0 8px 32px rgba(0,0,0,0.4)',
        },
        success: {
          iconTheme: {
            primary: '#10b981',
            secondary: isLight ? '#ffffff' : '#1a1a1a',
          },
        },
        error: {
          iconTheme: {
            primary: '#ef4444',
            secondary: isLight ? '#ffffff' : '#1a1a1a',
          },
        },
      }}
    />
  );
}
