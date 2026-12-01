import { useState } from 'react';
import Header from '../../components/Header/Header.jsx';
import Footer from '../../components/Footer/Footer.jsx';
import HabitCard from '../../components/HabitCard/HabitCard.jsx';
import { useHabits } from '../../hooks/useHabits.js';
import { getStreak, toDateKey } from '../../utils/dates.js';
import styles from './HabitsPage.module.css';

function HabitsPage() {
  const { habits, isLoading, error, addHabit, toggleHabit, deleteHabit } =
    useHabits();
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [goal, setGoal] = useState('');

  const today = toDateKey(new Date());
  const todayText = new Date().toLocaleDateString('uk-UA', {
    day: 'numeric',
    month: 'long',
  });
  const doneCount = habits.filter((habit) =>
    habit.doneDates.includes(today),
  ).length;
  const percent = habits.length
    ? Math.round((doneCount / habits.length) * 100)
    : 0;

  async function handleAdd(event) {
    event.preventDefault();
    await addHabit(title, goal);
    setTitle('');
    setGoal('');
    setIsAdding(false);
  }

  return (
    <div>
      <Header />

      <main className={styles.main}>
        <div className={styles.top}>
          <h1 className={styles.title}>Сьогодні, {todayText}</h1>
          <button className={styles.add} onClick={() => setIsAdding(true)}>
            + додати звичку
          </button>
        </div>

        {isAdding && (
          <form className={styles.form} onSubmit={handleAdd}>
            <input
              className={styles.input}
              placeholder="Назва звички"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
            />
            <input
              className={styles.input}
              placeholder="Мета (необов'язково)"
              value={goal}
              onChange={(event) => setGoal(event.target.value)}
            />
            <button type="submit" className={styles.save}>
              Додати
            </button>
            <button type="button" onClick={() => setIsAdding(false)}>
              Скасувати
            </button>
          </form>
        )}

        <div className={styles.progressRow}>
          <span>Прогрес за сьогодні</span>
          <span className={styles.progressValue}>
            {doneCount} з {habits.length} виконано ({percent}%)
          </span>
        </div>
        <div className={styles.bar}>
          <div className={styles.fill} style={{ width: `${percent}%` }} />
        </div>

        {isLoading && <p className={styles.message}>Завантаження...</p>}
        {error && <p className={styles.message}>{error}</p>}
        {!isLoading && !error && habits.length === 0 && (
          <p className={styles.message}>Звичок ще немає. Додай першу.</p>
        )}

        <div className={styles.list}>
          {habits.map((habit) => (
            <HabitCard
              key={habit.id}
              title={habit.title}
              goal={habit.goal}
              streak={getStreak(habit.doneDates)}
              done={habit.doneDates.includes(today)}
              onToggle={() => toggleHabit(habit)}
              onDelete={() => deleteHabit(habit.id)}
            />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default HabitsPage;
