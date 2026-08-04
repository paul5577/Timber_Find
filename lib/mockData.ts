import { State, City, Supplier } from './types';

export const MOCK_STATES: State[] = [
  { id: 'st-al', name: 'Alabama', code: 'AL', slug: 'alabama' },
  { id: 'st-ak', name: 'Alaska', code: 'AK', slug: 'alaska' },
  { id: 'st-az', name: 'Arizona', code: 'AZ', slug: 'arizona' },
  { id: 'st-ar', name: 'Arkansas', code: 'AR', slug: 'arkansas' },
  { id: 'st-ca', name: 'California', code: 'CA', slug: 'california' },
  { id: 'st-co', name: 'Colorado', code: 'CO', slug: 'colorado' },
  { id: 'st-ct', name: 'Connecticut', code: 'CT', slug: 'connecticut' },
  { id: 'st-de', name: 'Delaware', code: 'DE', slug: 'delaware' },
  { id: 'st-dc', name: 'District of Columbia', code: 'DC', slug: 'district-of-columbia' },
  { id: 'st-fl', name: 'Florida', code: 'FL', slug: 'florida' },
  { id: 'st-ga', name: 'Georgia', code: 'GA', slug: 'georgia' },
  { id: 'st-hi', name: 'Hawaii', code: 'HI', slug: 'hawaii' },
  { id: 'st-id', name: 'Idaho', code: 'ID', slug: 'idaho' },
  { id: 'st-il', name: 'Illinois', code: 'IL', slug: 'illinois' },
  { id: 'st-in', name: 'Indiana', code: 'IN', slug: 'indiana' },
  { id: 'st-ia', name: 'Iowa', code: 'IA', slug: 'iowa' },
  { id: 'st-ks', name: 'Kansas', code: 'KS', slug: 'kansas' },
  { id: 'st-ky', name: 'Kentucky', code: 'KY', slug: 'kentucky' },
  { id: 'st-la', name: 'Louisiana', code: 'LA', slug: 'louisiana' },
  { id: 'st-me', name: 'Maine', code: 'ME', slug: 'maine' },
  { id: 'st-md', name: 'Maryland', code: 'MD', slug: 'maryland' },
  { id: 'st-ma', name: 'Massachusetts', code: 'MA', slug: 'massachusetts' },
  { id: 'st-mi', name: 'Michigan', code: 'MI', slug: 'michigan' },
  { id: 'st-mn', name: 'Minnesota', code: 'MN', slug: 'minnesota' },
  { id: 'st-ms', name: 'Mississippi', code: 'MS', slug: 'mississippi' },
  { id: 'st-mo', name: 'Missouri', code: 'MO', slug: 'missouri' },
  { id: 'st-mt', name: 'Montana', code: 'MT', slug: 'montana' },
  { id: 'st-ne', name: 'Nebraska', code: 'NE', slug: 'nebraska' },
  { id: 'st-nv', name: 'Nevada', code: 'NV', slug: 'nevada' },
  { id: 'st-nh', name: 'New Hampshire', code: 'NH', slug: 'new-hampshire' },
  { id: 'st-nj', name: 'New Jersey', code: 'NJ', slug: 'new-jersey' },
  { id: 'st-nm', name: 'New Mexico', code: 'NM', slug: 'new-mexico' },
  { id: 'st-ny', name: 'New York', code: 'NY', slug: 'new-york' },
  { id: 'st-nc', name: 'North Carolina', code: 'NC', slug: 'north-carolina' },
  { id: 'st-nd', name: 'North Dakota', code: 'ND', slug: 'north-dakota' },
  { id: 'st-oh', name: 'Ohio', code: 'OH', slug: 'ohio' },
  { id: 'st-ok', name: 'Oklahoma', code: 'OK', slug: 'oklahoma' },
  { id: 'st-or', name: 'Oregon', code: 'OR', slug: 'oregon' },
  { id: 'st-pa', name: 'Pennsylvania', code: 'PA', slug: 'pennsylvania' },
  { id: 'st-ri', name: 'Rhode Island', code: 'RI', slug: 'rhode-island' },
  { id: 'st-sc', name: 'South Carolina', code: 'SC', slug: 'south-carolina' },
  { id: 'st-sd', name: 'South Dakota', code: 'SD', slug: 'south-dakota' },
  { id: 'st-tn', name: 'Tennessee', code: 'TN', slug: 'tennessee' },
  { id: 'st-tx', name: 'Texas', code: 'TX', slug: 'texas' },
  { id: 'st-ut', name: 'Utah', code: 'UT', slug: 'utah' },
  { id: 'st-vt', name: 'Vermont', code: 'VT', slug: 'vermont' },
  { id: 'st-va', name: 'Virginia', code: 'VA', slug: 'virginia' },
  { id: 'st-wa', name: 'Washington', code: 'WA', slug: 'washington' },
  { id: 'st-wv', name: 'West Virginia', code: 'WV', slug: 'west-virginia' },
  { id: 'st-wi', name: 'Wisconsin', code: 'WI', slug: 'wisconsin' },
  { id: 'st-wy', name: 'Wyoming', code: 'WY', slug: 'wyoming' },
];

