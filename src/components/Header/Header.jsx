import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router';
import { useAuth } from '../../hooks/useAuth.js';
import { getInitials } from '../../utils/getInitials.js';
import styles from './Header.module.css';

const links = [
  { path: '/habits', title: 'звички' },
  { path: '/stats', title: 'статистика' },
];

function Header({ isGuest }) {
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    function handleClick(event) {
      if (!menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [isMenuOpen]);

  return (
    <header className={styles.header}>
      <Link to={isGuest ? '/' : '/habits'} className={styles.logo}>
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

          <div className={styles.account} ref={menuRef}>
            <button
              className={styles.avatar}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Меню користувача"
            >
              {getInitials(user.name)}
            </button>

            {isMenuOpen && (
              <div className={styles.menu}>
                <p className={styles.menuName}>{user.name}</p>
                <p className={styles.menuEmail}>{user.email}</p>
                <Link
                  to="/profile"
                  className={styles.menuItem}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Налаштування
                </Link>
                <button className={styles.menuItem} onClick={logout}>
                  Вийти
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </header>
  );
}

export default Header;
