-- Запустить один раз:
-- psql -U postgres -d romanstore_gid -f database/migrate_full_text.sql

ALTER TABLE reviews ADD COLUMN IF NOT EXISTS full_text TEXT;
