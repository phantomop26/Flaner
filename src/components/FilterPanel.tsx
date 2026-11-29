'use client';

import React, { useEffect, useCallback } from 'react';

interface FilterPanelProps {
  onFilterChange?: (filters: Record<string, string[]>) => void;
}

export default function FilterPanel({ onFilterChange }: FilterPanelProps) {
  const [filters, setFilters] = React.useState<Record<string, string[]>>({});
  const [expandedSections, setExpandedSections] = React.useState<Record<string, boolean>>({
    style: true,
    location: true,
    price: false,
    rating: false,
  });

  const handleToggle = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleFilterChange = useCallback((category: string, value: string) => {
    setFilters((prev) => {
      const updated = { ...prev };
      if (!updated[category]) updated[category] = [];

      const index = updated[category].indexOf(value);
      if (index > -1) {
        updated[category].splice(index, 1);
      } else {
        updated[category].push(value);
      }

      return updated;
    });
  }, []);

  // Separate effect to handle filter changes
  useEffect(() => {
    onFilterChange?.(filters);
  }, [filters]);

  const styles = ['Contemporary', 'Photography', 'Sculpture', 'Digital', 'Mixed Media', 'Abstract'];
  const locations = ['Manhattan', 'Brooklyn', 'Queens', 'Bronx', 'Staten Island'];
  const ratings = ['★★★★★ (5)', '★★★★ (4+)', '★★★ (3+)', '★★ (2+)'];

  return (
    <div className="bg-white border border-neutral-200 sticky top-20">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h3 className="text-16 font-medium text-neutral-900">Filters</h3>
        </div>

        {/* Style Filter */}
        <div className="border-t border-neutral-200 pt-6">
          <button
            onClick={() => handleToggle('style')}
            className="w-full flex items-center justify-between mb-4 text-neutral-900 hover:text-neutral-600 transition-colors"
          >
            <h4 className="font-medium text-16">Art Style</h4>
            <svg
              className={`w-5 h-5 transition-transform ${expandedSections.style ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>
          {expandedSections.style && (
            <div className="space-y-3">
              {styles.map((style) => (
                <label key={style} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={filters.style?.includes(style) || false}
                    onChange={() => handleFilterChange('style', style)}
                    className="w-4 h-4 border border-neutral-200 cursor-pointer accent-neutral-900"
                  />
                  <span className="text-14 text-neutral-600 group-hover:text-neutral-900 transition-colors">
                    {style}
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Location Filter */}
        <div className="border-t border-neutral-200 pt-6">
          <button
            onClick={() => handleToggle('location')}
            className="w-full flex items-center justify-between mb-4 text-neutral-900 hover:text-neutral-600 transition-colors"
          >
            <h4 className="font-medium text-16">Location</h4>
            <svg
              className={`w-5 h-5 transition-transform ${expandedSections.location ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>
          {expandedSections.location && (
            <div className="space-y-3">
              {locations.map((location) => (
                <label key={location} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={filters.location?.includes(location) || false}
                    onChange={() => handleFilterChange('location', location)}
                    className="w-4 h-4 border border-neutral-200 cursor-pointer accent-neutral-900"
                  />
                  <span className="text-14 text-neutral-600 group-hover:text-neutral-900 transition-colors">
                    {location}
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Rating Filter */}
        <div className="border-t border-neutral-200 pt-6">
          <button
            onClick={() => handleToggle('rating')}
            className="w-full flex items-center justify-between mb-4 text-neutral-900 hover:text-neutral-600 transition-colors"
          >
            <h4 className="font-medium text-16">Rating</h4>
            <svg
              className={`w-5 h-5 transition-transform ${expandedSections.rating ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>
          {expandedSections.rating && (
            <div className="space-y-3">
              {ratings.map((rating) => (
                <label key={rating} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={filters.rating?.includes(rating) || false}
                    onChange={() => handleFilterChange('rating', rating)}
                    className="w-4 h-4 border border-neutral-200 cursor-pointer accent-neutral-900"
                  />
                  <span className="text-14 text-neutral-600 group-hover:text-neutral-900 transition-colors">
                    {rating}
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Clear Filters */}
        {Object.values(filters).some((f) => f.length > 0) && (
          <button
            onClick={() => {
              setFilters({});
            }}
            className="w-full px-4 py-2 border border-neutral-200 hover:border-neutral-900 text-14 text-neutral-600 hover:text-neutral-900 font-medium transition-all"
          >
            Clear Filters
          </button>
        )}
      </div>
    </div>
  );
}
