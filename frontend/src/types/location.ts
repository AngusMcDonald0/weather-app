export interface LocationResult {
  name: string;
  country: string;
  admin1?: string;   // state / province, if available
  lat: number;
  lon: number;
}
