// ── GFS Python service response types (internal snake_case) ──────────────────

export interface GfsWindReading {
  speed_ms: number;
  speed_kmh: number;
  direction_deg: number;
  direction_compass: string;
  gust_kmh: number | null;
}

export interface GfsSurface {
  temp_c: number;
  dewpoint_c: number;
  cloudbase_m: number;
}

export interface GfsPressureLevel {
  pressure_hpa: number;
  height_m: number | null;
  temp_c: number;
  dewpoint_c: number;
  wind: GfsWindReading;
}

export interface GfsVerticalProfile {
  lat: number;
  lon: number;
  model_run: string;
  valid_time: string;
  forecast_hour: number;
  surface: GfsSurface;
  wind: GfsWindReading;
  levels: GfsPressureLevel[];
}

export interface GfsForecastSlot {
  valid_time: string;
  forecast_hour: number;
  temp_c: number;
  dewpoint_c: number;
  cloudbase_m: number;
  wind: GfsWindReading;
  wind_1000m: GfsWindReading;
  wind_1500m: GfsWindReading;
  wind_2000m: GfsWindReading;
}

export interface GfsForecastResponse {
  lat: number;
  lon: number;
  model_run: string;
  slots: GfsForecastSlot[];
}

// ── API output types (camelCase, sent to frontend) ────────────────────────────

export interface WindReading {
  speedKmh: number;
  directionDeg: number;
  directionCompass: string;
  gustKmh: number | null;
}

export interface WeatherAnalysisResponse {
  lat: number;
  lon: number;
  validAt: string;     // GFS model valid time (replaces BOM observedAt)
  modelRun: string;
  cloudbase: {
    valueM: number;
    surfaceTempC: number;
    dewpointC: number;
  };
  wind: WindReading;
}

export interface ForecastSlot {
  time: string;
  tempC: number;
  cloudbaseM: number;
  wind: WindReading;
  wind1000m: WindReading;
  wind1500m: WindReading;
  wind2000m: WindReading;
}

export interface DayForecast {
  date: string;   // YYYY-MM-DD UTC
  slots: ForecastSlot[];
}

export interface ForecastResponse {
  lat: number;
  lon: number;
  issuedAt: string;
  days: DayForecast[];
}
