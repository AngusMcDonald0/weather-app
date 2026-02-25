import { useWeather } from '../../hooks/useWeather';
import { CloudbaseCard } from '../CloudbaseCard/CloudbaseCard';
import { WindCard } from '../WindCard/WindCard';
import styles from './WeatherDashboard.module.css';

interface Props {
  geohash: string;
  locationName: string;
}

export function WeatherDashboard({ geohash, locationName }: Props) {
  const { data, isLoading, isError } = useWeather(geohash);

  if (isLoading) return <p className={styles.status}>Loading current conditions…</p>;
  if (isError || !data) return <p className={styles.error}>Failed to load weather data.</p>;

  const observedAt = new Date(data.observedAt).toLocaleTimeString('en-AU', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.locationName}>{locationName}</h2>
        <span className={styles.observedAt}>Observed {observedAt}</span>
      </div>
      <div className={styles.cards}>
        <CloudbaseCard cloudbase={data.cloudbase} />
        <WindCard wind={data.wind} label="Surface Wind" />
      </div>
    </section>
  );
}
