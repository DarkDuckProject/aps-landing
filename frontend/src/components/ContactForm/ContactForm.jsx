import React, { useState } from 'react';
import styles from './ContactForm.module.css';

const initialState = { name: '', phone: '', message: '' };

// Форматирование телефона
const formatPhone = (value) => {
  // Оставляем только цифры
  const digits = value.replace(/\D/g, '');

  // Убираем leading 7 или 8
  const cleaned = digits.startsWith('7') || digits.startsWith('8')
    ? digits.slice(1)
    : digits;

  const limited = cleaned.slice(0, 10);

  let result = '+7';
  if (limited.length > 0) result += ' (' + limited.slice(0, 3);
  if (limited.length >= 3) result += ') ' + limited.slice(3, 6);
  if (limited.length >= 6) result += '-' + limited.slice(6, 8);
  if (limited.length >= 8) result += '-' + limited.slice(8, 10);

  return result;
};

const ContactForm = () => {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverMessage, setServerMessage] = useState('');

  const validate = () => {
    const errs = {};

    if (!form.name.trim() || form.name.trim().length < 2) {
      errs.name = 'Введите имя (минимум 2 символа)';
    }

    // Проверяем что в телефоне ровно 10 цифр (после +7)
    const phoneDigits = form.phone.replace(/\D/g, '');
    if (phoneDigits.length < 11) {
      errs.phone = 'Введите полный номер телефона';
    }

    if (form.message.length > 500) {
      errs.message = 'Сообщение не более 500 символов';
    }

    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'name') {
      // Ограничение 100 символов
      if (value.length > 100) return;
      setForm(prev => ({ ...prev, name: value }));
    } else if (name === 'phone') {
      // Если поле пустое или пользователь стирает — сбрасываем
      if (value === '' || value === '+') {
        setForm(prev => ({ ...prev, phone: '' }));
      } else {
        setForm(prev => ({ ...prev, phone: formatPhone(value) }));
      }
    } else if (name === 'message') {
      // Ограничение 500 символов
      if (value.length > 500) return;
      setForm(prev => ({ ...prev, message: value }));
    }

    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  // При фокусе на телефон — ставим +7 если поле пустое
  const handlePhoneFocus = () => {
    if (!form.phone) {
      setForm(prev => ({ ...prev, phone: '+7 (' }));
    }
  };

  // При потере фокуса — если только +7 ( — очищаем
  const handlePhoneBlur = () => {
    if (form.phone === '+7 (' || form.phone === '+7') {
      setForm(prev => ({ ...prev, phone: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setStatus('loading');
    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        setStatus('success');
        setServerMessage(data.message);
        setForm(initialState);
      } else {
        setStatus('error');
        if (data.errors) {
          const apiErrors = {};
          data.errors.forEach(e => { apiErrors[e.field] = e.message; });
          setErrors(apiErrors);
          setStatus('idle');
        } else {
          setServerMessage(data.message || 'Произошла ошибка. Попробуйте снова.');
        }
      }
    } catch {
      setStatus('error');
      setServerMessage('Не удалось отправить заявку. Проверьте соединение и попробуйте снова.');
    }
  };

  // Цвет счётчика символов сообщения
  const msgCount = form.message.length;
  const msgCountColor = msgCount > 450 ? '#ff6584' : msgCount > 350 ? '#f4a261' : 'var(--text-muted)';

  // Счётчик имени
  const nameCount = form.name.length;
  const nameCountColor = nameCount > 80 ? '#ff6584' : nameCount > 60 ? '#f4a261' : 'var(--text-muted)';

  return (
    <section className={styles.section} id="contact">
      <div className={`glow-blob ${styles.blob1}`} />
      <div className={`glow-blob ${styles.blob2}`} />

      <div className="container">
        <div className={styles.inner}>
          {/* Левая часть */}
          <div className={styles.left}>
            <div className="section-tag">💬 Связаться с нами</div>
            <h2 className="section-title">
              Давайте обсудим<br /><span>вашу задачу</span>
            </h2>
            <p className="section-subtitle">
              Оставьте заявку — мы свяжемся в течение 2 часов, обсудим задачу и предложим
              оптимальное решение под ваш бюджет.
            </p>

            <div className={styles.perks}>
              {[
                { icon: '⚡', text: 'Ответим в течение 2 часов' },
                { icon: '🎯', text: 'Первая консультация бесплатно' },
                { icon: '📊', text: 'Тестовый парсинг в подарок' },
                { icon: '🔒', text: 'Конфиденциальность данных' },
              ].map((p, i) => (
                <div key={i} className={styles.perk}>
                  <span className={styles.perkIcon}>{p.icon}</span>
                  <span>{p.text}</span>
                </div>
              ))}
            </div>

            <div className={styles.priceNote}>
              <div className={styles.priceIcon}>💡</div>
              <div>
                <div className={styles.priceTitle}>Стоимость — индивидуально</div>
                <div className={styles.priceText}>
                  Цена зависит от объёма данных, частоты обновлений и набора фич.
                  Обсудим и подберём оптимальный вариант на созвоне.
                </div>
              </div>
            </div>
          </div>

          {/* Правая часть — форма */}
          <div className={styles.right}>
            <div className={styles.formCard}>
              {status === 'success' ? (
                <div className={styles.successState}>
                  <div className={styles.successIcon}>✅</div>
                  <h3>Заявка отправлена!</h3>
                  <p>{serverMessage}</p>
                  <button
                    className="btn-outline"
                    onClick={() => setStatus('idle')}
                    style={{ marginTop: 16 }}
                  >
                    Отправить ещё одну
                  </button>
                </div>
              ) : (
                <>
                  <div className={styles.formHeader}>
                    <h3 className={styles.formTitle}>Оставить заявку</h3>
                    <p className={styles.formSub}>
                      Заполните форму — мы свяжемся с вами и всё обсудим
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className={styles.form} noValidate>

                    {/* Имя */}
                    <div className={styles.fieldGroup}>
                      <label className={styles.label} htmlFor="name">
                        Ваше имя <span className={styles.required}>*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                        placeholder="Иван Иванов"
                        value={form.name}
                        onChange={handleChange}
                        disabled={status === 'loading'}
                        autoComplete="name"
                        maxLength={100}
                      />
                      <div className={styles.fieldBottom}>
                        {errors.name
                          ? <span className={styles.error}>{errors.name}</span>
                          : <span />
                        }
                        <span className={styles.charCount} style={{ color: nameCountColor }}>
                          {nameCount}/100
                        </span>
                      </div>
                    </div>

                    {/* Телефон */}
                    <div className={styles.fieldGroup}>
                      <label className={styles.label} htmlFor="phone">
                        Телефон <span className={styles.required}>*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        className={`${styles.input} ${errors.phone ? styles.inputError : ''}`}
                        placeholder="+7 (999) 123-45-67"
                        value={form.phone}
                        onChange={handleChange}
                        onFocus={handlePhoneFocus}
                        onBlur={handlePhoneBlur}
                        disabled={status === 'loading'}
                        autoComplete="tel"
                      />
                      {errors.phone && <span className={styles.error}>{errors.phone}</span>}
                    </div>

                    {/* Сообщение */}
                    <div className={styles.fieldGroup}>
                      <label className={styles.label} htmlFor="message">
                        Опишите задачу
                        <span className={styles.optional}> (необязательно)</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        className={`${styles.textarea} ${errors.message ? styles.inputError : ''}`}
                        placeholder="Например: нужно мониторить цены конкурентов на Wildberries..."
                        value={form.message}
                        onChange={handleChange}
                        disabled={status === 'loading'}
                        rows={4}
                        maxLength={500}
                      />
                      <div className={styles.fieldBottom}>
                        {errors.message
                          ? <span className={styles.error}>{errors.message}</span>
                          : <span />
                        }
                        <span className={styles.charCount} style={{ color: msgCountColor }}>
                          {msgCount}/500
                        </span>
                      </div>
                    </div>

                    {status === 'error' && serverMessage && (
                      <div className={styles.serverError}>{serverMessage}</div>
                    )}

                    <button
                      type="submit"
                      className={`btn-primary ${styles.submitBtn}`}
                      disabled={status === 'loading'}
                    >
                      {status === 'loading' ? (
                        <>
                          <span className={styles.spinner} />
                          Отправляем...
                        </>
                      ) : (
                        <>
                          Отправить заявку
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                          </svg>
                        </>
                      )}
                    </button>

                    <p className={styles.privacy}>
                      Нажимая кнопку, вы соглашаетесь на обработку персональных данных
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;