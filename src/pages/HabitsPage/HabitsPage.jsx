import Header from '../../components/Header/Header.jsx';
import Footer from '../../components/Footer/Footer.jsx';
import HabitCard from '../../components/HabitCard/HabitCard.jsx';
import styles from './HabitsPage.module.css';

const habits = [
  {
    id: 1,
    title: 'Випити 2 л води',
    goal: 'мета: 2000 мл · протягом дня',
    streak: 12,
    done: true,
  },
  {
    id: 2,
    title: 'Читати 20 хв',
    goal: 'мета: профільна література · 19:00',
    streak: 5,
    done: true,
  },
  {
    id: 3,
    title: 'Зарядка',
    goal: 'мета: розминка спини та шиї · 15 хв',
    streak: 0,
    done: false,
  },
];

function HabitsPage() {
  return (
    <div>
      <Header active="habits" />

      <main className={styles.main}>
        <div className={styles.top}>
          <h1 className={styles.title}>Сьогодні, 1 грудня</h1>
          <button className={styles.add}>+ додати звичку</button>
        </div>

        <div className={styles.progressRow}>
          <span>Прогрес за сьогодні</span>
          <span className={styles.progressValue}>2 з 3 виконано (66%)</span>
        </div>
        <div className={styles.bar}>
          <div className={styles.fill} />
        </div>

        <div className={styles.list}>
          {habits.map((habit) => (
            <HabitCard
              key={habit.id}
              title={habit.title}
              goal={habit.goal}
              streak={habit.streak}
              done={habit.done}
            />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default HabitsPage;
