import type { WindReading } from '../../types/weather';
import { WindDirectionArrow } from '../WindDirectionArrow/WindDirectionArrow';
import styles from './WindCard.module.css';

interface Props {
  wind: WindReading;
  label?: string;
}

export function WindCard({ wind, label = 'Surface Wind' }: Props) {
  const hasData = wind.speedKmh !== null;

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>{label}</h3>
      {hasData ? (
        <div className={styles.content}>
          <div className={styles.arrow}>
            <WindDirectionArrow directionDeg={wind.directionDeg ?? 0} size={48} />
          </div>
          <div className={styles.stats}>
            <div className={styles.speed}>{wind.speedKmh} km/h</div>
            <div className={styles.direction}>{wind.directionCompass ?? '—'}</div>
            {wind.gustKmh !== null && (
              <div className={styles.gust}>Gust {wind.gustKmh} km/h</div>
            )}
          </div>
        </div>
      ) : (
        <p className={styles.noData}>No wind data</p>
      )}
    </div>
  );
}
