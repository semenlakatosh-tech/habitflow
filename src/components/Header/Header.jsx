import { Link, NavLink } from 'react-router';
import { useAuth } from '../../hooks/useAuth.js';
import { getInitials } from '../../utils/getInitials.js';
import styles from './Header.module.css';

const links = [
  { path: '/habits', title: 'звички' },
  { path: '/stats', title: 'статистика' },
  { path: '/profile', title: 'профіль' },
];

function Header({ isGuest }) {
  const { user } = useAuth();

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
          <Link to="/register" className={styles.register}>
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
          <span className={styles.avatar}>{getInitials(user.name)}</span>
        </>
      )}
    </header>
  );
}

export default Header;