export const MOCK_CITIES: City[] = [
  // California
  { id: 'ct-redding', state_id: 'st-ca', name: 'Redding', slug: 'redding', latitude: 40.5865, longitude: -122.3917 },
  { id: 'ct-sacramento', state_id: 'st-ca', name: 'Sacramento', slug: 'sacramento', latitude: 38.5816, longitude: -121.4944 },
  { id: 'ct-tahoe', state_id: 'st-ca', name: 'Truckee', slug: 'truckee', latitude: 39.3280, longitude: -120.1833 },
  { id: 'ct-fresno', state_id: 'st-ca', name: 'Fresno', slug: 'fresno', latitude: 36.7468, longitude: -119.7726 },

  // Oregon
  { id: 'ct-bend', state_id: 'st-or', name: 'Bend', slug: 'bend', latitude: 44.0582, longitude: -121.3153 },
  { id: 'ct-portland', state_id: 'st-or', name: 'Portland', slug: 'portland', latitude: 45.5152, longitude: -122.6784 },
  { id: 'ct-eugene', state_id: 'st-or', name: 'Eugene', slug: 'eugene', latitude: 44.0521, longitude: -123.0868 },

  // Washington
  { id: 'ct-seattle', state_id: 'st-wa', name: 'Seattle', slug: 'seattle', latitude: 47.6062, longitude: -122.3321 },
  { id: 'ct-spokane', state_id: 'st-wa', name: 'Spokane', slug: 'spokane', latitude: 47.6588, longitude: -117.4260 },
  { id: 'ct-tacoma', state_id: 'st-wa', name: 'Tacoma', slug: 'tacoma', latitude: 47.2529, longitude: -122.4443 },

  // Colorado
  { id: 'ct-denver', state_id: 'st-co', name: 'Denver', slug: 'denver', latitude: 39.7392, longitude: -104.9903 },
  { id: 'ct-boulder', state_id: 'st-co', name: 'Boulder', slug: 'boulder', latitude: 40.0150, longitude: -105.2705 },

  // Texas
  { id: 'ct-austin', state_id: 'st-tx', name: 'Austin', slug: 'austin', latitude: 30.2672, longitude: -97.7431 },
  { id: 'ct-dallas', state_id: 'st-tx', name: 'Dallas', slug: 'dallas', latitude: 32.7767, longitude: -96.7970 },
  { id: 'ct-houston', state_id: 'st-tx', name: 'Houston', slug: 'houston', latitude: 29.7604, longitude: -95.3698 },

  // New York
  { id: 'ct-albany', state_id: 'st-ny', name: 'Albany', slug: 'albany', latitude: 42.6526, longitude: -73.7562 },
  { id: 'ct-buffalo', state_id: 'st-ny', name: 'Buffalo', slug: 'buffalo', latitude: 42.8864, longitude: -78.8784 },
  { id: 'ct-syracuse', state_id: 'st-ny', name: 'Syracuse', slug: 'syracuse', latitude: 43.0481, longitude: -76.1474 },

  // Florida
  { id: 'ct-orlando', state_id: 'st-fl', name: 'Orlando', slug: 'orlando', latitude: 28.5383, longitude: -81.3792 },
  { id: 'ct-tampa', state_id: 'st-fl', name: 'Tampa', slug: 'tampa', latitude: 27.9506, longitude: -82.4572 },

  // Illinois
  { id: 'ct-chicago', state_id: 'st-il', name: 'Chicago', slug: 'chicago', latitude: 41.8781, longitude: -87.6298 },
  { id: 'ct-peoria', state_id: 'st-il', name: 'Peoria', slug: 'peoria', latitude: 40.6936, longitude: -89.5890 },

  // Georgia
  { id: 'ct-atlanta', state_id: 'st-ga', name: 'Atlanta', slug: 'atlanta', latitude: 33.7490, longitude: -84.3880 },

  // North Carolina
  { id: 'ct-charlotte', state_id: 'st-nc', name: 'Charlotte', slug: 'charlotte', latitude: 35.2271, longitude: -80.8431 },
  { id: 'ct-asheville', state_id: 'st-nc', name: 'Asheville', slug: 'asheville', latitude: 35.5951, longitude: -82.5515 },

  // Pennsylvania
  { id: 'ct-philly', state_id: 'st-pa', name: 'Philadelphia', slug: 'philadelphia', latitude: 39.9526, longitude: -75.1652 },
  { id: 'ct-pittsburgh', state_id: 'st-pa', name: 'Pittsburgh', slug: 'pittsburgh', latitude: 40.4406, longitude: -79.9959 },

  // Ohio
  { id: 'ct-columbus', state_id: 'st-oh', name: 'Columbus', slug: 'columbus', latitude: 39.9612, longitude: -82.9988 },

  // Arizona
  { id: 'ct-phoenix', state_id: 'st-az', name: 'Phoenix', slug: 'phoenix', latitude: 33.4484, longitude: -112.0740 },
  { id: 'ct-flagstaff', state_id: 'st-az', name: 'Flagstaff', slug: 'flagstaff', latitude: 35.1983, longitude: -111.6513 },

  // Michigan
  { id: 'ct-traverse', state_id: 'st-mi', name: 'Traverse City', slug: 'traverse-city', latitude: 44.7631, longitude: -85.6206 },

  // Tennessee
  { id: 'ct-nashville', state_id: 'st-tn', name: 'Nashville', slug: 'nashville', latitude: 36.1627, longitude: -86.7816 },
];

