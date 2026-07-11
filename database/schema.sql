-- ================================================================
-- ROMANSTORE — ГИД: схема базы данных PostgreSQL (актуальная, v3)
-- Матчинг врачей идёт через профессию (specialization), без slug.
-- Запустить на чистой БД: psql -U postgres -d romanstore_gid -f database/schema.sql
-- ================================================================

-- CREATE DATABASE romanstore_gid;  ← выполнять отдельно перед этим файлом

-- ===================== КАТЕГОРИИ (тематические разделы) =====================
CREATE TABLE IF NOT EXISTS categories (
  id          SERIAL PRIMARY KEY,
  slug        VARCHAR(50) UNIQUE NOT NULL,
  name        VARCHAR(100) NOT NULL,
  description TEXT,
  sort_order  INTEGER DEFAULT 0,
  created_at  TIMESTAMP DEFAULT NOW()
);

INSERT INTO categories (slug, name, sort_order) VALUES
  ('gynecology',    'Гинекологи',                  1),
  ('nutrition',     'Нутрициологи',                2),
  ('psychology',    'Психологи',                   3),
  ('pediatrics',    'Педиатры',                    4),
  ('doula',         'Доулы',                       5),
  ('planning',      'Планирование беременности',   6),
  ('pregnancy',     'Беременность и роды',         7),
  ('recovery',      'Восстановление после родов',  8),
  ('breastfeeding', 'Грудное вскармливание',       9),
  ('plastic',       'Пластическая хирургия',      10)
ON CONFLICT (slug) DO NOTHING;

