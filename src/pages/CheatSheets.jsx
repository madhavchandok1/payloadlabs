import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ChevronDown, ChevronRight, Search } from 'lucide-react';
import { cheatsheetData } from '../data/cheatsheets';
import CodeBlock from '../components/common/CodeBlock';
import PageHero from '../components/common/PageHero';

export default function CheatSheets() {
  const [query, setQuery] = useState('');
  const [expandedSheets, setExpandedSheets] = useState(new Set());

  const filteredSheets = useMemo(() => {
    if (!query.trim()) return cheatsheetData;
    const lower = query.toLowerCase();
    return cheatsheetData.filter(
      (sheet) =>
        sheet.title.toLowerCase().includes(lower) ||
        sheet.category.toLowerCase().includes(lower) ||
        sheet.tags.some((t) => t.includes(lower)) ||
        sheet.entries.some(
          (e) =>
            e.title.toLowerCase().includes(lower) ||
            e.code.toLowerCase().includes(lower)
        )
    );
  }, [query]);

  const toggleSheet = (id) => {
    setExpandedSheets((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAll = () => setExpandedSheets(new Set(filteredSheets.map((s) => s.id)));
  const collapseAll = () => setExpandedSheets(new Set());

  return (
    <div className="space-y-6 max-w-4xl">
      <PageHero
        icon={BookOpen}
        title="Cheat Sheets"
        subtitle={`${cheatsheetData.length} cheat sheets available`}
        gradient="from-emerald-500 to-teal-500"
        glowColor="rgba(16, 185, 129, 0.1)"
      />

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-dim)' }} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search cheat sheets..."
          className="w-full text-sm rounded-xl pl-10 pr-4 py-2.5 outline-none font-mono border"
          style={{ background: 'var(--bg-input)', borderColor: 'var(--border-secondary)', color: 'var(--text-primary)' }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2">
        <button onClick={expandAll} className="text-xs px-3 py-1.5 rounded-lg border transition-colors" style={{ color: 'var(--text-dim)', background: 'var(--bg-card)', borderColor: 'var(--border-primary)' }}>
          Expand All
        </button>
        <button onClick={collapseAll} className="text-xs px-3 py-1.5 rounded-lg border transition-colors" style={{ color: 'var(--text-dim)', background: 'var(--bg-card)', borderColor: 'var(--border-primary)' }}>
          Collapse All
        </button>
        <span className="text-xs font-mono ml-2" style={{ color: 'var(--text-faint)' }}>
          {filteredSheets.length} sheets
        </span>
      </div>

      {/* Cheat Sheets */}
      <div className="space-y-3">
        {filteredSheets.map((sheet, index) => {
          const isExpanded = expandedSheets.has(sheet.id);
          return (
            <motion.div
              key={sheet.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="rounded-xl border overflow-hidden"
              style={{ borderColor: 'var(--border-primary)', background: 'var(--bg-card)' }}
            >
              <button
                onClick={() => toggleSheet(sheet.id)}
                className="w-full flex items-center justify-between p-4 transition-colors"
                style={{ background: 'transparent' }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-card-hover)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center border" style={{ background: 'var(--emerald-soft)', borderColor: 'rgba(16, 185, 129, 0.2)' }}>
                    <BookOpen size={14} style={{ color: 'var(--emerald)' }} />
                  </div>
                  <div className="text-left">
                    <h3 className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{sheet.title}</h3>
                    <p className="text-[10px] mt-0.5" style={{ color: 'var(--text-dim)' }}>
                      {sheet.category} · {sheet.entries.length} entries
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="hidden sm:flex gap-1">
                    {sheet.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded" style={{ color: 'var(--text-dim)', background: 'var(--bg-badge)' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  {isExpanded ? <ChevronDown size={16} style={{ color: 'var(--text-dim)' }} /> : <ChevronRight size={16} style={{ color: 'var(--text-dim)' }} />}
                </div>
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 space-y-3 border-t pt-3" style={{ borderColor: 'var(--border-primary)' }}>
                      {sheet.entries.map((entry, i) => (
                        <div key={i}>
                          <h4 className="text-xs font-medium mb-2" style={{ color: 'var(--text-muted)' }}>{entry.title}</h4>
                          <CodeBlock code={entry.code} language="shell" title={entry.title} maxHeight={250} />
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {filteredSheets.length === 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
          <BookOpen size={40} className="mx-auto mb-3" style={{ color: 'var(--text-faint)' }} />
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No cheat sheets found</p>
        </motion.div>
      )}
    </div>
  );
}
