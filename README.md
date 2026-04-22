# APS — AI Parsing Service Landing

## Быстрый старт (локально без Docker)

### 1. Backend

```bash
cd backend
npm install
npm run dev
# Сервер запустится на http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
npm install
npm start
# Откроется http://localhost:3000
```

---

## Запуск через Docker Compose

```bash
# Из корня проекта
docker-compose up --build

# Фронт: http://localhost:3000
# Бэк:   http://localhost:5000
```

---

## API эндпоинты

| Метод | URL | Описание |
|-------|-----|----------|
| POST | /api/leads | Создать заявку |
| GET | /api/leads | Получить все заявки |
| GET | /api/health | Проверка статуса |

### Пример запроса

```bash
curl -X POST http://localhost:5000/api/leads \
  -H "Content-Type: application/json" \
  -d '{"name":"Иван","phone":"+79991234567","message":"Нужен мониторинг WB"}'
```

### Просмотр заявок

```bash
curl http://localhost:5000/api/leads
```

---

## Структура БД (SQLite)

```
leads
├── id          INTEGER PRIMARY KEY
├── name        TEXT
├── phone       TEXT
├── message     TEXT
├── source      TEXT (default: 'landing')
├── status      TEXT (default: 'new')
├── created_at  DATETIME
└── updated_at  DATETIME
```

---

## Зависимости

### Backend
- **Express** — веб-сервер
- **better-sqlite3** — встроенная БД (нет необходимости в отдельном сервере)
- **express-validator** — валидация форм
- **helmet** — безопасность заголовков
- **express-rate-limit** — защита от спама

### Frontend
- **React 18** — UI
- **Recharts** — интерактивные графики
- **react-intersection-observer** — анимации при скролле
- **react-countup** — анимация цифр

---

## Просмотр заявок в браузере

Откройте: `http://localhost:5000/api/leads`

> ⚠️ В продакшне добавьте авторизацию на GET /api/leads