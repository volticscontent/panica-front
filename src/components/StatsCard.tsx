import styles from './StatsCard.module.css';

interface StatsCardProps {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
  suffix?: string;
  trend?: string;
  trendType?: 'positive' | 'negative' | 'neutral';
}

export default function StatsCard({ label, value, icon, suffix, trend, trendType = 'neutral' }: StatsCardProps) {
  return (
    <div className={`${styles.card} glass`}>
      <div className={styles.header}>
        <span className={styles.label}>{label}</span>
        {icon && <span className={styles.icon}>{icon}</span>}
      </div>
      <div className={styles.content}>
        <h2 className={styles.value}>{value}{suffix}</h2>
        {trend && (
          <span className={`${styles.trend} ${styles[trendType]}`}>
            {trend}
          </span>
        )}
      </div>
    </div>
  );
}
