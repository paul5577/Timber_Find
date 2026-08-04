'use client';

import React, { useState, useMemo } from 'react';
import { Supplier, State, City, FilterState } from '@/lib/types';
import { SupplierCard } from '@/components/SupplierCard';
import { FilterGroup } from '@/components/FilterGroup';
import { Search, Flame, MapPin, AlertCircle, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface CitySuppliersClientProps {
  state: State;
  city: City;
  initialSuppliers: Supplier[];
}

export const CitySuppliersClient: React.FC<CitySuppliersClientProps> = ({
  state,
  city,
  initialSuppliers,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<FilterState>({
    offers_delivery: false,
    is_seasoned: false,
    sell_bundles: false,
    is_open_weekends: false,
  });

  const handleResetFilters = () => {
    setFilters({
      offers_delivery: false,
      is_seasoned: false,
      sell_bundles: false,
      is_open_weekends: false,
    });
    setSearchTerm('');
  };

  const filteredSuppliers = useMemo(() => {
    return initialSuppliers.filter((sup) => {
      // 1. Text Search Filter
      if (
        searchTerm.trim() !== '' &&
        !sup.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !sup.address.toLowerCase().includes(searchTerm.toLowerCase())
      ) {
        return false;
      }

      // 2. Boolean Nuanced Filters
      if (filters.offers_delivery && !sup.offers_delivery) return false;
      if (filters.is_seasoned && !sup.is_seasoned) return false;
      if (filters.sell_bundles && !sup.sell_bundles) return false;
      if (filters.is_open_weekends && !sup.is_open_weekends) return false;

      return true;
    });
  }, [initialSuppliers, searchTerm, filters]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 sm:py-10">
      {/* Breadcrumb & Navigation */}
      <nav className="flex items-center gap-2 text-xs sm:text-sm text-stone-400 mb-6">
        <Link href="/firewood" className="hover:text-amber-400 transition-colors">
          Directory
        </Link>
        <span>/</span>
        <Link href={`/firewood/${state.slug}`} className="hover:text-amber-400 transition-colors">
          {state.name}
        </Link>
        <span>/</span>
        <span className="text-amber-400 font-semibold">{city.name}</span>
      </nav>

      {/* Page Header */}
      <header className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/80 border border-amber-800/60 text-amber-300 text-xs font-semibold mb-3">
          <Flame className="w-4 h-4 text-amber-400 animate-pulse" />
          Verified Local Firewood Suppliers
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-100 tracking-tight leading-tight">
          Dry Firewood & Delivery in <span className="text-amber-400">{city.name}</span>, {state.code}
        </h1>

        <p className="mt-3 text-sm sm:text-base text-stone-300 max-w-3xl leading-relaxed">
          Find seasoned oak, campfire bundles, or bulk cords with verified local pricing, delivery options, and weekend availability near {city.name}, {state.name}.
        </p>
      </header>

      {/* Search Input Bar */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-500" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={`Search suppliers by name or address in ${city.name}...`}
          className="w-full bg-stone-900 border border-stone-800 text-stone-100 placeholder-stone-500 text-sm sm:text-base rounded-2xl pl-12 pr-4 py-3.5 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all shadow-inner"
        />
        {searchTerm && (
          <button
            onClick={() => setSearchTerm('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-xs bg-stone-800 text-stone-400 hover:text-stone-100 px-2 py-1 rounded-lg"
          >
            Clear
          </button>
        )}
      </div>

      {/* Interactive Filter Group */}
      <FilterGroup
        filters={filters}
        onFilterChange={setFilters}
        onResetFilters={handleResetFilters}
        totalCount={initialSuppliers.length}
        filteredCount={filteredSuppliers.length}
      />

      {/* Supplier Grid or Empty State */}
      {filteredSuppliers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredSuppliers.map((supplier) => (
            <SupplierCard key={supplier.id} supplier={supplier} />
          ))}
        </div>
      ) : (
        <div className="bg-stone-900/60 border border-stone-800 rounded-2xl p-8 text-center my-8 max-w-lg mx-auto">
          <AlertCircle className="w-12 h-12 text-amber-500 mx-auto mb-3 opacity-80" />
          <h3 className="text-xl font-bold text-stone-200 mb-2">No Suppliers Matched</h3>
          <p className="text-stone-400 text-sm mb-6">
            We couldn&apos;t find any suppliers matching your current filter criteria in {city.name}. Try toggling off some filters to expand your search.
          </p>
          <button
            onClick={handleResetFilters}
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-amber-500/20 active:scale-95 transition-all"
          >
            Reset All Filters
          </button>
        </div>
      )}

      {/* Local Firewood FAQ & Information for SEO */}
      <section className="mt-16 pt-10 border-t border-stone-800/80">
        <h2 className="text-2xl font-bold text-stone-200 mb-6">
          Buying Firewood in {city.name}, {state.name}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-stone-400">
          <div className="bg-stone-900/50 p-5 rounded-2xl border border-stone-800">
            <h3 className="font-bold text-amber-400 text-base mb-2">What is a Cord of Wood?</h3>
            <p className="leading-relaxed">
              A full cord of firewood measures 128 cubic feet (typically 4ft x 4ft x 8ft). When buying in {city.name}, confirm whether price estimates are for a full cord or face cord.
            </p>
          </div>
          <div className="bg-stone-900/50 p-5 rounded-2xl border border-stone-800">
            <h3 className="font-bold text-amber-400 text-base mb-2">Why Choose Seasoned Firewood?</h3>
            <p className="leading-relaxed">
              Seasoned firewood has a moisture content below 20%, ensuring it burns hotter, produces less smoke, and prevents dangerous creosote buildup in chimneys.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
