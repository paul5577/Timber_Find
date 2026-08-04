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

function capitalize(str: string): string {
  if (!str) return '';
  return str
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state: stateData, city: cityData } = await getSuppliersByCitySlug(
    params.state,
    params.city
  );

  const cityName = cityData ? cityData.name : capitalize(params.city);
  const stateName = stateData ? stateData.name : capitalize(params.state);
  const lat = cityData ? cityData.latitude : 39.8283;
  const lng = cityData ? cityData.longitude : -98.5795;

  const title = `Best Dry Firewood & Delivery in ${cityName}, ${stateName} | TimberFind`;
  const description = `Looking for premium firewood in ${cityName}, ${stateName}? Find seasoned oak, campfire bundles, or bulk cords with local pricing, delivery options, and weekend hours.`;
  const ogImageUrl = 'https://timber-find.vercel.app/images/og-image.png';

  return {
    title,
    description,
    keywords: [
      `firewood in ${cityName} ${stateName}`,
      `dry firewood ${cityName}`,
      `seasoned firewood ${cityName}`,
      `firewood delivery ${cityName}`,
      `cord of wood ${cityName}`,
    ],
    openGraph: {
      title,
      description,
      type: 'website',
      siteName: 'TimberFind Firewood Directory',
      locale: 'en_US',
      images: [
        {
          url: ogImageUrl,
          secureUrl: ogImageUrl,
          width: 1200,
          height: 630,
          type: 'image/png',
          alt: `Dry Firewood Suppliers in ${cityName}, ${stateName}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
    },
    other: {
      'geo.region': `US-${stateData ? stateData.code : 'US'}`,
      'geo.placename': `${cityName}, ${stateName}`,
      'geo.position': `${lat};${lng}`,
      ICBM: `${lat}, ${lng}`,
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
