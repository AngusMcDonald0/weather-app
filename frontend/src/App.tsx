import { useState } from 'react';
import type { LocationResult } from './types/location';
import { LocationSearch } from './components/LocationSearch/LocationSearch';
import { WeatherDashboard } from './components/WeatherDashboard/WeatherDashboard';
import { ForecastSection } from './components/ForecastSection/ForecastSection';
import styles from './App.module.css';

const QUICK_LOCATIONS: LocationResult[] = [
  { name: 'Bright',           admin1: 'Victoria', country: 'Australia', lat: -36.727, lon: 146.957 },
  { name: 'Mount Broughton',  admin1: 'Victoria', country: 'Australia', lat: -36.362, lon: 146.683 },
  { name: 'Torquay',          admin1: 'Victoria', country: 'Australia', lat: -38.332, lon: 144.326 },
  { name: 'Corryong',         admin1: 'Victoria', country: 'Australia', lat: -36.205, lon: 147.902 },
  { name: 'Mount Cole',       admin1: 'Victoria', country: 'Australia', lat: -37.217, lon: 143.233 },
  { name: 'The Paps',         admin1: 'Victoria', country: 'Australia', lat: -37.0522, lon: 145.9853 },
];

export default function App() {
  const [selectedLocation, setSelectedLocation] = useState<LocationResult | null>(null);

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>Weather Analysis</h1>
        <p className={styles.subtitle}>Cloudbase &amp; wind — GFS model data</p>
      </header>

      <main className={styles.main}>
        <LocationSearch onSelect={setSelectedLocation} />

        <div className={styles.quickLinks}>
          {QUICK_LOCATIONS.map((loc) => {
            const isActive = selectedLocation?.lat === loc.lat && selectedLocation?.lon === loc.lon;
            return (
              <button
                key={loc.name}
                className={`${styles.quickLink} ${isActive ? styles.quickLinkActive : ''}`}
                onClick={() => setSelectedLocation(loc)}
              >
                {loc.name}
              </button>
            );
          })}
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
