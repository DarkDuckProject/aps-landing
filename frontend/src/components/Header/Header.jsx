import React, { useState, useEffect } from 'react';
import styles from './Header.module.css';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.logo} onClick={() => scrollTo('hero')}>
          <div className={styles.logoIcon}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
              <path d="M2 17l10 5 10-5" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
              <path d="M2 12l10 5 10-5" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className={styles.logoText}>
            <span className={styles.logoAps}>APS</span>
            <span className={styles.logoFull}> AI Parsing Service</span>
          </span>
        </div>

        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}>
          {[
            { label: 'Возможности', id: 'features' },
            { label: 'Как работает', id: 'how-it-works' },
            { label: 'Антиконтрафакт', id: 'counterfeit' },
            { label: 'Контакты', id: 'contact' },
          ].map(item => (
            <button key={item.id} className={styles.navLink} onClick={() => scrollTo(item.id)}>
              {item.label}
            </button>
          ))}
        </nav>

        <button className="btn-primary" onClick={() => scrollTo('contact')}>
          Оставить заявку
        </button>

        <button
          className={styles.burger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Меню"
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
};

export default Header;