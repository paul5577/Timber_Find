import { Metadata } from 'next';
import Link from 'next/link';
import { getAllStates } from '@/lib/supabase';
import { MapPin, ArrowRight, Flame } from 'lucide-react';

export const metadata: Metadata = {
  title: 'All States Firewood Directory | TimberFind',
  description: 'Browse dry seasoned firewood suppliers by state. Find local pricing, cord availability, delivery options, and weekend hours nationwide.',
};

export default async function AllStatesPage() {
  const states = await getAllStates();

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <nav className="text-xs sm:text-sm text-stone-400 mb-6">
        <Link href="/" className="hover:text-amber-400 transition-colors">
          Home
        </Link>
        <span> / </span>
        <span className="text-amber-400 font-semibold">Firewood Directory</span>
      </nav>

      <header className="mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/80 border border-amber-800/60 text-amber-300 text-xs font-semibold mb-3">
          <Flame className="w-4 h-4 text-amber-400" />
          State Index
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-100 tracking-tight">
          Firewood Directory by State
        </h1>
        <p className="text-stone-400 mt-2">
          Select a state below to explore local cities, suppliers, seasoned hardwood options, and delivery services.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {states.map((st) => (
          <Link
            key={st.id}
            href={`/firewood/${st.slug}`}
            className="bg-stone-900 border border-stone-800 hover:border-amber-500/50 p-6 rounded-2xl transition-all group flex items-center justify-between shadow-lg"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-stone-800 flex items-center justify-center font-bold text-amber-400 border border-stone-700 text-lg">
                {st.code}
              </div>
              <div>
                <h2 className="text-xl font-bold text-stone-100 group-hover:text-amber-400 transition-colors">
                  {st.name}
                </h2>
                <span className="text-xs text-stone-400">View City Directory</span>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-stone-500 group-hover:text-amber-400 group-hover:translate-x-1 transition-all" />
          </Link>
        ))}
      </div>
    </div>
  );
}
