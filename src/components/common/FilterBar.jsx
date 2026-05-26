import { motion } from 'framer-motion';
import { Filter, X } from 'lucide-react';

export default function FilterBar({
  filters,
  activeFilters,
  onFilterChange,
  onClearFilters,
  className = '',
}) {
  const hasActiveFilters = Object.values(activeFilters).some(
    (v) => v && v !== 'all'
  );

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-dim)' }}>
        <Filter size={14} />
        <span>Filter</span>
      </div>

      {filters.map((filter) => (
        <select
          key={filter.key}
          value={activeFilters[filter.key] || 'all'}
          onChange={(e) => onFilterChange(filter.key, e.target.value)}
          className="text-xs rounded-lg px-3 py-1.5 outline-none cursor-pointer appearance-none border"
          style={{
            background: 'var(--bg-input)',
            borderColor: 'var(--border-secondary)',
            color: 'var(--text-secondary)',
          }}
        >
          <option value="all">{filter.label}</option>
          {filter.options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ))}

      {hasActiveFilters && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          onClick={onClearFilters}
          className="flex items-center gap-1 text-xs px-2 py-1.5 rounded-lg border transition-colors"
          style={{ color: '#ef4444', background: 'rgba(239, 68, 68, 0.1)', borderColor: 'rgba(239, 68, 68, 0.2)' }}
        >
          <X size={12} />
          Clear
        </motion.button>
      )}
    </div>
  );
}
