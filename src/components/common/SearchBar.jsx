import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';

export default function SearchBar({
  value,
  onChange,
  placeholder = 'Search payloads...',
  className = '',
}) {
  const inputRef = useRef(null);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    function handleKeyDown(e) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === 'Escape') {
        inputRef.current?.blur();
        onChange('');
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onChange]);

  return (
    <div className={`relative ${className}`}>
      <div
        className="relative flex items-center rounded-xl border transition-all duration-300"
        style={{
          borderColor: isFocused ? 'var(--border-active)' : 'var(--border-secondary)',
          background: isFocused ? 'var(--bg-card-hover)' : 'var(--bg-card)',
          boxShadow: isFocused ? '0 0 20px var(--accent-glow)' : 'none',
        }}
      >
        <Search
          size={16}
          className="absolute left-3.5 transition-colors duration-200"
          style={{ color: isFocused ? 'var(--accent)' : 'var(--text-dim)' }}
        />
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className="w-full bg-transparent pl-10 pr-20 py-2.5 text-sm outline-none font-mono"
          style={{ color: 'var(--text-primary)' }}
        />
        <div className="absolute right-3 flex items-center gap-2">
          {value && (
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              onClick={() => onChange('')}
              className="p-0.5 transition-colors"
              style={{ color: 'var(--text-dim)' }}
            >
              <X size={14} />
            </motion.button>
          )}
          <kbd
            className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] rounded font-mono border"
            style={{ color: 'var(--text-dim)', background: 'var(--bg-badge)', borderColor: 'var(--border-secondary)' }}
          >
            <span className="text-xs">⌘</span>K
          </kbd>
        </div>
      </div>
    </div>
  );
}
