import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Legend
} from 'recharts';
import { useInView } from 'react-intersection-observer';
import styles from './Dashboard.module.css';

const areaData = [
  { month: 'Янв', товары: 1200, контрафакт: 45 },
  { month: 'Фев', товары: 1900, контрафакт: 78 },
  { month: 'Мар', товары: 1500, контрафакт: 55 },
  { month: 'Апр', товары: 2800, контрафакт: 112 },
  { month: 'Май', товары: 3200, контрафакт: 98 },
  { month: 'Июн', товары: 2900, контрафакт: 134 },
  { month: 'Июл', товары: 4100, контрафакт: 160 },
];

const barData = [
  { name: 'WB', value: 3400 },
  { name: 'Ozon', value: 2800 },
  { name: 'Ali', value: 1900 },
  { name: 'Avito', value: 1400 },
  { name: 'YM', value: 980 },
];

const pieData = [
  { name: 'Оригинал', value: 78, color: '#00d4aa' },
  { name: 'Подозрительно', value: 14, color: '#ffbd2e' },
  { name: 'Контрафакт', value: 8, color: '#ff6584' },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: '#1a1a2e',
        border: '1px solid rgba(108,99,255,0.3)',
        borderRadius: 10,
        padding: '10px 14px',
        fontSize: 13
      }}>
        <p style={{ color: '#a0a0b8', marginBottom: 6 }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color, fontWeight: 600 }}>
            {p.name}: {p.value.toLocaleString('ru')}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const Dashboard = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className={styles.section} id="dashboard" ref={ref}>
      <div className="container">
        <div className={styles.header}>
          <div className="section-tag">📊 CRM-дашборд</div>
          <h2 className="section-title">
            Данные которые<br /><span>говорят сами за себя</span>
          </h2>
          <p className="section-subtitle">
            Интерактивные графики и отчёты в реальном времени. Никаких таблиц вручную — ИИ уже всё посчитал.
          </p>
        </div>

        <div className={`${styles.grid} ${inView ? styles.visible : ''}`}>
          {/* Основной график */}
          <div className={`${styles.card} ${styles.cardWide}`}>
            <div className={styles.cardHeader}>
              <div>
                <div className={styles.cardTitle}>Объём спарсенных данных</div>
                <div className={styles.cardSub}>Товары и выявленный контрафакт по месяцам</div>
              </div>
              <div className={styles.badge} style={{ background: 'rgba(0,212,170,0.15)', color: '#00d4aa' }}>
                ↑ +34% за квартал
              </div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={areaData}>
                <defs>
                  <linearGradient id="colorGoods" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6c63ff" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6c63ff" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorFake" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ff6584" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ff6584" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" tick={{ fill: '#6b6b8a', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#6b6b8a', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="товары" stroke="#6c63ff" fill="url(#colorGoods)" strokeWidth={2} name="Товаров" />
                <Area type="monotone" dataKey="контрафакт" stroke="#ff6584" fill="url(#colorFake)" strokeWidth={2} name="Контрафакт" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Bar chart */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div>
                <div className={styles.cardTitle}>Источники данных</div>
                <div className={styles.cardSub}>Топ-5 площадок</div>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={barData} barSize={28}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" tick={{ fill: '#6b6b8a', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#6b6b8a', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="value" name="Записей" radius={[6, 6, 0, 0]}>
                  {barData.map((entry, index) => (
                    <Cell key={index} fill={index % 2 === 0 ? '#6c63ff' : '#00d4aa'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie chart */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div>
                <div className={styles.cardTitle}>Анализ подлинности</div>
                <div className={styles.cardSub}>Структура проверенных товаров</div>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, '']} />
                <Legend
                  formatter={(value) => <span style={{ color: '#a0a0b8', fontSize: 12 }}>{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Таблица последних алертов */}
          <div className={`${styles.card} ${styles.cardWide}`}>
            <div className={styles.cardHeader}>
              <div className={styles.cardTitle}>🚨 Последние алерты о контрафакте</div>
              <div className={styles.badge} style={{ background: 'rgba(255,101,132,0.15)', color: '#ff6584' }}>
                Live данные
              </div>
            </div>
            <div className={styles.table}>
              <div className={styles.tableHeader}>
                <span>Товар</span><span>Площадка</span><span>Отклонение цены</span><span>Статус</span>
              </div>
              {[
                { name: 'Nike Air Max 270', platform: 'Wildberries', deviation: '-64%', status: 'Контрафакт', color: '#ff6584' },
                { name: 'iPhone 15 Pro', platform: 'Avito', deviation: '-41%', status: 'Подозрительно', color: '#ffbd2e' },
                { name: 'Adidas Yeezy 350', platform: 'Ozon', deviation: '-55%', status: 'Контрафакт', color: '#ff6584' },
                { name: 'Sony WH-1000XM5', platform: 'AliExpress', deviation: '-38%', status: 'Проверить', color: '#ffbd2e' },
              ].map((row, i) => (
                <div key={i} className={styles.tableRow}>
                  <span className={styles.tableName}>{row.name}</span>
                  <span className={styles.tableCell}>{row.platform}</span>
                  <span className={styles.tableDeviation}>{row.deviation}</span>
                  <span className={styles.tableStatus} style={{ color: row.color, background: `${row.color}20` }}>
                    {row.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;