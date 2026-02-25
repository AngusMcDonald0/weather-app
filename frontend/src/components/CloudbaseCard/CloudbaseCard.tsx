import type { WeatherAnalysisResponse } from '../../types/weather';
import styles from './CloudbaseCard.module.css';

interface Props {
  cloudbase: WeatherAnalysisResponse['cloudbase'];
}

function cloudbaseColor(ft: number | null): string {
  if (ft === null) return styles.neutral;
  if (ft >= 4000) return styles.good;
  if (ft >= 1500) return styles.caution;
  return styles.poor;
}

export function CloudbaseCard({ cloudbase }: Props) {
  const { valueFt, surfaceTempC, dewpointC } = cloudbase;

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>Cloudbase</h3>
      <div className={`${styles.value} ${cloudbaseColor(valueFt)}`}>
        {valueFt !== null ? `${valueFt.toLocaleString()} ft` : '—'}
      </div>
      <div className={styles.meta}>
        {surfaceTempC !== null && <span>T {surfaceTempC}°C</span>}
        {dewpointC !== null && <span>Td {dewpointC}°C</span>}
      </div>
      <p className={styles.method}>LCL approximation</p>
    </div>
  );
}
