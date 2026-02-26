from pydantic import BaseModel, Field


class WindReading(BaseModel):
    speed_ms: float
    speed_kmh: float
    direction_deg: float    # meteorological convention: bearing FROM which wind blows (0 = N)
    direction_compass: str  # 16-point label, e.g. "SSE"
    gust_kmh: float | None = None


class SurfaceConditions(BaseModel):
    temp_c: float
    dewpoint_c: float
    cloudbase_m: int        # LCL height AGL in metres, minimum 0


class PressureLevel(BaseModel):
    pressure_hpa: int
    height_m: int | None    # geopotential height, metres
    temp_c: float
    dewpoint_c: float
    wind: WindReading


class VerticalProfile(BaseModel):
    lat: float
    lon: float
    model_run: str          # ISO 8601 UTC, e.g. "2026-02-26T06:00:00Z"
    valid_time: str         # ISO 8601 UTC
    forecast_hour: int      # fxx
    surface: SurfaceConditions
    wind: WindReading       # 10 m surface wind
    levels: list[PressureLevel]


class ForecastSlot(BaseModel):
    valid_time: str         # ISO 8601 UTC
    forecast_hour: int
    temp_c: float
    dewpoint_c: float
    cloudbase_m: int
    wind: WindReading       # 0m (surface, 10m AGL)
    wind_1000m: WindReading  # ~1000m ASL (900 hPa)
    wind_1500m: WindReading  # ~1500m ASL (850 hPa)
    wind_2000m: WindReading  # ~2000m ASL (800 hPa)


class ForecastResponse(BaseModel):
    lat: float
    lon: float
    model_run: str          # ISO 8601 UTC
    slots: list[ForecastSlot]
