export interface BomLocationResult {
  geohash: string;
  id: string;
  name: string;
  postcode: string;
  state: string;
}

export interface LocationResult {
  geohash: string; // truncated to 6 chars for BOM API compatibility
  name: string;
  state: string;
  postcode: string;
}
