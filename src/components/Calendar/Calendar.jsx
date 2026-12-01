import styles from './Calendar.module.css';

const weekDays = ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'НД'];

function Calendar({ title, emptyDays, days, onPrev, onNext }) {
  return (
    <div className={styles.calendar}>
      <div className={styles.top}>
        <h2 className={styles.title}>{title}</h2>
        <div className={styles.arrows}>
          <button onClick={onPrev} aria-label="Попередній місяць">
            ‹
          </button>
          <button onClick={onNext} aria-label="Наступний місяць">
            ›
          </button>
        </div>
      </div>

      <div className={styles.grid}>
        {weekDays.map((day) => (
          <span key={day} className={styles.weekDay}>
            {day}
          </span>
        ))}

        {Array.from({ length: emptyDays }, (_, i) => (
          <span key={`empty-${i}`} className={styles.empty} />
        ))}

        {days.map((status, i) => (
          <div key={i} className={status ? styles.done : styles.day}>
            <span>{i + 1}</span>
            {status !== null && (
              <span className={styles.mark}>{status ? '✓' : '—'}</span>
            )}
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
