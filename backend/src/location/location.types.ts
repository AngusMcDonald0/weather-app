// Open-Meteo geocoding API response shape
export interface GeocodingApiResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  country_code: string;
  admin1?: string;
  timezone?: string;
}

export interface GeocodingApiResponse {
  results?: GeocodingApiResult[];
  generationtime_ms?: number;
}

// App output type
export interface LocationResult {
  name: string;
  country: string;
  admin1?: string;   // state / province equivalent
  lat: number;
  lon: number;
}
