// BOM Observations response
export interface BomObservationData {
  temp: number | null;
  humidity: number | null;
  wind: {
    speed_kilometre: number | null;
    speed_knot: number | null;
    direction: string | null; // compass string e.g. "SSE"
  } | null;
  gust: {
    speed_kilometre: number | null;
    speed_knot: number | null;
  } | null;
}

export interface BomObservationsResponse {
  data: BomObservationData;
  metadata: {
    issue_time: string;
    observation_time: string;
  };
}

// BOM Hourly Forecast response
export interface BomForecastEntry {
  time: string;
  temp: number | null;
  dew_point: number | null;
  relative_humidity: number | null;
  wind: {
    speed_kilometre: number | null;
    speed_knot: number | null;
    direction: string | null; // compass string
    gust_speed_kilometre: number | null;
    gust_speed_knot: number | null;
  } | null;
}

export interface BomForecastResponse {
  data: BomForecastEntry[];
  metadata: {
    issue_time: string;
  };
}

// API output types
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

export interface ForecastSlot {
  time: string;
  tempC: number | null;
  cloudbaseFt: number | null;
  wind: WindReading;
}

export interface DayForecast {
  date: string; // YYYY-MM-DD in local time
  slots: ForecastSlot[];
}

export interface ForecastResponse {
  geohash: string;
  issuedAt: string;
  days: DayForecast[];
}
