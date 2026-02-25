import { useState } from 'react';
import type { LocationResult } from './types/location';
import { LocationSearch } from './components/LocationSearch/LocationSearch';
import { WeatherDashboard } from './components/WeatherDashboard/WeatherDashboard';
import { ForecastSection } from './components/ForecastSection/ForecastSection';
import styles from './App.module.css';

export default function App() {
  const [selectedLocation, setSelectedLocation] = useState<LocationResult | null>(null);

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>Weather Analysis</h1>
        <p className={styles.subtitle}>Cloudbase &amp; wind for Australian locations</p>
      </header>

      <main className={styles.main}>
        <div className={styles.searchRow}>
          <LocationSearch onSelect={setSelectedLocation} />
        </div>

        {selectedLocation && (
          <>
            <WeatherDashboard
              geohash={selectedLocation.geohash}
              locationName={`${selectedLocation.name}, ${selectedLocation.state}`}
            />
            <ForecastSection geohash={selectedLocation.geohash} />
          </>
        )}
      </main>
    </div>
  );
}
