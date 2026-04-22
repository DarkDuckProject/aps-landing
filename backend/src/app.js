require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const initSqlJs = require('sql.js');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 5000;
const DB_FILE = path.join(__dirname, '../database/leads.db');

const dbDir = path.dirname(DB_FILE);
if (!fs.existsSync(dbDir)) fs.mkdirSync(dbDir, { recursive: true });

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// Статичные файлы админки
app.use('/admin', express.static(path.join(__dirname, '../admin')));

let db;

async function initDB() {
  const SQL = await initSqlJs();
  if (fs.existsSync(DB_FILE)) {
    const fileBuffer = fs.readFileSync(DB_FILE);
    db = new SQL.Database(fileBuffer);
  } else {
    db = new SQL.Database();
  }
  db.run(`
    CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      service TEXT,
      message TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    )
  `);
  saveDB();
  console.log('База данных инициализирована');
}

function saveDB() {
  const data = db.export();
  fs.writeFileSync(DB_FILE, Buffer.from(data));
}

// Middleware проверки токена
const authMiddleware = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Нет токена' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: 'Токен недействителен' });
  }
};

// Маршруты
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend работает!' });
});

// Логин
app.post('/api/admin/login', (req, res) => {
  const { login, password } = req.body;
  if (
    login === process.env.ADMIN_LOGIN &&
    password === process.env.ADMIN_PASSWORD
  ) {
    const token = jwt.sign({ login }, process.env.JWT_SECRET, { expiresIn: '8h' });
    res.json({ success: true, token });
  } else {
    res.status(401).json({ error: 'Неверный логин или пароль' });
  }
});

// Заявки — только для авторизованных
app.get('/api/leads', authMiddleware, (req, res) => {
  try {
    const result = db.exec('SELECT * FROM leads ORDER BY id DESC');
    const leads = result.length > 0
      ? result[0].values.map(row => ({
          id: row[0],
          name: row[1],
          phone: row[2],
          service: row[3],
          message: row[4],
          createdAt: row[5]
        }))
      : [];
    res.json(leads);
  } catch (err) {
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

// Удаление заявки
app.delete('/api/leads/:id', authMiddleware, (req, res) => {
  try {
    db.run('DELETE FROM leads WHERE id = ?', [req.params.id]);
    saveDB();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

// Приём заявок с сайта
app.post('/api/leads', (req, res) => {
  try {
    const { name, phone, service, message } = req.body;
    if (!name || !phone) {
      return res.status(400).json({ error: 'Имя и телефон обязательны' });
    }
    db.run(
      'INSERT INTO leads (name, phone, service, message) VALUES (?, ?, ?, ?)',
      [name, phone, service || '', message || '']
    );
    saveDB();
    console.log('Новая заявка:', { name, phone, service, message });
    res.status(201).json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`);
    console.log(`Админ панель: http://localhost:${PORT}/admin`);
  });
});