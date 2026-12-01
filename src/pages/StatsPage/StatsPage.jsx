import Header from '../../components/Header/Header.jsx';
import Footer from '../../components/Footer/Footer.jsx';
import StatCard from '../../components/StatCard/StatCard.jsx';
import Calendar from '../../components/Calendar/Calendar.jsx';
import styles from './StatsPage.module.css';

const missedDays = [4, 11, 21];
const novemberDays = Array.from(
  { length: 30 },
  (_, i) => !missedDays.includes(i + 1),
);

function StatsPage() {
  return (
    <div>
      <Header active="stats" />

      <main className={styles.main}>
        <div className={styles.top}>
          <h1 className={styles.title}>Статистика</h1>
          <label className={styles.select}>
            <span>Виберіть звичку:</span>
            <select>
              <option>Усі звички</option>
              <option>Випити 2 л води</option>
              <option>Читати 20 хв</option>
              <option>Зарядка</option>
            </select>
          </label>
        </div>

        <div className={styles.cards}>
          <StatCard label="За тиждень" value="81%" progress={81} />
          <StatCard label="Найдовша серія" value="9" unit="днів" />
        </div>

        <Calendar title="листопад 2026" emptyDays={6} days={novemberDays} />
      </main>

      <Footer />
    </div>
  );
}

export default StatsPage;
