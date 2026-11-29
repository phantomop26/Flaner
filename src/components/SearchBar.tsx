'use client';

import { useState } from 'react';

interface SearchBarProps {
  onSearch?: (query: string) => void;
  placeholder?: string;
}

export default function SearchBar({ onSearch, placeholder = 'Search galleries, artists, styles...' }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(query);
  };

  return (
    <form onSubmit={handleSearch} className="w-full">
      <div className={`relative group ${isFocused ? 'scale-105' : ''} transition-transform duration-200`}>
        {/* Background Glow */}
        <div className={`absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl opacity-0 ${isFocused ? 'opacity-20' : ''} blur transition-opacity duration-200`} />

        {/* Input Container */}
        <div className="relative flex items-center gap-3 bg-white border-2 border-gray-200/50 rounded-2xl px-4 py-3 hover:border-indigo-200 transition-all">
          {/* Search Icon */}
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>

          {/* Input */}
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            className="flex-1 outline-none bg-transparent text-gray-900 placeholder-gray-500 text-lg"
          />

          {/* Clear Button */}
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          )}

          {/* Search Button */}
          <button
            type="submit"
            className="p-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-lg hover:shadow-indigo-500/30 transition-all hover:scale-105"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        {/* Suggestions */}
        {isFocused && !query && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200/50 rounded-xl p-3 space-y-2 backdrop-blur-sm shadow-lg animate-in fade-in slide-in-from-top-2">
            <div className="text-xs font-semibold text-gray-500 uppercase">Suggested</div>
            <button className="w-full text-left px-3 py-2 hover:bg-indigo-50 rounded-lg transition-colors text-gray-700 font-medium">
              🎨 Contemporary Art
            </button>
            <button className="w-full text-left px-3 py-2 hover:bg-indigo-50 rounded-lg transition-colors text-gray-700 font-medium">
              🖼️ Photography
            </button>
            <button className="w-full text-left px-3 py-2 hover:bg-indigo-50 rounded-lg transition-colors text-gray-700 font-medium">
              🎭 Performance
            </button>
          </div>
        )}
      </div>
    </form>
  );
}