-- ===================== ЭТАПЫ ЖИЗНИ (квиз, вопрос 1) =====================
-- Информационная метка на враче. В матчинге НЕ участвует.
CREATE TABLE IF NOT EXISTS life_stages (
  id         SERIAL PRIMARY KEY,
  name       VARCHAR(200) NOT NULL UNIQUE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

INSERT INTO life_stages (name, sort_order) VALUES
  ('Планирую', 1),
  ('Беременна', 2),
  ('Мама', 3),
  ('Другое', 4)
ON CONFLICT (name) DO NOTHING;

-- ===================== ПРОФЕССИИ / СПЕЦИАЛИЗАЦИИ =====================
-- Настраиваются в админке на странице "Профессии": каждой профессии
-- назначаются категории (specialization_categories) и quiz-концерны
-- (specialization_concerns). Именно эта настройка определяет матчинг.
CREATE TABLE IF NOT EXISTS specializations (
  id         SERIAL PRIMARY KEY,
  name       VARCHAR(200) NOT NULL UNIQUE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- ===================== ЧТО ВАЖНО (квиз, вопрос 2) =====================
CREATE TABLE IF NOT EXISTS quiz_concerns (
  id         SERIAL PRIMARY KEY,
  name       VARCHAR(200) NOT NULL UNIQUE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- ===================== ВРАЧИ =====================
CREATE TABLE IF NOT EXISTS doctors (
  id                 SERIAL PRIMARY KEY,
  name               VARCHAR(200) NOT NULL,
  specialization     VARCHAR(200) NOT NULL,
  degree             VARCHAR(200),
  experience         TEXT,
  photo_url          TEXT,
  about              TEXT,
  helps              TEXT[],
  diagnostics        TEXT,
  experience_detail  TEXT,
  education          TEXT,
  price              VARCHAR(50),
  -- Монетизация: featured = платит больше = выше в списке "Чаще всего обращаются"
  tier               VARCHAR(20) DEFAULT 'standard',   -- 'featured' | 'standard'
  active_until       DATE,
  is_active          BOOLEAN DEFAULT TRUE,
  sort_order         INTEGER DEFAULT 0,
  created_at         TIMESTAMP DEFAULT NOW(),
  updated_at         TIMESTAMP DEFAULT NOW()
);

-- ===================== СТАТЬИ =====================
CREATE TABLE IF NOT EXISTS articles (
  id               SERIAL PRIMARY KEY,
  title            VARCHAR(500) NOT NULL,
  subtitle         TEXT,
  tag              VARCHAR(100),
  excerpt          TEXT,
  content          TEXT,
  image_url        TEXT,
  partner_name     VARCHAR(200),
  partner_logo_url TEXT,
  is_active        BOOLEAN DEFAULT TRUE,
  -- is_featured = true → статья попадает в ленту "Рекомендуем" и "Специально для вас"
  -- is_featured = false → только на вкладке "Все статьи", не в ленте рекомендаций
  is_featured      BOOLEAN DEFAULT FALSE,
  published_at     TIMESTAMP DEFAULT NOW(),
  created_at       TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS article_categories (
  article_id    INTEGER REFERENCES articles(id) ON DELETE CASCADE,
  category_slug VARCHAR(50) REFERENCES categories(slug),
  PRIMARY KEY (article_id, category_slug)
);

CREATE TABLE IF NOT EXISTS article_doctors (
  article_id INTEGER REFERENCES articles(id) ON DELETE CASCADE,
  doctor_id  INTEGER REFERENCES doctors(id) ON DELETE CASCADE,
  PRIMARY KEY (article_id, doctor_id)
);

-- ===================== ОТЗЫВЫ =====================
CREATE TABLE IF NOT EXISTS reviews (
  id          SERIAL PRIMARY KEY,
  doctor_id   INTEGER REFERENCES doctors(id) ON DELETE CASCADE,
  author_name VARCHAR(200) NOT NULL,
  rating      DECIMAL(2,1) DEFAULT 5.0,
  title       VARCHAR(300),
  text        TEXT NOT NULL,
  full_text   TEXT,
  is_visible  BOOLEAN DEFAULT TRUE,
  created_at  TIMESTAMP DEFAULT NOW()
);

-- ===================== ТОВАРЫ МАГАЗИНА =====================
CREATE TABLE IF NOT EXISTS products (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(300) NOT NULL,
  description TEXT,
  price       VARCHAR(50) NOT NULL,
  image_url   TEXT,
  shop_url    TEXT,
  category    VARCHAR(100),
  is_active   BOOLEAN DEFAULT TRUE,
  sort_order  INTEGER DEFAULT 0,
  created_at  TIMESTAMP DEFAULT NOW()
);

INSERT INTO products (name, description, price, category, sort_order) VALUES
  ('Набор для ухода во время беременности', 'Крем от растяжек + масло для живота + скраб', 'от 1 490 ₽', 'Уход', 1),
  ('Крем от растяжек', 'Профессиональная формула для интенсивного ухода', 'от 890 ₽', 'Уход', 2),
  ('Подушка для беременных', 'Ортопедическая подушка U-образной формы', 'от 2 100 ₽', 'Комфорт', 3),
  ('Витамины для беременных', 'Полный комплекс витаминов для мам', 'от 1 200 ₽', 'Здоровье', 4)
ON CONFLICT DO NOTHING;

-- ===================== ЗАЯВКИ (ЛИДЫ) =====================
CREATE TABLE IF NOT EXISTS leads (
  id              SERIAL PRIMARY KEY,
  first_name      VARCHAR(200),
  last_name       VARCHAR(200),
  contact_method  VARCHAR(50),
  contact         VARCHAR(200) NOT NULL,
  question        TEXT,
  doctor_id       INTEGER REFERENCES doctors(id) ON DELETE SET NULL,
  doctor_name     VARCHAR(200),
  type            VARCHAR(50) DEFAULT 'book',    -- 'book' | 'question' | 'feedback'
  status          VARCHAR(50) DEFAULT 'new',     -- 'new' | 'processed' | 'closed'
  quiz_stage      VARCHAR(50),
  quiz_categories TEXT[],
  created_at      TIMESTAMP DEFAULT NOW()
);

-- ===================== СВЯЗИ ВРАЧА =====================
-- Этап жизни — информационная метка (не фильтруется)
CREATE TABLE IF NOT EXISTS doctor_life_stages (
  doctor_id     INTEGER REFERENCES doctors(id) ON DELETE CASCADE,
  life_stage_id INTEGER REFERENCES life_stages(id) ON DELETE CASCADE,
  PRIMARY KEY (doctor_id, life_stage_id)
);

-- Профессии врача — единственная связь, определяющая матчинг
CREATE TABLE IF NOT EXISTS doctor_specializations (
  doctor_id         INTEGER REFERENCES doctors(id) ON DELETE CASCADE,
  specialization_id INTEGER REFERENCES specializations(id) ON DELETE CASCADE,
  PRIMARY KEY (doctor_id, specialization_id)
);

-- ===================== СВЯЗИ ПРОФЕССИИ (настраиваются в админке) =====================
-- Профессия → категории (кнопка на /specialists)
CREATE TABLE IF NOT EXISTS specialization_categories (
  category_slug     VARCHAR(50) REFERENCES categories(slug) ON DELETE CASCADE,
  specialization_id INTEGER REFERENCES specializations(id) ON DELETE CASCADE,
  PRIMARY KEY (category_slug, specialization_id)
);

-- Профессия → quiz-концерны ("что важно")
CREATE TABLE IF NOT EXISTS specialization_concerns (
  specialization_id INTEGER REFERENCES specializations(id) ON DELETE CASCADE,
  quiz_concern_id   INTEGER REFERENCES quiz_concerns(id) ON DELETE CASCADE,
  PRIMARY KEY (specialization_id, quiz_concern_id)
);

-- ===================== ИНДЕКСЫ =====================
CREATE INDEX IF NOT EXISTS idx_doctors_active            ON doctors(is_active, active_until);
CREATE INDEX IF NOT EXISTS idx_doctors_tier              ON doctors(tier, sort_order);
CREATE INDEX IF NOT EXISTS idx_leads_status              ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_created             ON leads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_articles_active           ON articles(is_active, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_articles_featured         ON articles(is_featured, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_reviews_doctor            ON reviews(doctor_id, is_visible);
CREATE INDEX IF NOT EXISTS idx_products_active           ON products(is_active, sort_order);
CREATE INDEX IF NOT EXISTS idx_doctor_life_stages        ON doctor_life_stages(doctor_id);
CREATE INDEX IF NOT EXISTS idx_doctor_specializations    ON doctor_specializations(doctor_id);
CREATE INDEX IF NOT EXISTS idx_doctor_specializations_sp ON doctor_specializations(specialization_id);
CREATE INDEX IF NOT EXISTS idx_spec_categories_spec      ON specialization_categories(specialization_id);
CREATE INDEX IF NOT EXISTS idx_spec_categories_cat       ON specialization_categories(category_slug);
CREATE INDEX IF NOT EXISTS idx_spec_concerns_spec        ON specialization_concerns(specialization_id);
CREATE INDEX IF NOT EXISTS idx_spec_concerns_concern     ON specialization_concerns(quiz_concern_id);

-- ===================== МЕРОПРИЯТИЯ =====================
CREATE TABLE IF NOT EXISTS events (
  id           SERIAL PRIMARY KEY,
  title        VARCHAR(500) NOT NULL,
  subtitle     TEXT,
  tag          VARCHAR(100),
  excerpt      TEXT,
  content      TEXT,
  image_url    TEXT,
  event_date   TIMESTAMP,
  location     VARCHAR(300),
  -- Прошедшее / предстоящее — выставляется вручную в админке
  is_past      BOOLEAN DEFAULT FALSE,
  is_active    BOOLEAN DEFAULT TRUE,
  is_featured  BOOLEAN DEFAULT FALSE,
  published_at TIMESTAMP DEFAULT NOW(),
  created_at   TIMESTAMP DEFAULT NOW()
);

-- ===================== ЗАЯВКИ НА МЕРОПРИЯТИЯ =====================
CREATE TABLE IF NOT EXISTS event_signups (
  id              SERIAL PRIMARY KEY,
  event_id        INTEGER REFERENCES events(id) ON DELETE CASCADE,
  event_title     VARCHAR(500),
  full_name       VARCHAR(200) NOT NULL,
  contact_method  VARCHAR(50),
  contact         VARCHAR(200) NOT NULL,
  status          VARCHAR(50) DEFAULT 'new',
  created_at      TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_events_active        ON events(is_active, event_date DESC);
CREATE INDEX IF NOT EXISTS idx_events_past          ON events(is_past);
CREATE INDEX IF NOT EXISTS idx_event_signups_event  ON event_signups(event_id);
CREATE INDEX IF NOT EXISTS idx_event_signups_status ON event_signups(status);