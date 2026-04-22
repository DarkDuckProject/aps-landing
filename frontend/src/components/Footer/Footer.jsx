import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <div className={styles.logoIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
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
            <p className={styles.brandDesc}>
              Интеллектуальный сбор и анализ рыночных данных. Помогаем бизнесу принимать решения на основе реальных данных, а не интуиции.
            </p>
          </div>

          <div className={styles.links}>
            <div className={styles.linksGroup}>
              <div className={styles.linksTitle}>Навигация</div>
              {[
                { label: 'Возможности', id: 'features' },
                { label: 'Как работает', id: 'how-it-works' },
                { label: 'Антиконтрафакт', id: 'counterfeit' },
                { label: 'Оставить заявку', id: 'contact' },
              ].map(item => (
                <button key={item.id} className={styles.link} onClick={() => scrollTo(item.id)}>
                  {item.label}
                </button>
              ))}
            </div>

            <div className={styles.linksGroup}>
              <div className={styles.linksTitle}>Что парсим</div>
              {[
                'Маркетплейсы',
                'Интернет-магазины',
                'Агрегаторы цен',
                'Социальные сети',
                'Новостные ресурсы',
                'B2B площадки',
              ].map(item => (
                <span key={item} className={styles.linkStatic}>{item}</span>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <div className={styles.bottomLeft}>
            © {new Date().getFullYear()} AI Parsing Service (APS). Все права защищены.
          </div>
          <div className={styles.bottomRight}>
            <span>Цена договорная — обсудим на созвоне</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;