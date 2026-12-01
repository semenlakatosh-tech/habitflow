import styles from './Calendar.module.css';

const weekDays = ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'НД'];

function Calendar({ title, emptyDays, days }) {
  return (
    <div className={styles.calendar}>
      <h2 className={styles.title}>{title}</h2>

      <div className={styles.grid}>
        {weekDays.map((day) => (
          <span key={day} className={styles.weekDay}>
            {day}
          </span>
        ))}

        {Array.from({ length: emptyDays }, (_, i) => (
          <span key={`empty-${i}`} className={styles.empty} />
        ))}

        {days.map((isDone, i) => (
          <div key={i} className={isDone ? styles.done : styles.day}>
            <span>{i + 1}</span>
            <span className={styles.mark}>{isDone ? '✓' : '—'}</span>
          </div>
        ))}
      </div>

      <div className={styles.legend}>
        <span>✓ Виконано</span>
        <span>— Пропущено</span>
      </div>
    </div>
  );
}

export default Calendar;
