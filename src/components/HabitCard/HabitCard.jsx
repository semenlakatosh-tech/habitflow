import styles from './HabitCard.module.css';

function HabitCard({ title, goal, streak, done }) {
  return (
    <div className={styles.card}>
      <span className={done ? styles.checked : styles.check}>
        {done && '✓'}
      </span>
      <div className={styles.text}>
        <p className={styles.title}>{title}</p>
        <p className={styles.goal}>{goal}</p>
      </div>
      <span className={styles.streak}>{streak} д</span>
    </div>
  );
}

export default HabitCard;
