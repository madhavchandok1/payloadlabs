import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Radio, Sparkles } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { listenerPayloads, LISTENER_TYPE_LABELS } from '../data/listeners';
import { useSearch } from '../hooks/useSearch';
import ConnectionInputs from '../components/common/ConnectionInputs';
import SearchBar from '../components/common/SearchBar';
import FilterBar from '../components/common/FilterBar';
import PayloadCard from '../components/common/PayloadCard';
import PageHero from '../components/common/PageHero';

const FILTERS = [
  {
    key: 'type',
    label: 'Listener Type',
    options: Object.entries(LISTENER_TYPE_LABELS).map(([value, label]) => ({ value, label })),
  },
];

export default function Listeners() {
  const searchQuery = useAppStore((s) => s.searchQuery);

  const {
    query,
    setQuery,
    filters,
    updateFilter,
    clearFilters,
    filteredItems,
    totalCount,
  } = useSearch(listenerPayloads, ['name', 'description', 'tags']);

  const displayItems = useMemo(() => {
    if (!searchQuery) return filteredItems;
    const lower = searchQuery.toLowerCase();
    return listenerPayloads.filter(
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
        icon={Radio}
        title={<>Listener Generator <Sparkles size={16} className="text-orange-400" /></>}
        subtitle={`${totalCount} listeners available`}
        gradient="from-orange-500 to-red-500"
        glowColor="rgba(249, 115, 22, 0.1)"
      >
        <ConnectionInputs />
      </PageHero>

      <div className="space-y-3">
        <SearchBar value={query} onChange={setQuery} placeholder="Search listeners..." />
        <FilterBar filters={FILTERS} activeFilters={filters} onFilterChange={updateFilter} onClearFilters={clearFilters} />
      </div>

      <span className="text-xs font-mono" style={{ color: 'var(--text-dim)' }}>
        Showing {items.length} of {totalCount} listeners
      </span>

      <div className="grid grid-cols-1 gap-3">
        {items.map((payload, index) => (
          <PayloadCard key={payload.id} payload={payload} index={index} />
        ))}
      </div>

      {items.length === 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
          <Radio size={40} className="mx-auto mb-3" style={{ color: 'var(--text-faint)' }} />
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No listeners found</p>
        </motion.div>
      )}
    </div>
  );
}
