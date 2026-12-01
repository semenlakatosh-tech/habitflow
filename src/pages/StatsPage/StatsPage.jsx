import { useState } from 'react';
import Header from '../../components/Header/Header.jsx';
import Footer from '../../components/Footer/Footer.jsx';
import StatCard from '../../components/StatCard/StatCard.jsx';
import Calendar from '../../components/Calendar/Calendar.jsx';
import { useHabits } from '../../hooks/useHabits.js';
import { addDays, getLongestStreak, toDateKey } from '../../utils/dates.js';
import styles from './StatsPage.module.css';

const monthNames = [
  'січень',
  'лютий',
  'березень',
  'квітень',
  'травень',
  'червень',
  'липень',
  'серпень',
  'вересень',
  'жовтень',
  'листопад',
  'грудень',
];

function isDoneOnDay(habits, dateKey) {
  return (
    habits.length > 0 &&
    habits.every((habit) => habit.doneDates.includes(dateKey))
  );
}

function StatsPage() {
  const { habits } = useHabits();
  const [selectedId, setSelectedId] = useState('all');
  const [monthOffset, setMonthOffset] = useState(0);

  const selected =
    selectedId === 'all'
      ? habits
      : habits.filter((habit) => String(habit.id) === selectedId);

  const today = new Date();
  let doneInWeek = 0;
  for (let i = 0; i < 7; i++) {
    const dateKey = toDateKey(addDays(today, -i));
    doneInWeek += selected.filter((habit) =>
      habit.doneDates.includes(dateKey),
    ).length;
  }
  const weekPercent = selected.length
    ? Math.round((doneInWeek / (selected.length * 7)) * 100)
    : 0;

  const longestStreak = Math.max(
    0,
    ...selected.map((habit) => getLongestStreak(habit.doneDates)),
  );

  const month = new Date(
    today.getFullYear(),
    today.getMonth() + monthOffset,
    1,
  );
  const daysInMonth = new Date(
    month.getFullYear(),
    month.getMonth() + 1,
    0,
  ).getDate();
  const emptyDays = (month.getDay() + 6) % 7;
  const days = Array.from({ length: daysInMonth }, (_, i) => {
    const date = new Date(month.getFullYear(), month.getMonth(), i + 1);
    if (date > today) {
      return null;
    }
    return isDoneOnDay(selected, toDateKey(date));
  });

  return (
    <div>
      <Header />

      <main className={styles.main}>
        <div className={styles.top}>
          <h1 className={styles.title}>Статистика</h1>
          <label className={styles.select}>
            <span>Виберіть звичку:</span>
            <select
              value={selectedId}
              onChange={(event) => setSelectedId(event.target.value)}
            >
              <option value="all">Усі звички</option>
              {habits.map((habit) => (
                <option key={habit.id} value={habit.id}>
                  {habit.title}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className={styles.cards}>
          <StatCard
            label="За тиждень"
            value={`${weekPercent}%`}
            progress={weekPercent}
          />
          <StatCard label="Найдовша серія" value={longestStreak} unit="днів" />
        </div>

        <Calendar
          title={`${monthNames[month.getMonth()]} ${month.getFullYear()}`}
          emptyDays={emptyDays}
          days={days}
          onPrev={() => setMonthOffset(monthOffset - 1)}
          onNext={() => setMonthOffset(monthOffset + 1)}
        />
      </main>

      <Footer />
    </div>
  );
}

export default StatsPage;
