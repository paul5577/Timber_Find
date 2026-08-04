export interface State {
  id: string;
  name: string;
  code: string;
  slug: string;
}

export interface City {
  id: string;
  state_id: string;
  name: string;
  slug: string;
  latitude: number;
  longitude: number;
}

export interface Supplier {
  id: string;
  city_id: string;
  name: string;
  address: string;
  phone: string;
  website?: string;
  latitude: number;
  longitude: number;
  wood_type_oak: boolean;
  wood_type_pine: boolean;
  is_seasoned: boolean;
  sell_bundles: boolean;
  sell_cords: boolean;
  offers_delivery: boolean;
  offers_pickup: boolean;
  is_open_weekends: boolean;
  price_indicator: '$' | '$$' | '$$$';
  raw_source_reviews?: number; // average rating 1.0 - 5.0
  review_count?: number;
  distance?: number; // calculated dynamically via geolocation in miles
}

export interface FilterState {
  offers_delivery: boolean;
  is_seasoned: boolean;
  sell_bundles: boolean;
  is_open_weekends: boolean;
}
