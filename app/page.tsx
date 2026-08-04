'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Navigation, Search, Flame, Truck, CalendarCheck, ShieldCheck, MapPin, ArrowRight } from 'lucide-react';
import { MOCK_STATES, MOCK_CITIES } from '@/lib/mockData';

export default function HomePage() {
  const router = useRouter();
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // HTML5 Geolocation Trigger
  const handleNearMeClick = () => {
    setGeoLoading(true);
    setGeoError(null);

    if (!navigator.geolocation) {
      setGeoError('Geolocation is not supported by your browser.');
      setGeoLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setGeoLoading(false);
        // Automatically route to closest demo city (e.g. Redding)
        router.push('/firewood/california/redding');
      },
      (error) => {
        setGeoLoading(false);
        setGeoError('Unable to retrieve location. Defaulting to Redding, CA.');
        setTimeout(() => {
          router.push('/firewood/california/redding');
        }, 1200);
      },
      { timeout: 8000 }
    );
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const term = searchQuery.toLowerCase().trim();

    // Check if matches city name
    const foundCity = MOCK_CITIES.find((c) => c.name.toLowerCase().includes(term) || c.slug.includes(term));
    if (foundCity) {
      const parentState = MOCK_STATES.find((s) => s.id === foundCity.state_id);
      router.push(`/firewood/${parentState?.slug || 'california'}/${foundCity.slug}`);
      return;
    }

    // Check if matches state name
    const foundState = MOCK_STATES.find((s) => s.name.toLowerCase().includes(term) || s.slug.includes(term));
    if (foundState) {
      router.push(`/firewood/${foundState.slug}`);
      return;
    }

    // Default to Redding CA search
    router.push('/firewood/california/redding');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:py-16">
      {/* Hero Section */}
      <section className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-950/80 border border-amber-700/60 text-amber-300 text-xs sm:text-sm font-semibold mb-6 shadow-inner">
          <Flame className="w-4 h-4 text-amber-400 fill-amber-400 animate-pulse" />
          The Nuanced Firewood Finder
        </div>

        <h1 className="text-4xl sm:text-6xl font-black text-stone-100 tracking-tight leading-none mb-6">
          Find Dry, Seasoned <br className="hidden sm:inline" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500">
            Firewood Near You
          </span>
        </h1>

        <p className="text-base sm:text-xl text-stone-300 leading-relaxed mb-8 font-normal">
          Google Maps misses crucial local supplier details. We show you who has true seasoned wood, delivers to your doorstep, sells bundles or full cords, and opens on weekends.
        </p>

        {/* Mobile-First Location Action Card */}
        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-xl mb-6">
          {/* Prominent Geolocation Button */}
          <button
            onClick={handleNearMeClick}
            disabled={geoLoading}
            className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-black text-base sm:text-lg py-4 px-6 rounded-2xl shadow-xl shadow-amber-500/25 flex items-center justify-center gap-3 active:scale-98 transition-all group border border-amber-400/40"
          >
            <Navigation className={`w-5 h-5 fill-stone-950 ${geoLoading ? 'animate-spin' : 'group-hover:rotate-45 transition-transform'}`} />
            <span>{geoLoading ? 'Detecting Location...' : 'Find Firewood Near Me'}</span>
          </button>

          {geoError && (
            <p className="text-xs text-amber-400 mt-2 font-medium">{geoError}</p>
          )}

          <div className="relative my-4 flex items-center justify-center">
            <div className="border-t border-stone-800 w-full"></div>
            <span className="bg-stone-900 px-3 text-xs text-stone-500 uppercase tracking-widest font-bold absolute">
              or search by city
            </span>
          </div>

          {/* City / Zip Search Form */}
          <form onSubmit={handleSearchSubmit} className="flex gap-2">
            <div className="relative flex-grow">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Enter city or state (e.g. Redding, Bend, CA)..."
                className="w-full bg-stone-950 border border-stone-800 text-stone-100 placeholder-stone-500 text-sm rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all"
              />
            </div>
            <button
              type="submit"
              className="bg-stone-800 hover:bg-stone-700 text-stone-100 font-bold px-4 rounded-xl border border-stone-700 text-sm flex items-center gap-1.5 transition-colors"
            >
              <span>Search</span>
            </button>
          </form>
        </div>
      </section>

      {/* Value Proposition Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 my-16">
        <div className="bg-stone-900/60 border border-stone-800 p-6 rounded-2xl">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-4">
            <Flame className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-stone-100 mb-2">100% Seasoned Verification</h3>
          <p className="text-sm text-stone-400 leading-relaxed">
            Never get stuck with wet, unseasoned green wood. Filter by verified dry kiln-dried or seasoned oak and hard wood.
          </p>
        </div>

        <div className="bg-stone-900/60 border border-stone-800 p-6 rounded-2xl">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
            <Truck className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-stone-100 mb-2">Pickup vs Delivery Options</h3>
          <p className="text-sm text-stone-400 leading-relaxed">
            Know upfront whether suppliers offer home driveway delivery or require self-pickup with a truck.
          </p>
        </div>

        <div className="bg-stone-900/60 border border-stone-800 p-6 rounded-2xl">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 mb-4">
            <CalendarCheck className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-stone-100 mb-2">Weekend & Bundles Status</h3>
          <p className="text-sm text-stone-400 leading-relaxed">
            Planning a weekend camping trip? Find suppliers open Saturday and Sunday selling small campfire wood bundles.
          </p>
        </div>
      </section>

      {/* Featured Cities Quick Links */}
      <section className="my-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-stone-100 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-amber-500" />
            Popular Firewood Cities
          </h2>
          <Link href="/firewood" className="text-xs sm:text-sm font-semibold text-amber-400 hover:underline flex items-center gap-1">
            Browse All States <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {MOCK_CITIES.map((city) => {
            const state = MOCK_STATES.find((s) => s.id === city.state_id);
            return (
              <Link
                key={city.id}
                href={`/firewood/${state?.slug || 'california'}/${city.slug}`}
                className="bg-stone-900 hover:bg-stone-800 border border-stone-800 hover:border-amber-500/40 p-4 rounded-2xl transition-all group flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-bold text-stone-100 group-hover:text-amber-400 transition-colors">
                    {city.name}
                  </h3>
                  <span className="text-xs text-stone-400">{state?.name || 'California'}</span>
                </div>
                <div className="mt-3 flex items-center text-xs text-amber-500 font-semibold">
                  <span>View Suppliers &rarr;</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
