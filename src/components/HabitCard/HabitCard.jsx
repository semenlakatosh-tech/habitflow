import styles from './HabitCard.module.css';

function HabitCard({ title, goal, streak, done, onToggle, onDelete }) {
  return (
    <div className={styles.card}>
      <button
        className={done ? styles.checked : styles.check}
        onClick={onToggle}
        aria-label={done ? 'Зняти відмітку' : 'Відмітити'}
      >
        {done && '✓'}
      </button>
      <div className={styles.text}>
        <p className={styles.title}>{title}</p>
        {goal && <p className={styles.goal}>{goal}</p>}
      </div>
      <span className={styles.streak}>{streak} д</span>
      <button className={styles.delete} onClick={onDelete}>
        видалити
      </button>
    </div>
  );
}

export default HabitCard;
