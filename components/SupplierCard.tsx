import React from 'react';
import { Phone, MapPin, Navigation, Flame, Truck, CalendarCheck, ShieldCheck, Star, PackageCheck } from 'lucide-react';
import { Supplier } from '@/lib/types';

interface SupplierCardProps {
  supplier: Supplier;
}

export const SupplierCard: React.FC<SupplierCardProps> = ({ supplier }) => {
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${supplier.latitude},${supplier.longitude}`;
  const phoneUrl = `tel:${supplier.phone.replace(/[^0-9+]/g, '')}`;

  return (
    <article className="bg-stone-900 border border-stone-800 rounded-2xl p-5 shadow-xl hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden">
      {/* Top Accent Stripe for Seasoned Dry Wood */}
      {supplier.is_seasoned && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600" />
      )}

      <div>
        {/* Header: Name, Price, and Reviews */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <h3 className="text-xl font-bold text-stone-100 group-hover:text-amber-400 transition-colors leading-tight">
              {supplier.name}
            </h3>
            <div className="flex items-center gap-2 mt-1 text-sm text-stone-400">
              <MapPin className="w-4 h-4 text-stone-500 flex-shrink-0" />
              <span className="truncate">{supplier.address}</span>
            </div>
          </div>

          <div className="flex flex-col items-end flex-shrink-0">
            <span className="inline-block bg-stone-800 text-amber-400 font-extrabold text-xs px-2.5 py-1 rounded-full border border-stone-700 tracking-widest">
              {supplier.price_indicator}
            </span>
            {supplier.raw_source_reviews && (
              <div className="flex items-center gap-1 mt-1 text-xs text-amber-400 font-semibold">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{supplier.raw_source_reviews.toFixed(1)}</span>
                {supplier.review_count && (
                  <span className="text-stone-500">({supplier.review_count})</span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Status Badges Grid */}
        <div className="flex flex-wrap gap-2 my-4">
          {supplier.is_seasoned && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-amber-950/80 text-amber-300 border border-amber-800/60 shadow-sm">
              <Flame className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              100% Seasoned Dry
            </span>
          )}

          {supplier.wood_type_oak && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-stone-800 text-stone-200 border border-stone-700">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Premium Oak
            </span>
          )}

          {supplier.wood_type_pine && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-stone-800 text-stone-300 border border-stone-700">
              Pine Wood
            </span>
          )}

          {supplier.offers_delivery && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-emerald-950/80 text-emerald-300 border border-emerald-800/60">
              <Truck className="w-3.5 h-3.5 text-emerald-400" />
              Delivery Available
            </span>
          )}

          {supplier.sell_bundles && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-stone-800 text-orange-300 border border-stone-700">
              <PackageCheck className="w-3.5 h-3.5 text-orange-400" />
              Campfire Bundles
            </span>
          )}

          {supplier.is_open_weekends && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-blue-950/80 text-blue-300 border border-blue-800/60">
              <CalendarCheck className="w-3.5 h-3.5 text-blue-400" />
              Open Weekends
            </span>
          )}
        </div>

        {supplier.distance !== undefined && (
          <div className="text-xs text-amber-400/90 font-medium mb-3">
            📍 Approx. {supplier.distance.toFixed(1)} miles away
          </div>
        )}
      </div>

      {/* Thumb-friendly Action Buttons */}
      <div className="grid grid-cols-2 gap-3 pt-3 border-t border-stone-800/80 mt-2">
        <a
          href={phoneUrl}
          className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm shadow-lg shadow-amber-500/20 active:scale-95 transition-all text-center"
          aria-label={`Call ${supplier.name}`}
        >
          <Phone className="w-4 h-4 fill-stone-950" />
          <span>Call Now</span>
        </a>

        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-100 font-bold text-sm border border-stone-700 active:scale-95 transition-all text-center"
          aria-label={`Get directions to ${supplier.name}`}
        >
          <Navigation className="w-4 h-4 text-amber-400" />
          <span>Directions</span>
        </a>
      </div>
    </article>
  );
};
