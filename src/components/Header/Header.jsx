import { Link, NavLink } from 'react-router';
import styles from './Header.module.css';

const links = [
  { path: '/habits', title: 'звички' },
  { path: '/stats', title: 'статистика' },
  { path: '/profile', title: 'профіль' },
];

function Header({ isGuest }) {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        habitflow
      </Link>

      {isGuest ? (
        <div className={styles.buttons}>
          <Link to="/login" className={styles.login}>
            Увійти
          </Link>
          <Link to="/login" className={styles.register}>
            Реєстрація
          </Link>
        </div>
      ) : (
        <>
          <nav className={styles.nav}>
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  isActive ? styles.active : styles.link
                }
              >
                {link.title}
              </NavLink>
            ))}
          </nav>
          <span className={styles.avatar}>СЛ</span>
        </>
      )}
    </header>
  );
}

export default Header;
