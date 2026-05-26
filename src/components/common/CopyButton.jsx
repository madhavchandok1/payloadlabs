import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check } from 'lucide-react';
import { useCopy } from '../../hooks/useCopy';

export default function CopyButton({ text, className = '', size = 16 }) {
  const { copied, copy } = useCopy();

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => copy(text)}
      className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 border ${className}`}
      style={{
        background: copied ? 'var(--emerald-soft)' : 'var(--bg-card)',
        color: copied ? 'var(--emerald)' : 'var(--text-muted)',
        borderColor: copied ? 'rgba(16, 185, 129, 0.3)' : 'var(--border-secondary)',
      }}
      title="Copy to clipboard"
    >
      <AnimatePresence mode="wait">
        {copied ? (
          <motion.span
            key="check"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="flex items-center gap-1.5"
          >
            <Check size={size} />
            Copied!
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="flex items-center gap-1.5"
          >
            <Copy size={size} />
            Copy
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
