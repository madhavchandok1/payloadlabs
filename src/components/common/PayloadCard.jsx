import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Terminal, Monitor, Apple, Globe } from 'lucide-react';
import { usePayloadGenerator } from '../../hooks/usePayloadGenerator';
import { useAppStore } from '../../store/appStore';
import { OS_LABELS, LANGUAGE_LABELS } from '../../data/payloads';
import CodeBlock from './CodeBlock';
import MonacoCode from './MonacoCode';

const OS_ICONS = {
  linux: Terminal,
  windows: Monitor,
  macos: Apple,
  cross: Globe,
  android: Monitor,
};

const OS_COLOR_STYLES = {
  linux: { color: '#f97316', background: 'rgba(249, 115, 22, 0.1)', borderColor: 'rgba(249, 115, 22, 0.2)' },
  windows: { color: '#60a5fa', background: 'rgba(96, 165, 250, 0.1)', borderColor: 'rgba(96, 165, 250, 0.2)' },
  macos: { color: '#9ca3af', background: 'rgba(156, 163, 175, 0.1)', borderColor: 'rgba(156, 163, 175, 0.2)' },
  cross: { color: '#c084fc', background: 'rgba(192, 132, 252, 0.1)', borderColor: 'rgba(192, 132, 252, 0.2)' },
  android: { color: '#34d399', background: 'rgba(52, 211, 153, 0.1)', borderColor: 'rgba(52, 211, 153, 0.2)' },
};

export default function PayloadCard({ payload, index = 0 }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const settings = useAppStore((s) => s.settings);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);
  const isFavorite = useAppStore((s) => s.isFavorite);
  const addRecentPayload = useAppStore((s) => s.addRecentPayload);

  const { payload: renderedPayload } = usePayloadGenerator(payload);
  const isFav = isFavorite(payload.id);
  const OsIcon = OS_ICONS[payload.os] || Globe;
  const osStyle = OS_COLOR_STYLES[payload.os] || OS_COLOR_STYLES.cross;

  const handleExpand = () => {
    setIsExpanded(!isExpanded);
    if (!isExpanded) {
      addRecentPayload(payload);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="group relative"
    >
      <div
        className="relative rounded-xl border transition-all duration-300 overflow-hidden"
        style={{
          borderColor: isExpanded ? 'rgba(6, 182, 212, 0.2)' : 'var(--border-primary)',
          background: isExpanded ? 'var(--bg-card-hover)' : 'var(--bg-card)',
          boxShadow: isExpanded ? '0 0 30px var(--accent-glow)' : 'none',
        }}
      >
        {/* Card Header */}
        <div
          className="flex items-center justify-between p-4 cursor-pointer"
          onClick={handleExpand}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center border"
              style={osStyle}
            >
              <OsIcon size={15} />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                {payload.name}
              </h3>
              {settings.showDescriptions && (
                <p className="text-xs truncate mt-0.5" style={{ color: 'var(--text-dim)' }}>
                  {payload.description}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="text-[10px] px-2 py-0.5 rounded font-mono" style={{ color: 'var(--text-dim)', background: 'var(--bg-badge)' }}>
              {LANGUAGE_LABELS[payload.language] || payload.language}
            </span>
            <span
              className="text-[10px] px-2 py-0.5 rounded border"
              style={osStyle}
            >
              {OS_LABELS[payload.os]}
            </span>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.stopPropagation();
                toggleFavorite(payload.id);
              }}
              className="p-1.5 rounded-lg transition-colors"
              style={{
                color: isFav ? '#f87171' : 'var(--text-faint)',
                background: isFav ? 'rgba(248, 113, 113, 0.1)' : 'transparent',
              }}
            >
              <Heart size={14} fill={isFav ? 'currentColor' : 'none'} />
            </motion.button>
          </div>
        </div>

        {/* Expandable Payload Content */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="px-4 pb-4 border-t pt-3" style={{ borderColor: 'var(--border-primary)' }}>
                {settings.syntaxHighlighting ? (
                  <MonacoCode
                    code={renderedPayload}
                    language={payload.language === 'powershell' ? 'powershell' : 'shell'}
                    title={`${payload.name} — ${payload.os}`}
                    height={Math.min(300, Math.max(100, renderedPayload.split('\n').length * 22))}
                  />
                ) : (
                  <CodeBlock
                    code={renderedPayload}
                    language={payload.language}
                    title={payload.name}
                    maxHeight={300}
                  />
                )}

                {/* Tags */}
                {payload.tags && payload.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {payload.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] px-2 py-0.5 rounded-full border"
                        style={{ color: 'var(--text-dim)', background: 'var(--bg-card)', borderColor: 'var(--border-primary)' }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
