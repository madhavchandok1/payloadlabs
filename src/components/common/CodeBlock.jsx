import { useRef, useState } from 'react';
import CopyButton from './CopyButton';

export default function CodeBlock({
  code,
  language = 'shell',
  title,
  className = '',
  maxHeight = 400,
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const codeRef = useRef(null);
  const lineCount = (code || '').split('\n').length;

  return (
    <div
      className={`relative rounded-xl overflow-hidden border ${className}`}
      style={{ borderColor: 'var(--border-primary)', background: 'var(--bg-tertiary)' }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-primary)' }}>
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/60" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
            <div className="w-3 h-3 rounded-full bg-green-500/60" />
          </div>
          {title && (
            <span className="text-xs font-mono ml-2" style={{ color: 'var(--text-dim)' }}>
              {title}
            </span>
          )}
          <span className="text-[10px] px-1.5 py-0.5 rounded font-mono" style={{ color: 'var(--text-faint)', background: 'var(--bg-badge)' }}>
            {language}
          </span>
        </div>
        <CopyButton text={code} size={14} />
      </div>

      {/* Code Content */}
      <div
        ref={codeRef}
        className="relative overflow-auto"
        style={{ maxHeight: isExpanded ? 'none' : `${maxHeight}px` }}
      >
        <div className="p-4">
          <pre className="text-sm leading-relaxed font-mono">
            <code className="whitespace-pre-wrap break-all" style={{ color: 'var(--emerald)' }}>
              {code}
            </code>
          </pre>
        </div>

        {/* Gradient fade when collapsed */}
        {!isExpanded && lineCount > 15 && (
          <div className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none" style={{ background: `linear-gradient(to top, var(--bg-tertiary), transparent)` }} />
        )}
      </div>

      {/* Expand/Collapse button */}
      {lineCount > 15 && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full py-2 text-xs border-t transition-colors"
          style={{ color: 'var(--text-dim)', borderColor: 'var(--border-primary)', background: 'var(--bg-card)' }}
        >
          {isExpanded ? 'Show less' : `Show all ${lineCount} lines`}
        </button>
      )}
    </div>
  );
}
