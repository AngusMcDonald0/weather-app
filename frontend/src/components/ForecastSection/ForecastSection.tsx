import { useState } from 'react';
import { useForecast } from '../../hooks/useForecast';
import type { ForecastSlot } from '../../types/forecast';
import { WindDirectionArrow } from '../WindDirectionArrow/WindDirectionArrow';
import { formatDate, formatTime } from '../../utils/wind';
import styles from './ForecastSection.module.css';

interface Props {
  lat: number;
  lon: number;
}

interface LocalDay {
  date: string;
  slots: ForecastSlot[];
}

function cloudbaseColor(m: number | null): string {
  if (m === null) return '#94a3b8';
  if (m >= 1200) return '#4ade80';
  if (m >= 500) return '#fb923c';
  return '#f87171';
}

function SlotRow({ slot }: { slot: ForecastSlot }) {
  return (
    <tr className={styles.row}>
      <td className={styles.time}>{formatTime(slot.time)}</td>
      <td className={styles.temp}>
        {slot.tempC !== null ? `${slot.tempC}°C` : '—'}
      </td>
      <td className={styles.cloudbase} style={{ color: cloudbaseColor(slot.cloudbaseM) }}>
        {slot.cloudbaseM !== null ? `${slot.cloudbaseM.toLocaleString()} m` : '—'}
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

function groupByLocalDay(days: { slots: ForecastSlot[] }[]): LocalDay[] {
  const map = new Map<string, ForecastSlot[]>();

  for (const day of days) {
    for (const slot of day.slots) {
      const d = new Date(slot.time);
      const hour = d.getHours();
      if (hour < 7 || hour > 22) continue;

      // YYYY-MM-DD in browser local timezone
      const localDate = d.toLocaleDateString('en-CA');
      if (!map.has(localDate)) map.set(localDate, []);
      map.get(localDate)!.push(slot);
    }
  }

  return Array.from(map.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, slots]) => ({ date, slots }));
}

export function ForecastSection({ lat, lon }: Props) {
  const { data, isLoading, isError } = useForecast(lat, lon);
  const [selectedDay, setSelectedDay] = useState(0);

  if (isLoading) return <p className={styles.status}>Loading forecast…</p>;
  if (isError || !data) return <p className={styles.error}>Failed to load forecast.</p>;

  const localDays = groupByLocalDay(data.days);
  if (localDays.length === 0) return null;

  const day = localDays[selectedDay] ?? localDays[0];

  return (
    <section className={styles.section}>
      <h3 className={styles.heading}>7-Day Forecast</h3>

      <div className={styles.dayTabs}>
        {localDays.map((d, i) => (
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
