import { useRef, useState } from 'react';
import Editor from '@monaco-editor/react';
import { Maximize2, Minimize2 } from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import CopyButton from './CopyButton';

export default function MonacoCode({
  code,
  language = 'shell',
  title,
  className = '',
  height = 200,
  readOnly = true,
}) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const editorRef = useRef(null);
  const theme = useAppStore((s) => s.theme);

  function handleEditorDidMount(editor) {
    editorRef.current = editor;
    editor.layout();
  }

  const effectiveHeight = isFullscreen ? '80vh' : `${height}px`;

  return (
    <div
      className={`relative rounded-xl overflow-hidden border ${
        isFullscreen ? 'fixed inset-4 z-50' : ''
      } ${className}`}
      style={{ borderColor: 'var(--border-primary)', background: 'var(--bg-tertiary)' }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 border-b" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-primary)' }}>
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
        <div className="flex items-center gap-2">
          <CopyButton text={code} size={14} />
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-1 transition-colors"
            style={{ color: 'var(--text-dim)' }}
          >
            {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>
        </div>
      </div>

      {/* Editor */}
      <div style={{ height: effectiveHeight }}>
        <Editor
          height="100%"
          language={language}
          value={code}
          theme={theme === 'light' ? 'vs' : 'vs-dark'}
          readOnly={readOnly}
          onMount={handleEditorDidMount}
          options={{
            minimap: { enabled: false },
            fontSize: 13,
            fontFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace",
            lineNumbers: 'on',
            scrollBeyondLastLine: false,
            wordWrap: 'on',
            padding: { top: 12, bottom: 12 },
            renderLineHighlight: 'none',
            overviewRulerLanes: 0,
            hideCursorInOverviewRuler: true,
            scrollbar: {
              vertical: 'auto',
              horizontal: 'auto',
              verticalScrollbarSize: 8,
              horizontalScrollbarSize: 8,
            },
            lineHeight: 20,
            bracketPairColorization: { enabled: true },
          }}
        />
      </div>

      {/* Fullscreen overlay backdrop */}
      {isFullscreen && (
        <div
          className="fixed inset-0 z-40"
          style={{ background: 'var(--bg-overlay)' }}
          onClick={() => setIsFullscreen(false)}
        />
      )}
    </div>
  );
}
