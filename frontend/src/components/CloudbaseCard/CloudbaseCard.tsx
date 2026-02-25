import type { WeatherAnalysisResponse } from '../../types/weather';
import styles from './CloudbaseCard.module.css';

interface Props {
  cloudbase: WeatherAnalysisResponse['cloudbase'];
}

function cloudbaseColor(m: number | null): string {
  if (m === null) return styles.neutral;
  if (m >= 1200) return styles.good;
  if (m >= 500) return styles.caution;
  return styles.poor;
}

export function CloudbaseCard({ cloudbase }: Props) {
  const { valueM, surfaceTempC, dewpointC } = cloudbase;

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>Cloudbase</h3>
      <div className={`${styles.value} ${cloudbaseColor(valueM)}`}>
        {valueM !== null ? `${valueM.toLocaleString()} m` : '—'}
      </div>
      <div className={styles.meta}>
        {surfaceTempC !== null && <span>T {surfaceTempC}°C</span>}
        {dewpointC !== null && <span>Td {dewpointC}°C</span>}
      </div>
      <p className={styles.method}>LCL approximation</p>
    </div>
  );
}
