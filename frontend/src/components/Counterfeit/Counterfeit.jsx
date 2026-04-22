import React from 'react';
import { useInView } from 'react-intersection-observer';
import styles from './Counterfeit.module.css';

const signals = [
  { icon: '💰', title: 'Аномальная цена', desc: 'Товар стоит на 30–70% дешевле рыночной цены — первый признак контрафакта или демпинга.' },
  { icon: '📸', title: 'Несоответствие фото', desc: 'ИИ сравнивает изображения с эталонными фото бренда и выявляет подделки по визуальным маркерам.' },
  { icon: '📝', title: 'Подозрительное описание', desc: 'Анализируем текст: ошибки, нехарактерные формулировки, скопированные описания с подменой деталей.' },
  { icon: '⭐', title: 'Накрутка рейтинга', desc: 'Выявляем искусственно завышенные оценки и фиктивные отзывы у продавцов подозрительных товаров.' },
  { icon: '🏪', title: 'История продавца', desc: 'Проверяем срок регистрации, историю изменений, регион и соответствие ассортимента заявленному бренду.' },
  { icon: '🔗', title: 'Перекрёстный анализ', desc: 'Один и тот же товар на разных площадках — сравниваем характеристики, цены и выявляем несоответствия.' },
];

const Counterfeit = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className={styles.section} id="counterfeit" ref={ref}>
      <div className={`glow-blob ${styles.blob1}`} />
      <div className={`glow-blob ${styles.blob2}`} />

      <div className="container">
        <div className={styles.inner}>
          {/* Левая часть — текст */}
          <div className={`${styles.left} ${inView ? styles.visible : ''}`}>
            <div className="section-tag" style={{ color: '#ff8fa3', background: 'rgba(255,101,132,0.15)', borderColor: 'rgba(255,101,132,0.3)' }}>
              🛡️ Антиконтрафакт
            </div>
            <h2 className="section-title">
              Знайте с кем<br />
              работаете до<br />
              <span style={{ background: 'linear-gradient(135deg, #ff6584, #ffbd2e)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                первой оплаты
              </span>
            </h2>
            <p className="section-subtitle">
              Наша уникальная разработка — система выявления контрафактных товаров на маркетплейсах.
              Используем методологию, проверенную в реальных судебных делах против нарушителей.
            </p>

            <div className={styles.highlight}>
              <div className={styles.highlightIcon}>⚡</div>
              <div>
                <div className={styles.highlightTitle}>Разработано на основе реальной практики</div>
                <div className={styles.highlightText}>
                  Методология основана на опыте компании, которая успешно направляла иски
                  против торговцев контрафактом и взыскивала компенсации через суд.
                </div>
              </div>
            </div>

            <div className={styles.resultRow}>
              {[
                { val: '8 из 10', label: 'контрафактных товаров выявляем на этапе проверки' },
                { val: '< 5 мин', label: 'время проверки одного продавца' },
              ].map((r, i) => (
                <div key={i} className={styles.resultItem}>
                  <div className={styles.resultVal}>{r.val}</div>
                  <div className={styles.resultLabel}>{r.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Правая часть — сигналы */}
          <div className={`${styles.right} ${inView ? styles.visible : ''}`}>
            <div className={styles.signalsTitle}>Сигналы которые мы анализируем</div>
            <div className={styles.signals}>
              {signals.map((s, i) => (
                <div key={i} className={styles.signal} style={{ animationDelay: `${i * 0.08}s` }}>
                  <div className={styles.signalIcon}>{s.icon}</div>
                  <div>
                    <div className={styles.signalTitle}>{s.title}</div>
                    <div className={styles.signalDesc}>{s.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Counterfeit;