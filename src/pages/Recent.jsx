import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Trash2 } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { allPayloads } from '../data/payloads';
import { listenerPayloads } from '../data/listeners';
import PayloadCard from '../components/common/PayloadCard';
import PageHero from '../components/common/PageHero';

const allItems = [...allPayloads, ...listenerPayloads];

function formatTime(diff) {
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return `${days}d ago`;
}

export default function Recent() {
  const recentPayloads = useAppStore((s) => s.recentPayloads);
  const clearRecentPayloads = useAppStore((s) => s.clearRecentPayloads);
  const [now] = useState(() => Date.now());

  const recentItems = useMemo(() =>
    recentPayloads
      .map((recent) => {
        const fullPayload = allItems.find((p) => p.id === recent.id);
        if (!fullPayload) return null;
        const diff = now - recent.timestamp;
        return { ...fullPayload, timestamp: recent.timestamp, diff };
      })
      .filter(Boolean),
    [recentPayloads, now]
  );

  return (
    <div className="space-y-6 max-w-4xl">
      <PageHero
        icon={Clock}
        title="Recent Payloads"
        subtitle={`${recentItems.length} recently viewed`}
        gradient="from-sky-500 to-indigo-500"
        glowColor="rgba(14, 165, 233, 0.1)"
      >
        {recentItems.length > 0 && (
          <button
            onClick={clearRecentPayloads}
            className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg border transition-colors"
            style={{ color: '#ef4444', background: 'rgba(239, 68, 68, 0.1)', borderColor: 'rgba(239, 68, 68, 0.2)' }}
          >
            <Trash2 size={12} />
            Clear
          </button>
        )}
      </PageHero>

      {recentItems.length > 0 ? (
        <div className="grid grid-cols-1 gap-3">
          {recentItems.map((payload, index) => (
            <div key={`${payload.id}-${payload.timestamp}`}>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[10px] font-mono" style={{ color: 'var(--text-faint)' }}>
                  {formatTime(payload.diff)}
                </span>
              </div>
              <PayloadCard payload={payload} index={index} />
            </div>
          ))}
        </div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-16">
          <Clock size={40} className="mx-auto mb-3" style={{ color: 'var(--text-faint)' }} />
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No recent payloads</p>
          <p className="text-xs mt-1" style={{ color: 'var(--text-faint)' }}>Payloads you view will appear here</p>
        </motion.div>
      )}
    </div>
  );
}