export const MOCK_SUPPLIERS: Supplier[] = [
  // Redding, CA suppliers
  {
    id: 'sup-1',
    city_id: 'ct-redding',
    name: 'Shasta Timber & Firewood Supply',
    address: '4280 Enterprise Dr, Redding, CA 96002',
    phone: '(530) 555-0142',
    website: 'https://shastafirewood.example.com',
    latitude: 40.5520,
    longitude: -122.3510,
    wood_type_oak: true,
    wood_type_pine: true,
    is_seasoned: true,
    sell_bundles: true,
    sell_cords: true,
    offers_delivery: true,
    offers_pickup: true,
    is_open_weekends: true,
    price_indicator: '$$',
    raw_source_reviews: 4.8,
    review_count: 34,
  },
  {
    id: 'sup-2',
    city_id: 'ct-redding',
    name: 'Valley Kiln-Dried Hardwoods',
    address: '1890 Highway 273, Redding, CA 96001',
    phone: '(530) 555-0199',
    latitude: 40.5110,
    longitude: -122.3780,
    wood_type_oak: true,
    wood_type_pine: false,
    is_seasoned: true,
    sell_bundles: false,
    sell_cords: true,
    offers_delivery: true,
    offers_pickup: true,
    is_open_weekends: false,
    price_indicator: '$$$',
    raw_source_reviews: 4.9,
    review_count: 52,
  },
  {
    id: 'sup-3',
    city_id: 'ct-redding',
    name: 'Redding Campfire Bundles & Cedar',
    address: '765 Cypress Ave, Redding, CA 96002',
    phone: '(530) 555-0128',
    latitude: 40.5730,
    longitude: -122.3690,
    wood_type_oak: false,
    wood_type_pine: true,
    is_seasoned: false,
    sell_bundles: true,
    sell_cords: false,
    offers_delivery: false,
    offers_pickup: true,
    is_open_weekends: true,
    price_indicator: '$',
    raw_source_reviews: 4.3,
    review_count: 19,
  },
  {
    id: 'sup-4',
    city_id: 'ct-redding',
    name: 'Whiskeytown Firewood Yard',
    address: '12410 Highway 299 W, Redding, CA 96003',
    phone: '(530) 555-0176',
    latitude: 40.6120,
    longitude: -122.4610,
    wood_type_oak: true,
    wood_type_pine: true,
    is_seasoned: true,
    sell_bundles: true,
    sell_cords: true,
    offers_delivery: true,
    offers_pickup: true,
    is_open_weekends: true,
    price_indicator: '$$',
    raw_source_reviews: 4.7,
    review_count: 41,
  },

  // Bend, OR suppliers
  {
    id: 'sup-5',
    city_id: 'ct-bend',
    name: 'High Desert Seasoned Wood',
    address: '61450 SE 27th St, Bend, OR 97702',
    phone: '(541) 555-0812',
    website: 'https://bendfirewood.example.com',
    latitude: 44.0320,
    longitude: -121.2820,
    wood_type_oak: true,
    wood_type_pine: true,
    is_seasoned: true,
    sell_bundles: true,
    sell_cords: true,
    offers_delivery: true,
    offers_pickup: true,
    is_open_weekends: true,
    price_indicator: '$$',
    raw_source_reviews: 4.9,
    review_count: 67,
  },

  // Austin, TX suppliers
  {
    id: 'sup-9',
    city_id: 'ct-austin',
    name: 'Lone Star Seasoned Post Oak & Mesquite',
    address: '8900 E Riverside Dr, Austin, TX 78744',
    phone: '(512) 555-0192',
    latitude: 30.2210,
    longitude: -97.6890,
    wood_type_oak: true,
    wood_type_pine: false,
    is_seasoned: true,
    sell_bundles: true,
    sell_cords: true,
    offers_delivery: true,
    offers_pickup: true,
    is_open_weekends: true,
    price_indicator: '$$',
    raw_source_reviews: 4.9,
    review_count: 104,
  },
  {
    id: 'sup-10',
    city_id: 'ct-austin',
    name: 'Hill Country BBQ & Firewood Co',
    address: '14200 US-290 W, Austin, TX 78737',
    phone: '(512) 555-0844',
    latitude: 30.1980,
    longitude: -97.9420,
    wood_type_oak: true,
    wood_type_pine: true,
    is_seasoned: true,
    sell_bundles: true,
    sell_cords: true,
    offers_delivery: true,
    offers_pickup: true,
    is_open_weekends: true,
    price_indicator: '$$$',
    raw_source_reviews: 4.8,
    review_count: 78,
  },

  // Seattle, WA suppliers
  {
    id: 'sup-11',
    city_id: 'ct-seattle',
    name: 'Puget Sound Dry Douglas Fir & Alder',
    address: '7890 1st Ave S, Seattle, WA 98108',
    phone: '(206) 555-0321',
    latitude: 47.5320,
    longitude: -122.3340,
    wood_type_oak: true,
    wood_type_pine: true,
    is_seasoned: true,
    sell_bundles: true,
    sell_cords: true,
    offers_delivery: true,
    offers_pickup: true,
    is_open_weekends: true,
    price_indicator: '$$',
    raw_source_reviews: 4.8,
    review_count: 55,
  },

  // Denver, CO suppliers
  {
    id: 'sup-8',
    city_id: 'ct-denver',
    name: 'Mile High Timber & Firewood',
    address: '5200 Smith Rd, Denver, CO 80216',
    phone: '(303) 555-0144',
    latitude: 39.7820,
    longitude: -104.9280,
    wood_type_oak: true,
    wood_type_pine: true,
    is_seasoned: true,
    sell_bundles: true,
    sell_cords: true,
    offers_delivery: true,
    offers_pickup: true,
    is_open_weekends: true,
    price_indicator: '$$',
    raw_source_reviews: 4.7,
    review_count: 62,
  },

  // Atlanta, GA suppliers
  {
    id: 'sup-12',
    city_id: 'ct-atlanta',
    name: 'Peach State Seasoned Hickory & Oak',
    address: '2400 Moreland Ave SE, Atlanta, GA 30315',
    phone: '(404) 555-0988',
    latitude: 33.6890,
    longitude: -84.3490,
    wood_type_oak: true,
    wood_type_pine: true,
    is_seasoned: true,
    sell_bundles: true,
    sell_cords: true,
    offers_delivery: true,
    offers_pickup: true,
    is_open_weekends: true,
    price_indicator: '$$',
    raw_source_reviews: 4.7,
    review_count: 48,
  },

  // Albany, NY suppliers
  {
    id: 'sup-13',
    city_id: 'ct-albany',
    name: 'Adirondack Kiln-Dried Hardwood Yard',
    address: '540 Central Ave, Albany, NY 12206',
    phone: '(518) 555-0412',
    latitude: 42.6710,
    longitude: -73.7820,
    wood_type_oak: true,
    wood_type_pine: false,
    is_seasoned: true,
    sell_bundles: true,
    sell_cords: true,
    offers_delivery: true,
    offers_pickup: true,
    is_open_weekends: true,
    price_indicator: '$$$',
    raw_source_reviews: 4.9,
    review_count: 82,
  }
];

