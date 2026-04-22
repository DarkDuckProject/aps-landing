import React from 'react';
import { useInView } from 'react-intersection-observer';
import styles from './Features.module.css';

const features = [
  {
    icon: '🛒',
    title: 'Маркетплейсы под контролем',
    desc: 'Парсим Wildberries, Ozon, AliExpress, Avito, Яндекс.Маркет и десятки других площадок. Цены, остатки, рейтинги, отзывы — всё в одном месте.',
    color: '#6c63ff',
  },
  {
    icon: '🔍',
    title: 'Обнаружение контрафакта',
    desc: 'ИИ анализирует ценовые аномалии, несоответствие описаний и фотографий. Выявляем подозрительных продавцов до того, как вы сделаете закуп.',
    color: '#ff6584',
    accent: true,
  },
  {
    icon: '📈',
    title: 'Мониторинг цен и трендов',
    desc: 'Отслеживаем динамику цен в реальном времени. Узнайте, когда ваш конкурент снизил цену, и реагируйте первым. История изменений за любой период.',
    color: '#00d4aa',
  },
  {
    icon: '🤖',
    title: 'ИИ-аналитика без Excel',
    desc: 'Все данные превращаются в понятные отчёты, графики и инсайты. Никакого ручного анализа — система сама подсвечивает важное.',
    color: '#6c63ff',
  },
  {
    icon: '📦',
    title: 'Любые данные, любой формат',
    desc: 'Парсим товары, компании, вакансии, недвижимость, новости — буквально всё. Отдаём данные в CSV, JSON, Excel, API или прямо в вашу систему.',
    color: '#00d4aa',
  },
  {
    icon: '🛡️',
    title: 'Защита вашего бизнеса',
    desc: 'Мониторим нарушителей авторских прав, выявляем демпинг и несанкционированное использование ваших брендовых материалов.',
    color: '#ff6584',
  },
];

const Features = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className={styles.section} id="features" ref={ref}>
      <div className={`glow-blob ${styles.blob}`} />
      <div className="container">
        <div className={styles.header}>
          <div className="section-tag">✦ Возможности</div>
          <h2 className="section-title">
            Всё что нужно для<br /><span>умного мониторинга</span>
          </h2>
          <p className="section-subtitle">
            От сбора сырых данных до готовых выводов — APS автоматизирует всю цепочку анализа рынка
          </p>
        </div>

        <div className={`${styles.grid} ${inView ? styles.visible : ''}`}>
          {features.map((f, i) => (
            <div
              key={i}
              className={`${styles.card} ${f.accent ? styles.cardAccent : ''}`}
              style={{ '--card-color': f.color, animationDelay: `${i * 0.1}s` }}
            >
              <div className={styles.cardIcon} style={{ background: `${f.color}20`, borderColor: `${f.color}40` }}>
                <span>{f.icon}</span>
              </div>
              <h3 className={styles.cardTitle}>{f.title}</h3>
              <p className={styles.cardDesc}>{f.desc}</p>
              <div className={styles.cardGlow} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;