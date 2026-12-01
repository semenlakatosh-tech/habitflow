import { Link } from 'react-router';
import styles from './LoginPage.module.css';

function LoginPage() {
  return (
    <main className={styles.page}>
      <Link to="/" className={styles.logo}>
        habitflow
      </Link>

      <form className={styles.card}>
        <h1 className={styles.title}>Вхід</h1>
        <p className={styles.subtitle}>Увійди, щоб бачити свої звички</p>

        <label className={styles.label} htmlFor="email">
          Електронна пошта
        </label>
        <input
          id="email"
          type="email"
          className={styles.input}
          placeholder="email@example.com"
        />

        <div className={styles.passwordRow}>
          <label className={styles.label} htmlFor="password">
            Пароль
          </label>
          <a href="#" className={styles.small}>
            Забули пароль?
          </a>
        </div>
        <input id="password" type="password" className={styles.input} />

        <Link to="/habits" className={styles.submit}>
          Увійти →
        </Link>

        <p className={styles.bottom}>
          Немає акаунту? <a href="#">Реєстрація</a>
        </p>
      </form>

      <p className={styles.copy}>© 2026 habitflow</p>
    </main>
  );
}

export default LoginPage;
