import { useState } from 'react';
import { useForecast } from '../../hooks/useForecast';
import type { ForecastSlot } from '../../types/forecast';
import { WindDirectionArrow } from '../WindDirectionArrow/WindDirectionArrow';
import { formatDate, formatTime } from '../../utils/wind';
import styles from './ForecastSection.module.css';

interface Props {
  geohash: string;
}

function cloudbaseColor(ft: number | null): string {
  if (ft === null) return '#94a3b8';
  if (ft >= 4000) return '#4ade80';
  if (ft >= 1500) return '#fb923c';
  return '#f87171';
}

function SlotRow({ slot }: { slot: ForecastSlot }) {
  return (
    <tr className={styles.row}>
      <td className={styles.time}>{formatTime(slot.time)}</td>
      <td className={styles.temp}>
        {slot.tempC !== null ? `${slot.tempC}°C` : '—'}
      </td>
      <td className={styles.cloudbase} style={{ color: cloudbaseColor(slot.cloudbaseFt) }}>
        {slot.cloudbaseFt !== null ? `${slot.cloudbaseFt.toLocaleString()} ft` : '—'}
      </td>
      <td className={styles.wind}>
        {slot.wind.speedKmh !== null ? (
          <span className={styles.windInner}>
            {slot.wind.directionDeg !== null && (
              <WindDirectionArrow directionDeg={slot.wind.directionDeg} size={18} />
            )}
            <span>{slot.wind.speedKmh} km/h</span>
            {slot.wind.directionCompass && (
              <span className={styles.compass}>{slot.wind.directionCompass}</span>
            )}
            {slot.wind.gustKmh !== null && (
              <span className={styles.gust}>G{slot.wind.gustKmh}</span>
            )}
          </span>
        ) : (
          '—'
        )}
      </td>
    </tr>
  );
}

export function ForecastSection({ geohash }: Props) {
  const { data, isLoading, isError } = useForecast(geohash);
  const [selectedDay, setSelectedDay] = useState(0);

  if (isLoading) return <p className={styles.status}>Loading forecast…</p>;
  if (isError || !data) return <p className={styles.error}>Failed to load forecast.</p>;
  if (data.days.length === 0) return null;

  const day = data.days[selectedDay] ?? data.days[0];

  return (
    <section className={styles.section}>
      <h3 className={styles.heading}>7-Day Forecast</h3>

      <div className={styles.dayTabs}>
        {data.days.map((d, i) => (
          <button
            key={d.date}
            className={`${styles.dayTab} ${i === selectedDay ? styles.active : ''}`}
            onClick={() => setSelectedDay(i)}
          >
            {formatDate(d.date)}
          </button>
        ))}
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Time</th>
              <th>Temp</th>
              <th>Cloudbase</th>
              <th>Wind</th>
            </tr>
          </thead>
          <tbody>
            {day.slots.map((slot) => (
              <SlotRow key={slot.time} slot={slot} />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
