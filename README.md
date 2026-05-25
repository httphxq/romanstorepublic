# ROMANSTORE — ГИД: Полная инструкция по запуску

## Что вы получаете

- **Сайт** — подбор специалистов, опросник, статьи, магазин, отзывы
- **Бэкенд** — Node.js + Express + PostgreSQL
- **Админка** — управление врачами, статьями, отзывами, товарами магазина, заявками
- **Telegram-уведомления** — новая заявка → сообщение вам в телеграм

---

## Шаг 1: Установите PostgreSQL

### macOS
```bash
brew install postgresql@15
brew services start postgresql@15
```

### Ubuntu/Debian
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

### Windows
Скачайте установщик с https://www.postgresql.org/download/windows/

---

## Шаг 2: Создайте базу данных

```bash
# Войдите в PostgreSQL
psql -U postgres

# В консоли psql выполните:
CREATE DATABASE romanstore_gid;
\q
```

### Применить схему базы данных:
```bash
psql -U postgres -d romanstore_gid -f database/schema.sql
```

---

## Шаг 3: Настройте .env файл

```bash
# В корне проекта:
cp .env.example .env
```

Откройте `.env` и заполните:

```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=romanstore_gid
DB_USER=postgres
DB_PASSWORD=ваш_пароль

ADMIN_PASSWORD=придумайте_пароль_для_входа_в_админку
JWT_SECRET=любой-длинный-случайный-текст

# Telegram — заполните позже, без него тоже работает
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
```

---

## Шаг 4: Установите зависимости и запустите

```bash
# Установить зависимости (один раз)
npm install

# Запуск для разработки (с автоперезагрузкой)
npm run dev

# Запуск для продакшена
npm start
```

Сайт откроется на: **http://localhost:3000**
Админка: **http://localhost:3000/admin-panel**

---

## Как пользоваться админкой

Перейдите на http://localhost:3000/admin-panel и войдите с паролем из `.env` (ADMIN_PASSWORD).

### 👩‍⚕️ Врачи
- **Тариф Featured** — врач появляется в блоке «Чаще всего обращаются» на странице результатов
- **Тариф Standard** — врач появляется только в блоке «Все специалисты» внизу страницы
- **Активен до** — дата окончания подписки. Если дата прошла, врач автоматически скрывается с сайта
- **Категория** — определяет, при каком запросе/кнопке показывается врач:
  - `planning` = «Планирование беременности» → кнопка «Планирование» и опросник stage=planning
  - `recovery` = «Восстановление» → кнопка «Восстановление» + обязательно вместе с `plastic`
  - `gynecology` = «Гинекологи» — самая широкая категория, появляется везде
  - ... и т.д.

### 📄 Статьи
- **Рекомендованная (Featured)** — появляется в лентах «Рекомендуем» и «Специально для вас»
- **Обычная (Standard)** — видна только на вкладке «Все статьи», в ленту не попадает

### ⭐ Отзывы
- Создавайте отзывы и привязывайте их к врачам
- Видимость можно переключить одним кликом (Виден / Скрыт)

### 🛍️ Магазин
- Добавляйте товары с названием, ценой, фото и ссылкой на магазин
- Порядок сортировки: 1 = первый, 2 = второй и т.д.

### 📩 Заявки
- Все заявки с сайта попадают сюда
- Меняйте статус: Новая → Обработана → Закрыта

---

## Как настроить Telegram-бот

1. Откройте Telegram → найдите **@BotFather**
2. Напишите `/newbot`
3. Придумайте название бота (например «ROMANSTORE Заявки»)
4. Придумайте username бота (например `romanstore_leads_bot`)
5. Получите токен вида: `7123456789:AAFxxx...`
6. **Обязательно**: напишите своему боту любое сообщение (`/start`)
7. Узнайте ваш chat_id — откройте в браузере:
   ```
   https://api.telegram.org/bot<ВАШ_ТОКЕН>/getUpdates
   ```
   В ответе найдите: `"chat":{"id":123456789}` — это ваш chat_id
8. Заполните `.env`:
   ```
   TELEGRAM_BOT_TOKEN=7123456789:AAFxxx...
   TELEGRAM_CHAT_ID=123456789
   ```
9. Перезапустите сервер (`npm run dev`)

Теперь при каждой новой заявке с сайта вы будете получать сообщение в Telegram.

---

## Логика подбора врачей (опросник)

### Кнопки на странице «Подбор специалиста»:
| Кнопка | Какие категории врачей показываются |
|---|---|
| Планирование беременности | gynecology + planning (ЭКО-специалисты) |
| Беременность и роды | gynecology + pregnancy + doula |
| Восстановление после родов | recovery + plastic |
| Психологическая поддержка | psychology |
| Питание и витамины | nutrition |
| Грудное вскармливание | breastfeeding + pediatrics |
| Здоровье ребёнка | pediatrics |
| Пластическая хирургия | plastic + recovery |

### Опросник (2 шага):
**Шаг 1 — Этап:**
- «Планирую беременность» → gynecology, planning, nutrition, psychology
- «Уже беременна» → gynecology, pregnancy, doula, nutrition, psychology
- «Уже мама» → pediatrics, nutrition, psychology, recovery, breastfeeding

**Шаг 2 — Что важно:**
- «Проверить здоровье» → gynecology, pediatrics
- «Найти врача» → gynecology, doula
- «Питание и витамины» → nutrition
- «Психологическое состояние» → psychology
- «Восстановление после родов» → recovery, plastic
- «Грудное вскармливание» → breastfeeding, pediatrics
- «Планирование / ЭКО» → gynecology, planning

Итоговый список = объединение категорий из шага 1 и шага 2.

---

## Деплой на сервер

Для публикации в интернете нужен VPS-сервер. Рекомендуемые хостинги:
- **Timeweb Cloud** / **Selectel** — российские, от 350 ₽/мес
- **Hetzner** — европейский, от €4/мес

После покупки VPS:
```bash
# На сервере установите Node.js 18+ и PostgreSQL
# Скопируйте проект (git clone или через FTP)
# Заполните .env
# Установите PM2 для автозапуска:
npm install -g pm2
pm2 start backend/server.js --name romanstore
pm2 save
pm2 startup
```

Для HTTPS подключите Nginx + Certbot (Let's Encrypt).

---

## Структура проекта

```
romanstore-gid/
├── backend/
│   ├── server.js                  ← точка входа
│   ├── routes/index.js            ← все роуты API
│   ├── controllers/
│   │   ├── doctorsController.js
│   │   ├── articlesController.js
│   │   ├── reviewsController.js   ← НОВЫЙ
│   │   ├── productsController.js  ← НОВЫЙ
│   │   ├── leadsController.js
│   │   ├── quizController.js
│   │   └── adminController.js
│   ├── middleware/adminAuth.js
│   ├── services/telegram.js
│   └── config/db.js
├── frontend/                      ← сайт
├── admin/                         ← панель управления
│   ├── doctors.html
│   ├── articles.html
│   ├── reviews.html               ← НОВЫЙ
│   ├── products.html              ← НОВЫЙ
│   ├── leads.html
│   └── js/adminApi.js
├── database/schema.sql
├── .env.example
└── package.json
```
