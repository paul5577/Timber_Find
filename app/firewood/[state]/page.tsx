import { Metadata } from 'next';
import Link from 'next/link';
import { getCitiesByStateSlug } from '@/lib/supabase';
import { MapPin, ArrowRight, Flame } from 'lucide-react';

interface Props {
  params: {
    state: string;
  };
}

function capitalize(str: string): string {
  if (!str) return '';
  return str
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state } = await getCitiesByStateSlug(params.state);
  const stateName = state ? state.name : capitalize(params.state);

  return {
    title: `Dry Firewood Suppliers & Delivery in ${stateName} | TimberFind`,
    description: `Browse firewood suppliers in ${stateName}. Find seasoned oak, pine, campfire bundles, cords, and delivery options by city.`,
  };
}

export default async function StateCitiesPage({ params }: Props) {
  const { state, cities } = await getCitiesByStateSlug(params.state);

  const stateName = state ? state.name : capitalize(params.state);
  const stateCode = state ? state.code : params.state.substring(0, 2).toUpperCase();

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <nav className="text-xs sm:text-sm text-stone-400 mb-6">
        <Link href="/firewood" className="hover:text-amber-400 transition-colors">
          Directory
        </Link>
        <span> / </span>
        <span className="text-amber-400 font-semibold">{stateName}</span>
      </nav>

      <header className="mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/80 border border-amber-800/60 text-amber-300 text-xs font-semibold mb-3">
          <Flame className="w-4 h-4 text-amber-400" />
          {stateCode} Cities Directory
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-100 tracking-tight">
          Firewood Suppliers in {stateName}
        </h1>
        <p className="text-stone-400 mt-2">
          Select a city below to view local seasoned firewood yards, prices, weekend hours, and home delivery options.
        </p>
      </header>

      {cities.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {cities.map((city) => (
            <Link
              key={city.id}
              href={`/firewood/${params.state.toLowerCase()}/${city.slug}`}
              className="bg-stone-900 border border-stone-800 hover:border-amber-500/50 p-6 rounded-2xl transition-all group flex items-center justify-between shadow-lg"
            >
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0" />
                <div>
                  <h2 className="text-lg font-bold text-stone-100 group-hover:text-amber-400 transition-colors">
                    {city.name}
                  </h2>
                  <span className="text-xs text-stone-400">{stateName}</span>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-stone-500 group-hover:text-amber-400 group-hover:translate-x-1 transition-all" />
            </Link>
          ))}
        </div>
      ) : (
        <div className="bg-stone-900 border border-stone-800 rounded-2xl p-8 text-center">
          <p className="text-stone-400 text-sm">
            No cities listed yet for {stateName}. Explore our featured city below:
          </p>
          <Link
            href="/firewood/california/redding"
            className="inline-block mt-4 bg-amber-500 text-stone-950 font-bold px-4 py-2 rounded-xl text-sm"
          >
            Go to Redding, CA Firewood Page
          </Link>
        </div>
      )}
    </div>
  );
}
