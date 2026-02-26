import asyncio
import os

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Query

from .gfs import fetch_forecast, fetch_point
from .models import ForecastResponse, VerticalProfile

load_dotenv()

app = FastAPI(title="GFS Service", version="1.0.0")


@app.get("/health")
async def health() -> dict:
    return {"status": "ok"}


@app.get("/point", response_model=VerticalProfile)
async def get_point(
    lat: float = Query(..., ge=-90.0, le=90.0),
    lon: float = Query(..., ge=-180.0, le=180.0),
    fxx: int = Query(0, ge=0, le=384),
) -> VerticalProfile:
    try:
        # Run synchronous requests call in a thread so the event loop stays free.
        return await asyncio.to_thread(fetch_point, lat, lon, fxx)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc


@app.get("/forecast", response_model=ForecastResponse)
async def get_forecast(
    lat: float = Query(..., ge=-90.0, le=90.0),
    lon: float = Query(..., ge=-180.0, le=180.0),
) -> ForecastResponse:
    try:
        return await asyncio.to_thread(fetch_forecast, lat, lon)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc
