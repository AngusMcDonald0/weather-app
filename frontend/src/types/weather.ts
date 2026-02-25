export interface WindReading {
  speedKmh: number | null;
  directionDeg: number | null;
  directionCompass: string | null;
  gustKmh: number | null;
}

export interface WeatherAnalysisResponse {
  geohash: string;
  observedAt: string;
  cloudbase: {
    valueFt: number | null;
    surfaceTempC: number | null;
    dewpointC: number | null;
  };
  wind: WindReading;
}
