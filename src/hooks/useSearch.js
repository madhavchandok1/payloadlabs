import { useState, useMemo, useCallback } from 'react';

export function useSearch(items, searchFields = ['name', 'description', 'tags']) {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState({});

  const filteredItems = useMemo(() => {
    let result = items;

    // Apply search query
    if (query.trim()) {
      const lower = query.toLowerCase();
      result = result.filter((item) =>
        searchFields.some((field) => {
          const value = item[field];
          if (Array.isArray(value)) {
            return value.some((v) => String(v).toLowerCase().includes(lower));
          }
          return String(value || '').toLowerCase().includes(lower);
        })
      );
    }

    // Apply filters
    Object.entries(filters).forEach(([key, value]) => {
      if (value && value !== 'all') {
        result = result.filter((item) => item[key] === value);
      }
    });

    return result;
  }, [items, query, filters, searchFields]);

  const updateFilter = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({});
    setQuery('');
  }, []);

  return {
    query,
    setQuery,
    filters,
    updateFilter,
    clearFilters,
    filteredItems,
    resultCount: filteredItems.length,
    totalCount: items.length,
  };
}
