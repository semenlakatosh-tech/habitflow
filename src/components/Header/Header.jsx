import styles from './Header.module.css';

const links = [
  { id: 'habits', title: 'звички' },
  { id: 'stats', title: 'статистика' },
  { id: 'profile', title: 'профіль' },
];

function Header({ isGuest, active }) {
  return (
    <header className={styles.header}>
      <span className={styles.logo}>habitflow</span>

      {isGuest ? (
        <div className={styles.buttons}>
          <button className={styles.login}>Увійти</button>
          <button className={styles.register}>Реєстрація</button>
        </div>
      ) : (
        <>
          <nav className={styles.nav}>
            {links.map((link) => (
              <a
                key={link.id}
                href="#"
                className={link.id === active ? styles.active : styles.link}
              >
                {link.title}
              </a>
            ))}
          </nav>
          <span className={styles.avatar}>СЛ</span>
        </>
      )}
    </header>
  );
}

export default Header;
