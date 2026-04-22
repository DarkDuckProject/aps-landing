import React from 'react';
import { useInView } from 'react-intersection-observer';
import styles from './HowItWorks.module.css';

const steps = [
  {
    num: '01',
    icon: '🎯',
    title: 'Вы описываете задачу',
    desc: 'Рассказываете нам: что нужно отслеживать, на каких площадках, с какой частотой. Мы уточняем детали на созвоне.',
    color: '#6c63ff',
  },
  {
    num: '02',
    icon: '⚙️',
    title: 'Мы настраиваем парсер',
    desc: 'Конфигурируем сборщики данных под ваши источники. Настраиваем фильтры, формат выгрузки и расписание обновлений.',
    color: '#00d4aa',
  },
  {
    num: '03',
    icon: '🤖',
    title: 'ИИ анализирует данные',
    desc: 'Нейросеть обрабатывает потоки данных: выявляет аномалии цен, контрафакт, тренды роста и падения спроса.',
    color: '#6c63ff',
  },
  {
    num: '04',
    icon: '📊',
    title: 'Получаете готовые отчёты',
    desc: 'Dashboard с графиками, CSV/Excel выгрузка, API или уведомления в Telegram — данные в том формате, который удобен вам.',
    color: '#ff6584',
  },
];

const HowItWorks = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className={styles.section} id="how-it-works" ref={ref}>
      <div className={`glow-blob ${styles.blob}`} />
      <div className="container">
        <div className={styles.header}>
          <div className="section-tag">🔄 Процесс</div>
          <h2 className="section-title">
            Как работает <span>APS</span>
          </h2>
          <p className="section-subtitle">
            От заявки до первых данных — быстро и без лишней бюрократии
          </p>
        </div>

        <div className={`${styles.steps} ${inView ? styles.visible : ''}`}>
          {steps.map((step, i) => (
            <div
              key={i}
              className={styles.step}
              style={{ animationDelay: `${i * 0.15}s`, '--step-color': step.color }}
            >
              <div className={styles.stepLeft}>
                <div className={styles.stepNum} style={{ color: step.color }}>
                  {step.num}
                </div>
                {i < steps.length - 1 && <div className={styles.stepLine} />}
              </div>
              <div className={styles.stepCard}>
                <div className={styles.stepIconWrap} style={{ background: `${step.color}20`, borderColor: `${step.color}40` }}>
                  <span className={styles.stepIcon}>{step.icon}</span>
                </div>
                <div className={styles.stepContent}>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA внутри секции */}
        <div className={styles.cta}>
          <div className={styles.ctaText}>
            <h3>Готовы начать за 24 часа?</h3>
            <p>Опишите вашу задачу — и мы настроим первый парсер бесплатно</p>
          </div>
          <button
            className="btn-primary"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Обсудить задачу
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;