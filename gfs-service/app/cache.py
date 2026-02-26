import os
import time
from typing import Any


class TTLCache:
    """
    Simple in-memory cache with per-entry TTL.
    Not thread-safe; acceptable for a single-worker FastAPI/uvicorn process.
    """

    def __init__(self, ttl_seconds: int = 1800) -> None:
        self._ttl = ttl_seconds
        self._store: dict[str, tuple[float, Any]] = {}

    def get(self, key: str) -> Any | None:
        entry = self._store.get(key)
        if entry is None:
            return None
        timestamp, value = entry
        if time.monotonic() - timestamp > self._ttl:
            del self._store[key]
            return None
        return value

    def set(self, key: str, value: Any) -> None:
        self._store[key] = (time.monotonic(), value)


# Module-level singleton — one cache for the service lifetime.
cache = TTLCache(ttl_seconds=int(os.getenv("CACHE_TTL_SECONDS", "1800")))
