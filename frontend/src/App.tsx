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
        <p className={styles.subtitle}>Cloudbase &amp; wind — GFS model data</p>
      </header>

      <main className={styles.main}>
        <div className={styles.searchRow}>
          <LocationSearch onSelect={setSelectedLocation} />
        </div>

        {selectedLocation && (
          <>
            <WeatherDashboard
              lat={selectedLocation.lat}
              lon={selectedLocation.lon}
              locationName={
                selectedLocation.admin1
                  ? `${selectedLocation.name}, ${selectedLocation.admin1}`
                  : `${selectedLocation.name}, ${selectedLocation.country}`
              }
            />
            <ForecastSection lat={selectedLocation.lat} lon={selectedLocation.lon} />
          </>
        )}
      </main>
    </div>
  );
}
