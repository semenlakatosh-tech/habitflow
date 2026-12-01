import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../../hooks/useAuth.js';
import styles from './LoginPage.module.css';

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    try {
      await login(email, password);
      navigate('/habits');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className={styles.page}>
      <Link to="/" className={styles.logo}>
        habitflow
      </Link>

      <form className={styles.card} onSubmit={handleSubmit}>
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
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label className={styles.label} htmlFor="password">
          Пароль
        </label>
        <input
          id="password"
          type="password"
          className={styles.input}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        {error && <p className={styles.error}>{error}</p>}

        <button type="submit" className={styles.submit}>
          Увійти →
        </button>

        <p className={styles.bottom}>
          Немає акаунту? <Link to="/register">Реєстрація</Link>
        </p>
      </form>

      <p className={styles.copy}>© 2026 habitflow</p>
    </main>
  );
}

export default LoginPage;
