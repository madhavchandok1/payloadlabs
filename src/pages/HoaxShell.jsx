import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Ghost, Sparkles } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { hoaxShellPayloads, OS_LABELS } from '../data/payloads';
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
];

export default function HoaxShell() {
  const searchQuery = useAppStore((s) => s.searchQuery);

  const {
    query,
    setQuery,
    filters,
    updateFilter,
    clearFilters,
    filteredItems,
    totalCount,
  } = useSearch(hoaxShellPayloads, ['name', 'description', 'tags']);

  const displayItems = useMemo(() => {
    if (!searchQuery) return filteredItems;
    const lower = searchQuery.toLowerCase();
    return hoaxShellPayloads.filter(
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
        icon={Ghost}
        title={<>HoaxShell <Sparkles size={16} className="text-indigo-400" /></>}
        subtitle={`${totalCount} HoaxShell payloads`}
        gradient="from-indigo-500 to-purple-500"
        glowColor="rgba(99, 102, 241, 0.1)"
      >
        <ConnectionInputs />
      </PageHero>

      <div className="space-y-3">
        <SearchBar value={query} onChange={setQuery} placeholder="Search HoaxShell payloads..." />
        <FilterBar filters={FILTERS} activeFilters={filters} onFilterChange={updateFilter} onClearFilters={clearFilters} />
      </div>

      <span className="text-xs font-mono" style={{ color: 'var(--text-dim)' }}>
        Showing {items.length} of {totalCount} payloads
      </span>

      <div className="grid grid-cols-1 gap-3">
        {items.map((payload, index) => (
          <PayloadCard key={payload.id} payload={payload} index={index} />
        ))}
      </div>

      {items.length === 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
          <Ghost size={40} className="mx-auto mb-3" style={{ color: 'var(--text-faint)' }} />
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No payloads found</p>
        </motion.div>
      )}
    </div>
  );
}
