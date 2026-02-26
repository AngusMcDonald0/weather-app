export interface WindReading {
  speedKmh: number;
  directionDeg: number;
  directionCompass: string;
  gustKmh: number | null;
}

export interface WeatherAnalysisResponse {
  lat: number;
  lon: number;
  validAt: string;    // GFS model valid time (replaces observedAt)
  modelRun: string;
  cloudbase: {
    valueM: number;
    surfaceTempC: number;
    dewpointC: number;
  };
  wind: WindReading;
}
