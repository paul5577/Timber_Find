import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getSuppliersByCitySlug } from '@/lib/supabase';
import { CitySuppliersClient } from './CitySuppliersClient';

interface Props {
  params: {
    state: string;
    city: string;
  };
}

/**
 * Format string helper for title casing
 */
function capitalize(str: string): string {
  if (!str) return '';
  return str
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Programmatic Dynamic Metadata Generation for SEO
 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state: stateData, city: cityData } = await getSuppliersByCitySlug(
    params.state,
    params.city
  );

  const cityName = cityData ? cityData.name : capitalize(params.city);
  const stateName = stateData ? stateData.name : capitalize(params.state);

  const title = `Best Dry Firewood & Delivery in ${cityName}, ${stateName} | TimberFind`;
  const description = `Looking for premium firewood in ${cityName}, ${stateName}? Find seasoned oak, campfire bundles, or bulk cords with local pricing, delivery options, and weekend hours.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      siteName: 'TimberFind Firewood Directory',
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    alternates: {
      canonical: `/firewood/${params.state.toLowerCase()}/${params.city.toLowerCase()}`,
    },
  };
}

export default async function CityPage({ params }: Props) {
  const { state, city, suppliers } = await getSuppliersByCitySlug(
    params.state,
    params.city
  );

  if (!city || !state) {
    // If exact city/state not found in mock/db, fallback to capitalized names
    const fallbackState = {
      id: `st-${params.state}`,
      name: capitalize(params.state),
      code: params.state.substring(0, 2).toUpperCase(),
      slug: params.state.toLowerCase(),
    };
    const fallbackCity = {
      id: `ct-${params.city}`,
      state_id: fallbackState.id,
      name: capitalize(params.city),
      slug: params.city.toLowerCase(),
      latitude: 39.8283,
      longitude: -98.5795,
    };

    return (
      <CitySuppliersClient
        state={fallbackState}
        city={fallbackCity}
        initialSuppliers={suppliers}
      />
    );
  }

  return (
    <CitySuppliersClient
      state={state}
      city={city}
      initialSuppliers={suppliers}
    />
  );
}
