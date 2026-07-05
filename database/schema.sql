-- ================================================================
-- ROMANSTORE — ГИД: схема базы данных PostgreSQL v2
-- Запустить: psql -U postgres -d romanstore_gid -f database/schema.sql
-- ================================================================

-- CREATE DATABASE romanstore_gid;  ← выполнять отдельно перед этим файлом

-- ===================== КАТЕГОРИИ ВРАЧЕЙ =====================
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
  category_slug      VARCHAR(50) REFERENCES categories(slug),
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

-- Связь статей с категориями
CREATE TABLE IF NOT EXISTS article_categories (
  article_id    INTEGER REFERENCES articles(id) ON DELETE CASCADE,
  category_slug VARCHAR(50) REFERENCES categories(slug),
  PRIMARY KEY (article_id, category_slug)
);

-- Врачи, рекомендуемые в статье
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

-- Базовые примеры товаров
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

-- ===================== ИНДЕКСЫ =====================
CREATE INDEX IF NOT EXISTS idx_doctors_category  ON doctors(category_slug);
CREATE INDEX IF NOT EXISTS idx_doctors_active    ON doctors(is_active, active_until);
CREATE INDEX IF NOT EXISTS idx_doctors_tier      ON doctors(tier, sort_order);
CREATE INDEX IF NOT EXISTS idx_leads_status      ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_created     ON leads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_articles_active   ON articles(is_active, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_articles_featured ON articles(is_featured, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_reviews_doctor    ON reviews(doctor_id, is_visible);
CREATE INDEX IF NOT EXISTS idx_products_active   ON products(is_active, sort_order);

ALTER TABLE reviews ADD COLUMN IF NOT EXISTS full_text TEXT;

-- Создаем таблицу связей, которую безуспешно ищет код
CREATE TABLE IF NOT EXISTS doctor_categories (
    doctor_id INT NOT NULL,
    category_slug VARCHAR(255) NOT NULL,
    PRIMARY KEY (doctor_id, category_slug)
);

CREATE TABLE general_categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) UNIQUE NOT NULL,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE doctor_general_categories (
    doctor_id INT REFERENCES doctors(id) ON DELETE CASCADE,
    category_id INT REFERENCES general_categories(id) ON DELETE CASCADE,
    PRIMARY KEY (doctor_id, category_id)
);

CREATE TABLE IF NOT EXISTS specialization_categories ( category_slug VARCHAR(50) REFERENCES categories(slug) ON DELETE CASCADE, 
specialization_id INTEGER REFERENCES specializations(id) ON DELETE CASCADE, 
PRIMARY KEY (category_slug, specialization_id) );

INSERT INTO specialization_categories (category_slug, specialization_id) SELECT 'gynecology', 
id FROM specializations WHERE name ILIKE '%гинеколог%'; 
INSERT INTO specialization_categories (category_slug, specialization_id) SELECT 'nutrition', 
id FROM specializations WHERE name ILIKE '%нутрициолог%'; 
INSERT INTO specialization_categories (category_slug, specialization_id) SELECT 'psychology', 
id FROM specializations WHERE name ILIKE '%психолог%'; 
INSERT INTO specialization_categories (category_slug, specialization_id) SELECT 'pediatrics', 
id FROM specializations WHERE name ILIKE '%педиатр%'; 
INSERT INTO specialization_categories (category_slug, specialization_id) SELECT 'doula', 
id FROM specializations WHERE name ILIKE '%доула%'; 
INSERT INTO specialization_categories (category_slug, specialization_id) SELECT 'breastfeeding', 
id FROM specializations WHERE name ILIKE '%гв%' OR name ILIKE '%лактац%'; 
INSERT INTO specialization_categories (category_slug, specialization_id) SELECT 'recovery', 
id FROM specializations WHERE name ILIKE '%физиотерап%' OR name ILIKE '%остеопат%' OR name ILIKE '%тазов%'; 
INSERT INTO specialization_categories (category_slug, specialization_id) SELECT 'plastic', 
id FROM specializations WHERE name ILIKE '%пластичес%'; 
INSERT INTO specialization_categories (category_slug, specialization_id) SELECT 'pregnancy', 
id FROM specializations WHERE name ILIKE '%акушер%' OR name ILIKE '%доула%'; 
INSERT INTO specialization_categories (category_slug, specialization_id) SELECT 'planning', 
id FROM specializations WHERE name ILIKE '%репродукт%' OR name ILIKE '%эндокринолог%';
-- 1. Добавляем колонку для связи
ALTER TABLE specializations ADD COLUMN category_id INTEGER;

-- 2. Делаем её ссылкой (Foreign Key) на таблицу категорий
ALTER TABLE specializations ADD CONSTRAINT fk_spec_category 
FOREIGN KEY (category_id) REFERENCES categories(id);

-- 3. (ВАЖНО!) Заполняем данные для тех профессий, что уже есть
-- Пример: допустим, ID категории "nutrition" = 5
UPDATE specializations SET category_id = 5 WHERE name ILIKE '%Нутрициолог%';

CREATE TABLE doctor_slugs (
    doctor_id INTEGER REFERENCES doctors(id) ON DELETE CASCADE,
    slug VARCHAR(255),
    PRIMARY KEY (doctor_id, slug)
);
