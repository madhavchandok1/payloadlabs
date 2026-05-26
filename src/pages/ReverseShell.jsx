import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Sparkles } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { reverseShellPayloads, LANGUAGE_LABELS, OS_LABELS } from '../data/payloads';
import { useSearch } from '../hooks/useSearch';
import ConnectionInputs from '../components/common/ConnectionInputs';
import SearchBar from '../components/common/SearchBar';
import FilterBar from '../components/common/FilterBar';
import PayloadCard from '../components/common/PayloadCard';
import PageHero from '../components/common/PageHero';

const FILTERS = [
  {
    key: 'os',
    label: 'Operating System',
    options: Object.entries(OS_LABELS).map(([value, label]) => ({ value, label })),
  },
  {
    key: 'language',
    label: 'Language',
    options: Object.entries(LANGUAGE_LABELS).map(([value, label]) => ({ value, label })),
  },
];

export default function ReverseShell() {
  const searchQuery = useAppStore((s) => s.searchQuery);

  const {
    query,
    setQuery,
    filters,
    updateFilter,
    clearFilters,
    filteredItems,
    totalCount,
  } = useSearch(reverseShellPayloads, ['name', 'description', 'tags']);

  const displayItems = useMemo(() => {
    if (!searchQuery) return filteredItems;
    const lower = searchQuery.toLowerCase();
    return reverseShellPayloads.filter(
      (p) =>
        p.name.toLowerCase().includes(lower) ||
        p.description.toLowerCase().includes(lower) ||
        p.tags.some((t) => t.includes(lower))
    );
  }, [searchQuery, filteredItems]);

  const items = searchQuery ? displayItems : filteredItems;

  return (
    <div className="space-y-6 max-w-4xl">
      <PageHero
        icon={Terminal}
        title={<>Reverse Shell Generator <Sparkles size={16} className="text-cyan-400" /></>}
        subtitle={`${totalCount} payloads available`}
        gradient="from-cyan-500 to-emerald-500"
      >
        <ConnectionInputs />
      </PageHero>

      <div className="space-y-3">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search reverse shells... (bash, python, php, etc.)"
        />
        <FilterBar
          filters={FILTERS}
          activeFilters={filters}
          onFilterChange={updateFilter}
          onClearFilters={clearFilters}
        />
      </div>

      <div className="flex items-center justify-between">
        <span className="text-xs font-mono" style={{ color: 'var(--text-dim)' }}>
          Showing {items.length} of {totalCount} payloads
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {items.map((payload, index) => (
          <PayloadCard key={payload.id} payload={payload} index={index} />
        ))}
      </div>

      {items.length === 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
          <Terminal size={40} className="mx-auto mb-3" style={{ color: 'var(--text-faint)' }} />
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No payloads found</p>
          <p className="text-xs mt-1" style={{ color: 'var(--text-faint)' }}>Try adjusting your search or filters</p>
        </motion.div>
      )}
    </div>
  );
}
