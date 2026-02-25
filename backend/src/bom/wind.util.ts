const COMPASS_TO_DEG: Record<string, number> = {
  N: 0,
  NNE: 22.5,
  NE: 45,
  ENE: 67.5,
  E: 90,
  ESE: 112.5,
  SE: 135,
  SSE: 157.5,
  S: 180,
  SSW: 202.5,
  SW: 225,
  WSW: 247.5,
  W: 270,
  WNW: 292.5,
  NW: 315,
  NNW: 337.5,
  CALM: 0,
};

export function compassToDeg(direction: string | null): number | null {
  if (!direction) return null;
  return COMPASS_TO_DEG[direction.toUpperCase()] ?? null;
}

/**
 * Estimate dewpoint from temperature and relative humidity.
 * Uses simplified Magnus formula approximation.
 */
export function estimateDewpoint(tempC: number, humidity: number): number {
  return Math.round((tempC - (100 - humidity) / 5) * 10) / 10;
}
