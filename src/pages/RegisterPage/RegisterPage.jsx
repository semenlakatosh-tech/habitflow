import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../../hooks/useAuth.js';
import styles from '../LoginPage/LoginPage.module.css';

function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    try {
      await register(name, email, password);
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
        <h1 className={styles.title}>Реєстрація</h1>
        <p className={styles.subtitle}>Створи акаунт, щоб відмічати звички</p>

        <label className={styles.label} htmlFor="name">
          Ім&apos;я
        </label>
        <input
          id="name"
          className={styles.input}
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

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
          minLength={6}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        {error && <p className={styles.error}>{error}</p>}

        <button type="submit" className={styles.submit}>
          Зареєструватися →
        </button>

        <p className={styles.bottom}>
          Вже є акаунт? <Link to="/login">Увійти</Link>
        </p>
      </form>

      <p className={styles.copy}>© 2026 habitflow</p>
    </main>
  );
}

export default RegisterPage;
