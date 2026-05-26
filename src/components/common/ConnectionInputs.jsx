import { Globe, Hash } from 'lucide-react';
import { useAppStore } from '../../store/appStore';

export default function ConnectionInputs({ className = '' }) {
  const ip = useAppStore((s) => s.ip);
  const port = useAppStore((s) => s.port);
  const setIP = useAppStore((s) => s.setIP);
  const setPort = useAppStore((s) => s.setPort);

  return (
    <div className={`flex flex-col sm:flex-row gap-3 ${className}`}>
      <div className="flex-1">
        <label className="block text-xs mb-1.5 font-mono uppercase tracking-wider" style={{ color: 'var(--text-dim)' }}>
          IP Address
        </label>
        <div className="relative">
          <Globe
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2"
            style={{ color: 'var(--text-dim)' }}
          />
          <input
            type="text"
            value={ip}
            onChange={(e) => setIP(e.target.value)}
            placeholder="10.10.10.1"
            className="w-full text-sm rounded-lg pl-9 pr-4 py-2.5 outline-none font-mono border"
            style={{
              background: 'var(--bg-input)',
              borderColor: 'var(--border-secondary)',
              color: 'var(--emerald)',
            }}
          />
        </div>
      </div>
      <div className="w-full sm:w-32">
        <label className="block text-xs mb-1.5 font-mono uppercase tracking-wider" style={{ color: 'var(--text-dim)' }}>
          Port
        </label>
        <div className="relative">
          <Hash
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2"
            style={{ color: 'var(--text-dim)' }}
          />
          <input
            type="text"
            value={port}
            onChange={(e) => setPort(e.target.value.replace(/\D/g, ''))}
            placeholder="4444"
            className="w-full text-sm rounded-lg pl-9 pr-4 py-2.5 outline-none font-mono border"
            style={{
              background: 'var(--bg-input)',
              borderColor: 'var(--border-secondary)',
              color: 'var(--accent)',
            }}
          />
        </div>
      </div>
    </div>
  );
}