/**
 * Dynamic fallback supplier generator for ANY city across all 51 states
 */
export function generateSuppliersForCity(city: City, state: State): Supplier[] {
  const existing = MOCK_SUPPLIERS.filter((s) => s.city_id === city.id);
  if (existing.length > 0) return existing;

  // Generate 3 realistic local suppliers for this city
  const baseLat = city.latitude || 39.8283;
  const baseLng = city.longitude || -98.5795;

  return [
    {
      id: `gen-${city.slug}-1`,
      city_id: city.id,
      name: `${city.name} Premium Dry Firewood & Timber`,
      address: `1200 Main St, ${city.name}, ${state.code}`,
      phone: `(800) 555-01${Math.floor(10 + Math.random() * 89)}`,
      latitude: baseLat + 0.012,
      longitude: baseLng - 0.015,
      wood_type_oak: true,
      wood_type_pine: true,
      is_seasoned: true,
      sell_bundles: true,
      sell_cords: true,
      offers_delivery: true,
      offers_pickup: true,
      is_open_weekends: true,
      price_indicator: '$$',
      raw_source_reviews: 4.8,
      review_count: 42,
    },
    {
      id: `gen-${city.slug}-2`,
      city_id: city.id,
      name: `${state.name} Valley Seasoned Hardwood Supply`,
      address: `450 Industrial Pkwy, ${city.name}, ${state.code}`,
      phone: `(800) 555-02${Math.floor(10 + Math.random() * 89)}`,
      latitude: baseLat - 0.018,
      longitude: baseLng + 0.021,
      wood_type_oak: true,
      wood_type_pine: false,
      is_seasoned: true,
      sell_bundles: false,
      sell_cords: true,
      offers_delivery: true,
      offers_pickup: true,
      is_open_weekends: false,
      price_indicator: '$$$',
      raw_source_reviews: 4.9,
      review_count: 61,
    },
    {
      id: `gen-${city.slug}-3`,
      city_id: city.id,
      name: `${city.name} Campfire Wood Bundles & Cedar`,
      address: `890 Highway 10, ${city.name}, ${state.code}`,
      phone: `(800) 555-03${Math.floor(10 + Math.random() * 89)}`,
      latitude: baseLat + 0.025,
      longitude: baseLng + 0.009,
      wood_type_oak: false,
      wood_type_pine: true,
      is_seasoned: true,
      sell_bundles: true,
      sell_cords: false,
      offers_delivery: false,
      offers_pickup: true,
      is_open_weekends: true,
      price_indicator: '$',
      raw_source_reviews: 4.6,
      review_count: 27,
    },
  ];
}

/**
 * Dynamic fallback city generator for ANY state that doesn't have custom cities explicitly typed
 */
export function generateCitiesForState(state: State): City[] {
  const existing = MOCK_CITIES.filter((c) => c.state_id === state.id);
  if (existing.length > 0) return existing;

  const defaultCityName = `${state.name} Central`;
  const slug = `${state.slug}-central`;

  return [
    {
      id: `ct-${state.code.toLowerCase()}-main`,
      state_id: state.id,
      name: `${state.name} City`,
      slug: `${state.slug}-city`,
      latitude: 38.5000,
      longitude: -96.0000,
    },
    {
      id: `ct-${state.code.toLowerCase()}-metro`,
      state_id: state.id,
      name: defaultCityName,
      slug: slug,
      latitude: 38.6000,
      longitude: -96.1000,
    },
  ];
}
