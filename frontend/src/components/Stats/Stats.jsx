import React from 'react';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import styles from './Stats.module.css';

const statsData = [
  { value: 50, suffix: '+', label: 'Источников данных', icon: '🌐' },
  { value: 1000000, suffix: '+', label: 'Записей в сутки', icon: '📊' },
  { value: 99, suffix: '%', label: 'Точность ИИ-анализа', icon: '🎯' },
  { value: 3, suffix: 'х', label: 'Быстрее конкурентов', icon: '⚡' },
];

const Stats = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section className={styles.stats} ref={ref}>
      <div className="container">
        <div className={styles.grid}>
          {statsData.map((s, i) => (
            <div key={i} className={styles.item}>
              <div className={styles.icon}>{s.icon}</div>
              <div className={styles.number}>
                {inView ? (
                  <CountUp
                    end={s.value}
                    duration={2.5}
                    separator=" "
                    suffix={s.suffix}
                  />
                ) : `0${s.suffix}`}
              </div>
              <div className={styles.label}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;