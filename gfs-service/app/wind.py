import math

_COMPASS = [
    "N", "NNE", "NE", "ENE",
    "E", "ESE", "SE", "SSE",
    "S", "SSW", "SW", "WSW",
    "W", "WNW", "NW", "NNW",
]


def uv_to_speed_dir(u: float, v: float) -> tuple[float, float]:
    """
    Convert U (eastward) and V (northward) wind components to speed (m/s)
    and meteorological direction (degrees FROM which the wind blows, 0 = N).
    """
    speed = math.sqrt(u**2 + v**2)
    direction = (270.0 - math.degrees(math.atan2(v, u))) % 360.0
    return speed, direction


def deg_to_compass(deg: float) -> str:
    """Map a 0–360 degree bearing to the nearest 16-point compass label."""
    return _COMPASS[round(deg / 22.5) % 16]


def lcl_height(temp_c: float, dewpoint_c: float) -> int:
    """
    Lifted Condensation Level height in metres AGL.
    Bolton (1980) linear approximation: LCL ≈ (T - Td) × 122
    Result is clamped to 0 (cannot be below ground).
    """
    return max(0, round((temp_c - dewpoint_c) * 122))
