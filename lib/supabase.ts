import { createClient } from '@supabase/supabase-js';
import { State, City, Supplier } from './types';
import { MOCK_STATES, MOCK_CITIES, MOCK_SUPPLIERS } from './mockData';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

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
  const state = MOCK_STATES.find((s) => s.slug.toLowerCase() === stateSlug.toLowerCase()) || null;
  let city: City | null = null;

  if (state) {
    city = MOCK_CITIES.find(
      (c) => c.state_id === state.id && c.slug.toLowerCase() === citySlug.toLowerCase()
    ) || null;
  } else {
    // try direct city slug lookup
    city = MOCK_CITIES.find((c) => c.slug.toLowerCase() === citySlug.toLowerCase()) || null;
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

  if (!city) {
    return { state, city: null, suppliers: [] };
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

  // Fallback to Mock Data
  const suppliers = MOCK_SUPPLIERS.filter((sup) => sup.city_id === city.id);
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
  const state = (await getAllStates()).find((s) => s.slug === stateSlug) || null;
  if (!state) return { state: null, cities: [] };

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

  const cities = MOCK_CITIES.filter((c) => c.state_id === state.id);
  return { state, cities };
}
