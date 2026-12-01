import Header from '../../components/Header/Header.jsx';
import Footer from '../../components/Footer/Footer.jsx';
import { Link } from 'react-router';
import styles from './ProfilePage.module.css';

function ProfilePage() {
  return (
    <div>
      <Header />

      <main className={styles.main}>
        <aside className={styles.user}>
          <span className={styles.avatar}>СЛ</span>
          <h1 className={styles.name}>Семен Лакатош</h1>
          <p className={styles.email}>semen.lakatosh@example.com</p>
          <div className={styles.info}>
            <span>Активні звички</span>
            <span className={styles.count}>3</span>
          </div>
        </aside>

        <form className={styles.form}>
          <h2 className={styles.formTitle}>Редагування профілю</h2>
          <p className={styles.formSubtitle}>Особисті дані</p>

          <label className={styles.label} htmlFor="name">
            Ім&apos;я
          </label>
          <input
            id="name"
            className={styles.input}
            defaultValue="Семен Лакатош"
          />

          <label className={styles.label} htmlFor="profile-email">
            Email
          </label>
          <input
            id="profile-email"
            type="email"
            className={styles.input}
            defaultValue="semen.lakatosh@example.com"
          />

          <div className={styles.buttons}>
            <Link to="/" className={styles.logout}>
              Вийти
            </Link>
            <button type="button" className={styles.save}>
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
