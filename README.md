# Weather App

A paragliding weather forecast app providing wind, cloudbase, and flyability data for Australian locations.

Fetches GFS model data via [Herbie](https://herbie.readthedocs.io/) and displays multi-altitude wind forecasts, cloudbase height, and flyable day highlighting.

## Stack

| Service | Tech | Purpose |
|---------|------|---------|
| Frontend | React + Vite + TypeScript | UI served by nginx on Cloud Run |
| Backend | NestJS (Node 20) | REST API, location search, weather aggregation |
| GFS Service | FastAPI + Herbie | Fetches and parses GFS GRIB forecast data |

## Running locally

See `instructions.txt`.

## Deployment

Deployed to Google Cloud Run. See `instructions.txt` for deploy, start, and stop commands.
