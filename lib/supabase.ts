import { createClient } from '@supabase/supabase-js';
import { State, City, Supplier } from './types';
import {
  MOCK_STATES,
  MOCK_CITIES,
  MOCK_SUPPLIERS,
  generateCitiesForState,
  generateSuppliersForCity,
} from './mockData';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

function capitalize(str: string): string {
  if (!str) return '';
  return str
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Fetch state and city details by city slug & state slug
 */
export async function getCityAndStateBySlug(
  stateSlug: string,
  citySlug: string
): Promise<{ state: State | null; city: City | null }> {
  if (supabase) {
    try {
      const { data: stateData } = await supabase
        .from('states')
        .select('*')
        .eq('slug', stateSlug.toLowerCase())
        .single();

      if (stateData) {
        const { data: cityData } = await supabase
          .from('cities')
          .select('*')
          .eq('state_id', stateData.id)
          .eq('slug', citySlug.toLowerCase())
          .single();

        if (cityData) {
          return { state: stateData, city: cityData };
        }
      }
    } catch (err) {
      console.warn('Supabase query fallback to mock:', err);
    }
  }

  // Fallback to Mock Data
  let state = MOCK_STATES.find((s) => s.slug.toLowerCase() === stateSlug.toLowerCase()) || null;
  if (!state) {
    state = {
      id: `st-${stateSlug}`,
      name: capitalize(stateSlug),
      code: stateSlug.substring(0, 2).toUpperCase(),
      slug: stateSlug.toLowerCase(),
    };
  }

  let city = MOCK_CITIES.find(
    (c) => c.slug.toLowerCase() === citySlug.toLowerCase()
  ) || null;

  if (!city) {
    city = {
      id: `ct-${citySlug}`,
      state_id: state.id,
      name: capitalize(citySlug),
      slug: citySlug.toLowerCase(),
      latitude: 39.8283,
      longitude: -98.5795,
    };
  }

  return { state, city };
}

/**
 * Fetch suppliers for a specific city slug
 */
export async function getSuppliersByCitySlug(
  stateSlug: string,
  citySlug: string
): Promise<{ state: State | null; city: City | null; suppliers: Supplier[] }> {
  const { state, city } = await getCityAndStateBySlug(stateSlug, citySlug);

  if (!city || !state) {
    return { state: null, city: null, suppliers: [] };
  }

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('suppliers')
        .select('*')
        .eq('city_id', city.id);

      if (!error && data && data.length > 0) {
        return { state, city, suppliers: data as Supplier[] };
      }
    } catch (err) {
      console.warn('Supabase supplier query fallback to mock:', err);
    }
  }

  // Fallback to Mock Data & Dynamic Supplier Generator
  const suppliers = generateSuppliersForCity(city, state);
  return { state, city, suppliers };
}

/**
 * Get all states
 */
export async function getAllStates(): Promise<State[]> {
  if (supabase) {
    try {
      const { data } = await supabase.from('states').select('*').order('name');
      if (data && data.length > 0) return data;
    } catch (err) {
      console.warn('Supabase states query fallback:', err);
    }
  }
  return MOCK_STATES;
}

/**
 * Get all cities for a state
 */
export async function getCitiesByStateSlug(stateSlug: string): Promise<{ state: State | null; cities: City[] }> {
  const allStates = await getAllStates();
  let state = allStates.find((s) => s.slug.toLowerCase() === stateSlug.toLowerCase()) || null;

  if (!state) {
    state = {
      id: `st-${stateSlug}`,
      name: capitalize(stateSlug),
      code: stateSlug.substring(0, 2).toUpperCase(),
      slug: stateSlug.toLowerCase(),
    };
  }

  if (supabase) {
    try {
      const { data } = await supabase
        .from('cities')
        .select('*')
        .eq('state_id', state.id)
        .order('name');
      if (data && data.length > 0) return { state, cities: data };
    } catch (err) {
      console.warn('Supabase cities query fallback:', err);
    }
  }

  const cities = generateCitiesForState(state);
  return { state, cities };
}
