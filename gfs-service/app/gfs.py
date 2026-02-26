"""
GFS data layer using the Open-Meteo API (model=gfs_seamless).

Open-Meteo serves GFS model output as a JSON API, giving sub-second responses
without local GRIB parsing.  This is the right MVP approach — the Python service
still owns all data fetching and meteorological calculations; NestJS never sees
raw model data.

Direct GRIB access via Herbie is preserved in requirements.txt for future use
(e.g. a /profile endpoint that returns a full atmospheric sounding).
"""

from __future__ import annotations

import requests

from .cache import cache
from .models import (
    ForecastResponse,
    ForecastSlot,
    SurfaceConditions,
    VerticalProfile,
    WindReading,
)
from .wind import deg_to_compass, lcl_height

_OPEN_METEO = "https://api.open-meteo.com/v1/forecast"

_CURRENT_VARS = (
    "temperature_2m,dew_point_2m,"
    "wind_speed_10m,wind_direction_10m,wind_gusts_10m"
)
_HOURLY_VARS = (
    "temperature_2m,dew_point_2m,"
    "wind_speed_10m,wind_direction_10m,wind_gusts_10m,"
    "wind_speed_900hPa,wind_direction_900hPa,"
    "wind_speed_850hPa,wind_direction_850hPa,"
    "wind_speed_800hPa,wind_direction_800hPa"
)


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def _make_wind(speed_kmh: float, dir_deg: float, gust_kmh: float | None) -> WindReading:
    return WindReading(
        speed_ms=round(speed_kmh / 3.6, 1),
        speed_kmh=round(speed_kmh, 1),
        direction_deg=round(dir_deg, 1),
        direction_compass=deg_to_compass(dir_deg),
        gust_kmh=round(gust_kmh, 1) if gust_kmh is not None else None,
    )


def _to_iso(t: str) -> str:
    """Convert Open-Meteo time string '2026-02-25T18:00' → '2026-02-25T18:00:00Z'."""
    return t + ":00Z" if len(t) == 16 else t + "Z"


def _fetch_open_meteo(lat: float, lon: float, include_hourly: bool) -> dict:
    params: dict = {
        "latitude": lat,
        "longitude": lon,
        "models": "gfs_seamless",
        "wind_speed_unit": "kmh",
        "timezone": "UTC",
        "current": _CURRENT_VARS,
    }
    if include_hourly:
        params["hourly"] = _HOURLY_VARS
        params["forecast_days"] = 7

    resp = requests.get(_OPEN_METEO, params=params, timeout=15)
    resp.raise_for_status()
    return resp.json()


# ---------------------------------------------------------------------------
# Public API
# ---------------------------------------------------------------------------

def fetch_point(lat: float, lon: float, fxx: int = 0) -> VerticalProfile:
    """Current surface conditions at a lat/lon point."""
    cache_key = f"point:{lat:.3f}:{lon:.3f}"

    cached = cache.get(cache_key)
    if cached is not None:
        return cached

    data = _fetch_open_meteo(lat, lon, include_hourly=False)
    cur = data["current"]

    temp_c   = float(cur["temperature_2m"])
    dpt_c    = float(cur["dew_point_2m"])
    spd_kmh  = float(cur["wind_speed_10m"])
    dir_deg  = float(cur["wind_direction_10m"])
    gust_kmh = cur.get("wind_gusts_10m")
    valid_t  = _to_iso(cur["time"])

    result = VerticalProfile(
        lat=lat,
        lon=lon,
        model_run=valid_t,
        valid_time=valid_t,
        forecast_hour=0,
        surface=SurfaceConditions(
            temp_c=temp_c,
            dewpoint_c=dpt_c,
            cloudbase_m=lcl_height(temp_c, dpt_c),
        ),
        wind=_make_wind(spd_kmh, dir_deg, gust_kmh),
        levels=[],  # full sounding reserved for future /profile endpoint
    )
    cache.set(cache_key, result)
    return result


def fetch_forecast(lat: float, lon: float) -> ForecastResponse:
    """7-day hourly surface forecast at a lat/lon point."""
    cache_key = f"forecast:{lat:.3f}:{lon:.3f}"

    cached = cache.get(cache_key)
    if cached is not None:
        return cached

    data = _fetch_open_meteo(lat, lon, include_hourly=True)
    cur     = data["current"]
    hourly  = data["hourly"]
    run_t   = _to_iso(cur["time"])

    times    = hourly["time"]
    temps    = hourly["temperature_2m"]
    dpts     = hourly["dew_point_2m"]
    speeds   = hourly["wind_speed_10m"]
    dirs     = hourly["wind_direction_10m"]
    gusts    = hourly.get("wind_gusts_10m", [None] * len(times))
    spd_900  = hourly["wind_speed_900hPa"]
    dir_900  = hourly["wind_direction_900hPa"]
    spd_850  = hourly["wind_speed_850hPa"]
    dir_850  = hourly["wind_direction_850hPa"]
    spd_800  = hourly["wind_speed_800hPa"]
    dir_800  = hourly["wind_direction_800hPa"]

    slots: list[ForecastSlot] = []
    for i, t in enumerate(times):
        t_c  = float(temps[i])
        td_c = float(dpts[i])
        slots.append(ForecastSlot(
            valid_time=_to_iso(t),
            forecast_hour=i,
            temp_c=t_c,
            dewpoint_c=td_c,
            cloudbase_m=lcl_height(t_c, td_c),
            wind=_make_wind(float(speeds[i]), float(dirs[i]), gusts[i]),
            wind_1000m=_make_wind(float(spd_900[i]), float(dir_900[i]), None),
            wind_1500m=_make_wind(float(spd_850[i]), float(dir_850[i]), None),
            wind_2000m=_make_wind(float(spd_800[i]), float(dir_800[i]), None),
        ))

    result = ForecastResponse(lat=lat, lon=lon, model_run=run_t, slots=slots)
    cache.set(cache_key, result)
    return result
