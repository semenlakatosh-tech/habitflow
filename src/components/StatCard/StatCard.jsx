import styles from './StatCard.module.css';

function StatCard({ label, value, unit, progress }) {
  return (
    <div className={styles.card}>
      <p className={styles.label}>{label}</p>
      <p className={styles.value}>
        {value}
        {unit && <span className={styles.unit}>{unit}</span>}
      </p>
      {progress !== undefined && (
        <div className={styles.bar}>
          <div className={styles.fill} style={{ width: `${progress}%` }} />
        </div>
      )}
    </div>
  );
}

export default StatCard;
