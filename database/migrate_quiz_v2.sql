-- ============================================================
-- Миграция: новая система категорий, профессий и этапов
-- Запустить один раз:
-- psql -U postgres -d romanstore_gid -f database/migrate_quiz_v2.sql
-- ============================================================

-- 1. Новая таблица: общие категории (например "Планирование беременности")
--    Можно добавлять через админку
CREATE TABLE IF NOT EXISTS life_stages (
  id         SERIAL PRIMARY KEY,
  name       VARCHAR(200) NOT NULL UNIQUE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 4 фиксированных этапа квиза — зашиваем жёстко
INSERT INTO life_stages (name, sort_order) VALUES
  ('Планирую', 1),
  ('Беременна', 2),
  ('Мама', 3),
  ('Другое', 4)
ON CONFLICT (name) DO NOTHING;

-- 2. Новая таблица: профессии/специализации (например "Гинеколог")
--    Можно добавлять через админку
CREATE TABLE IF NOT EXISTS specializations (
  id         SERIAL PRIMARY KEY,
  name       VARCHAR(200) NOT NULL UNIQUE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 3. Новая таблица: варианты ответа на 2й вопрос квиза
--    ("Что для вас важно?") — можно добавлять через админку
CREATE TABLE IF NOT EXISTS quiz_concerns (
  id         SERIAL PRIMARY KEY,
  name       VARCHAR(200) NOT NULL UNIQUE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 4. Связь врача с этапами жизни (многие ко многим)
CREATE TABLE IF NOT EXISTS doctor_life_stages (
  doctor_id     INTEGER REFERENCES doctors(id) ON DELETE CASCADE,
  life_stage_id INTEGER REFERENCES life_stages(id) ON DELETE CASCADE,
  PRIMARY KEY (doctor_id, life_stage_id)
);

-- 5. Связь врача с профессиями/специализациями
CREATE TABLE IF NOT EXISTS doctor_specializations (
  doctor_id         INTEGER REFERENCES doctors(id) ON DELETE CASCADE,
  specialization_id INTEGER REFERENCES specializations(id) ON DELETE CASCADE,
  PRIMARY KEY (doctor_id, specialization_id)
);

-- 6. Связь врача с вариантами ответа квиза
CREATE TABLE IF NOT EXISTS doctor_quiz_concerns (
  doctor_id       INTEGER REFERENCES doctors(id) ON DELETE CASCADE,
  quiz_concern_id INTEGER REFERENCES quiz_concerns(id) ON DELETE CASCADE,
  PRIMARY KEY (doctor_id, quiz_concern_id)
);

-- Индексы
CREATE INDEX IF NOT EXISTS idx_doctor_life_stages ON doctor_life_stages(doctor_id);
CREATE INDEX IF NOT EXISTS idx_doctor_specializations ON doctor_specializations(doctor_id);
CREATE INDEX IF NOT EXISTS idx_doctor_quiz_concerns ON doctor_quiz_concerns(doctor_id);
