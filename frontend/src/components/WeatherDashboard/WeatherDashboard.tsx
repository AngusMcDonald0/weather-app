import { useWeather } from '../../hooks/useWeather';
import { CloudbaseCard } from '../CloudbaseCard/CloudbaseCard';
import { WindCard } from '../WindCard/WindCard';
import styles from './WeatherDashboard.module.css';

interface Props {
  lat: number;
  lon: number;
  locationName: string;
}

export function WeatherDashboard({ lat, lon, locationName }: Props) {
  const { data, isLoading, isError } = useWeather(lat, lon);

  if (isLoading) return <p className={styles.status}>Loading current conditions…</p>;
  if (isError || !data) return <p className={styles.error}>Failed to load weather data.</p>;

  const validAt = new Date(data.validAt).toLocaleTimeString('en-AU', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.locationName}>{locationName}</h2>
        <span className={styles.observedAt}>Valid {validAt}</span>
      </div>
      <div className={styles.cards}>
        <CloudbaseCard cloudbase={data.cloudbase} />
        <WindCard wind={data.wind} label="Surface Wind" />
      </div>
    </section>
  );
}
