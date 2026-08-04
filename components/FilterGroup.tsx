'use client';

import React from 'react';
import { Truck, Flame, PackageCheck, CalendarCheck, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { FilterState } from '@/lib/types';

interface FilterGroupProps {
  filters: FilterState;
  onFilterChange: (newFilters: FilterState) => void;
  onResetFilters: () => void;
  totalCount: number;
  filteredCount: number;
}

export const FilterGroup: React.FC<FilterGroupProps> = ({
  filters,
  onFilterChange,
  onResetFilters,
  totalCount,
  filteredCount,
}) => {
  const toggleFilter = (key: keyof FilterState) => {
    onFilterChange({
      ...filters,
      [key]: !filters[key],
    });
  };

  const activeCount = Object.values(filters).filter(Boolean).length;

  return (
    <section className="bg-stone-900/90 backdrop-blur-md border border-stone-800 rounded-2xl p-4 sm:p-5 shadow-lg mb-6 sticky top-16 z-20">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-amber-500" />
          <h2 className="text-sm font-bold text-stone-200 uppercase tracking-wider">
            Nuanced Filters
          </h2>
          {activeCount > 0 && (
            <span className="bg-amber-500 text-stone-950 font-extrabold text-xs px-2 py-0.5 rounded-full">
              {activeCount} active
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-stone-400 font-medium">
            Showing <strong className="text-amber-400 font-bold">{filteredCount}</strong> of {totalCount} suppliers
          </span>

          {activeCount > 0 && (
            <button
              onClick={onResetFilters}
              className="flex items-center gap-1 text-xs text-stone-400 hover:text-amber-400 transition-colors bg-stone-800 px-2.5 py-1 rounded-lg border border-stone-700 active:scale-95"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter Toggle Buttons */}
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5">
        {/* 1. Dry / Seasoned Only */}
        <button
          onClick={() => toggleFilter('is_seasoned')}
          className={`flex items-center justify-center sm:justify-start gap-2 py-2.5 px-3.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-95 ${
            filters.is_seasoned
              ? 'bg-amber-500 text-stone-950 border-amber-400 shadow-md shadow-amber-500/20 font-bold'
              : 'bg-stone-800/80 text-stone-300 border-stone-700 hover:border-stone-500'
          }`}
          aria-pressed={filters.is_seasoned}
        >
          <Flame className={`w-4 h-4 ${filters.is_seasoned ? 'fill-stone-950 text-stone-950' : 'text-amber-500'}`} />
          <span>Dry / Seasoned</span>
        </button>

        {/* 2. Offers Delivery */}
        <button
          onClick={() => toggleFilter('offers_delivery')}
          className={`flex items-center justify-center sm:justify-start gap-2 py-2.5 px-3.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-95 ${
            filters.offers_delivery
              ? 'bg-emerald-500 text-stone-950 border-emerald-400 shadow-md shadow-emerald-500/20 font-bold'
              : 'bg-stone-800/80 text-stone-300 border-stone-700 hover:border-stone-500'
          }`}
          aria-pressed={filters.offers_delivery}
        >
          <Truck className={`w-4 h-4 ${filters.offers_delivery ? 'text-stone-950' : 'text-emerald-400'}`} />
          <span>Offers Delivery</span>
        </button>

        {/* 3. Campfire Bundles */}
        <button
          onClick={() => toggleFilter('sell_bundles')}
          className={`flex items-center justify-center sm:justify-start gap-2 py-2.5 px-3.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-95 ${
            filters.sell_bundles
              ? 'bg-orange-500 text-stone-950 border-orange-400 shadow-md shadow-orange-500/20 font-bold'
              : 'bg-stone-800/80 text-stone-300 border-stone-700 hover:border-stone-500'
          }`}
          aria-pressed={filters.sell_bundles}
        >
          <PackageCheck className={`w-4 h-4 ${filters.sell_bundles ? 'text-stone-950' : 'text-orange-400'}`} />
          <span>Campfire Bundles</span>
        </button>

        {/* 4. Open on Weekends */}
        <button
          onClick={() => toggleFilter('is_open_weekends')}
          className={`flex items-center justify-center sm:justify-start gap-2 py-2.5 px-3.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-95 ${
            filters.is_open_weekends
              ? 'bg-blue-500 text-stone-950 border-blue-400 shadow-md shadow-blue-500/20 font-bold'
              : 'bg-stone-800/80 text-stone-300 border-stone-700 hover:border-stone-500'
          }`}
          aria-pressed={filters.is_open_weekends}
        >
          <CalendarCheck className={`w-4 h-4 ${filters.is_open_weekends ? 'text-stone-950' : 'text-blue-400'}`} />
          <span>Open Weekends</span>
        </button>
      </div>
    </section>
  );
};
