import React from 'react';
import styles from './Hero.module.css';

const Hero = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className={styles.hero} id="hero">
      {/* Glow blobs */}
      <div className={`glow-blob ${styles.blob1}`} />
      <div className={`glow-blob ${styles.blob2}`} />
      <div className={`glow-blob ${styles.blob3}`} />

      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <div className="section-tag">
            <span>⚡</span> AI-powered парсинг данных
          </div>

          <h1 className={styles.title}>
            Получайте рыночные<br />
            данные быстрее<br />
            <span>конкурентов</span>
          </h1>

          <p className={styles.subtitle}>
            APS собирает и анализирует данные с любых площадок в реальном времени.
            ИИ выявляет контрафакт, отслеживает цены и находит точки роста
            для вашего бизнеса — автоматически.
          </p>

          <div className={styles.actions}>
            <button className="btn-primary" onClick={() => scrollTo('contact')}>
              Получить демо
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
            <button className="btn-outline" onClick={() => scrollTo('how-it-works')}>
              Как это работает
            </button>
          </div>

          <div className={styles.badges}>
            {[
              { icon: '🛒', text: 'Маркетплейсы' },
              { icon: '🔍', text: 'Поиск контрафакта' },
              { icon: '📊', text: 'CRM + Отчёты' },
              { icon: '🤖', text: 'ИИ-анализ' },
            ].map((b, i) => (
              <div key={i} className={styles.badge}>
                <span>{b.icon}</span>
                <span>{b.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.mockup}>
            <div className={styles.mockupHeader}>
              <div className={styles.mockupDots}>
                <span /><span /><span />
              </div>
              <span className={styles.mockupTitle}>APS Dashboard — Парсинг в реальном времени</span>
            </div>
            <div className={styles.mockupBody}>
              <div className={styles.mockupRow}>
                <div className={styles.mockupLabel}>Wildberries</div>
                <div className={styles.mockupBar}>
                  <div className={styles.mockupFill} style={{ width: '87%', background: 'var(--primary)' }} />
                </div>
                <div className={styles.mockupValue}>87%</div>
              </div>
              <div className={styles.mockupRow}>
                <div className={styles.mockupLabel}>Ozon</div>
                <div className={styles.mockupBar}>
                  <div className={styles.mockupFill} style={{ width: '74%', background: 'var(--secondary)' }} />
                </div>
                <div className={styles.mockupValue}>74%</div>
              </div>
              <div className={styles.mockupRow}>
                <div className={styles.mockupLabel}>AliExpress</div>
                <div className={styles.mockupBar}>
                  <div className={styles.mockupFill} style={{ width: '62%', background: '#ff6584' }} />
                </div>
                <div className={styles.mockupValue}>62%</div>
              </div>

              <div className={styles.alertBox}>
                <div className={styles.alertDot} />
                <div>
                  <div className={styles.alertTitle}>⚠️ Обнаружен контрафакт</div>
                  <div className={styles.alertText}>Nike Air Max — 3 продавца, подозрительная цена −60%</div>
                </div>
              </div>

              <div className={styles.statsRow}>
                <div className={styles.statItem}>
                  <div className={styles.statNum}>2 847</div>
                  <div className={styles.statLabel}>Товаров спарсено</div>
                </div>
                <div className={styles.statItem}>
                  <div className={styles.statNum} style={{ color: '#ff6584' }}>12</div>
                  <div className={styles.statLabel}>Подозр. позиций</div>
                </div>
                <div className={styles.statItem}>
                  <div className={styles.statNum} style={{ color: 'var(--secondary)' }}>↑18%</div>
                  <div className={styles.statLabel}>Рост продаж</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;