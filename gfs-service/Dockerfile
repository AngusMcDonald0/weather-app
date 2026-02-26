FROM python:3.12-slim

WORKDIR /app

# eccodes required by cfgrib/Herbie for GRIB file parsing
RUN apt-get update && apt-get install -y --no-install-recommends \
    libeccodes-dev \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY app/ ./app/

ENV PYTHONUNBUFFERED=1
ENV HERBIE_CACHE_DIR=/tmp/herbie_cache

# Cloud Run injects PORT; fall back to 8000
CMD ["sh", "-c", "uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}"]
