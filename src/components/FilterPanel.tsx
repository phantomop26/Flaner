'use client';

import React from 'react';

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

  const handleFilterChange = (category: string, value: string) => {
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
  };

  React.useEffect(() => {
    onFilterChange?.(filters);
  }, [filters, onFilterChange]);

  const styles = ['Contemporary', 'Photography', 'Sculpture', 'Digital', 'Mixed Media', 'Abstract'];
  const locations = ['Manhattan', 'Brooklyn', 'Queens', 'Bronx', 'Staten Island'];
  const ratings = ['★★★★★ (5)', '★★★★ (4+)', '★★★ (3+)', '★★ (2+)'];

  return (
    <div className="bg-white border border-gray-200/50 rounded-2xl sticky top-20 overflow-hidden">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
        </div>

        {/* Style Filter */}
        <div className="border-t border-gray-100 pt-6">
          <button
            onClick={() => handleToggle('style')}
            className="w-full flex items-center justify-between mb-4 hover:text-indigo-600 transition-colors"
          >
            <h4 className="font-semibold text-gray-900">Art Style</h4>
            <svg
              className={`w-5 h-5 transition-transform ${expandedSections.style ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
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
                    className="w-4 h-4 rounded border-gray-300 text-indigo-600 cursor-pointer"
                  />
                  <span className="text-gray-700 group-hover:text-indigo-600 transition-colors">{style}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Location Filter */}
        <div className="border-t border-gray-100 pt-6">
          <button
            onClick={() => handleToggle('location')}
            className="w-full flex items-center justify-between mb-4 hover:text-indigo-600 transition-colors"
          >
            <h4 className="font-semibold text-gray-900">Location</h4>
            <svg
              className={`w-5 h-5 transition-transform ${expandedSections.location ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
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
                    className="w-4 h-4 rounded border-gray-300 text-indigo-600 cursor-pointer"
                  />
                  <span className="text-gray-700 group-hover:text-indigo-600 transition-colors">{location}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Rating Filter */}
        <div className="border-t border-gray-100 pt-6">
          <button
            onClick={() => handleToggle('rating')}
            className="w-full flex items-center justify-between mb-4 hover:text-indigo-600 transition-colors"
          >
            <h4 className="font-semibold text-gray-900">Rating</h4>
            <svg
              className={`w-5 h-5 transition-transform ${expandedSections.rating ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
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
                    className="w-4 h-4 rounded border-gray-300 text-indigo-600 cursor-pointer"
                  />
                  <span className="text-gray-700 group-hover:text-indigo-600 transition-colors">{rating}</span>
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
            className="w-full px-4 py-2 border border-gray-200 hover:border-indigo-200 rounded-lg text-gray-700 hover:text-indigo-600 font-medium transition-all"
          >
            Clear Filters
          </button>
        )}
      </div>
    </div>
  );
}
