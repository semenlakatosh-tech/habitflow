import { useState } from 'react';
import Header from '../../components/Header/Header.jsx';
import Footer from '../../components/Footer/Footer.jsx';
import { useAuth } from '../../hooks/useAuth.js';
import { useHabits } from '../../hooks/useHabits.js';
import { getInitials } from '../../utils/getInitials.js';
import styles from './ProfilePage.module.css';

function ProfilePage() {
  const { user, updateUser, logout } = useAuth();
  const { habits } = useHabits();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [message, setMessage] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      await updateUser(name, email);
      setMessage('Збережено');
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <div>
      <Header />

      <main className={styles.main}>
        <aside className={styles.user}>
          <span className={styles.avatar}>{getInitials(user.name)}</span>
          <h1 className={styles.name}>{user.name}</h1>
          <p className={styles.email}>{user.email}</p>
          <div className={styles.info}>
            <span>Активні звички</span>
            <span className={styles.count}>{habits.length}</span>
          </div>
        </aside>

        <form className={styles.form} onSubmit={handleSubmit}>
          <h2 className={styles.formTitle}>Редагування профілю</h2>
          <p className={styles.formSubtitle}>Особисті дані</p>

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

          <label className={styles.label} htmlFor="profile-email">
            Email
          </label>
          <input
            id="profile-email"
            type="email"
            className={styles.input}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          {message && <p className={styles.message}>{message}</p>}

          <div className={styles.buttons}>
            <button type="button" className={styles.logout} onClick={logout}>
              Вийти
            </button>
            <button type="submit" className={styles.save}>
              Зберегти
            </button>
          </div>
        </form>
      </main>

      <Footer />
    </div>
  );
}

export default ProfilePage;
