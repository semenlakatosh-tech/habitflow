import { Link } from 'react-router';
import Header from '../../components/Header/Header.jsx';
import Footer from '../../components/Footer/Footer.jsx';
import styles from './HomePage.module.css';

const weekDays = ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'НД'];

const example = [
  { title: 'Випити 2 л води', days: [1, 1, 0, 1, 0, 1, 0] },
  { title: 'Читати 20 хв', days: [1, 0, 1, 0, 1, 0, 0] },
  { title: 'Зарядка', days: [0, 1, 0, 1, 0, 0, 0] },
];

const features = [
  { title: 'Щоденні відмітки', text: 'Познач звичку одним кліком' },
  { title: 'Серії днів', text: 'Бач, скільки днів поспіль ти тримаєшся' },
  { title: 'Статистика', text: 'Календар і відсоток виконання за тиждень' },
];

function HomePage() {
  return (
    <div>
      <Header isGuest />

      <main className={styles.main}>
        <section className={styles.hero}>
          <h1 className={styles.title}>Маленькі звички, великі зміни</h1>
          <p className={styles.subtitle}>
            Відмічай звички щодня і бач свій прогрес
          </p>
          <Link to="/register" className={styles.start}>
            Почати
          </Link>
        </section>

        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.habitColumn}>Звичка</th>
              {weekDays.map((day) => (
                <th key={day}>{day}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {example.map((habit) => (
              <tr key={habit.title}>
                <td className={styles.habitColumn}>{habit.title}</td>
                {habit.days.map((isDone, i) => (
                  <td key={i}>
                    <span className={isDone ? styles.checked : styles.check}>
                      {isDone ? '✓' : ''}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        <section className={styles.features}>
          {features.map((feature) => (
            <div key={feature.title} className={styles.feature}>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </div>
          ))}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default HomePage;
