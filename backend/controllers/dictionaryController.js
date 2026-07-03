/**
 * dictionaryController.js
 * Управление справочниками: этапы жизни, профессии, варианты квиза, категории
 */
import { query } from '../config/db.js';

export const dictionaryController = {

  // ── Общие категории (Тематические разделы, например "Планирование беременности") ──
  async getCategories(req, res) {
    try {
      const { rows } = await query('SELECT * FROM categories ORDER BY sort_order, name');
      res.json({ categories: rows });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка сервера при получении категорий' });
    }
  },

  async createCategory(req, res) {
    try {
      const { name, slug } = req.body;
      if (!name?.trim()) return res.status(400).json({ error: 'Название обязательно' });

      // Генерируем slug, если он не пришел с фронтенда (переводим в латиницу/дефисы)
      const categorySlug = slug || name
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^\w-]/g, '');

      const { rows } = await query(
        `INSERT INTO categories (name, slug) 
         VALUES ($1, $2) 
         ON CONFLICT (slug) 
         DO UPDATE SET name = EXCLUDED.name 
         RETURNING *`,
        [name.trim(), categorySlug]
      );
      res.json({ category: rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка создания категории' });
    }
  },

  async deleteCategory(req, res) {
    try {
      await query('DELETE FROM categories WHERE id = $1', [req.params.id]);
      res.json({ success: true });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка удаления категории' });
    }
  },

  // ── Этапы жизни (4 фиксированных для квиза) ────────────────────────────
  async getLifeStages(req, res) {
    try {
      const { rows } = await query('SELECT * FROM life_stages ORDER BY sort_order');
      res.json({ life_stages: rows });
    } catch (err) {
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  // ── Профессии/специализации (Например "Гинеколог") ───────────────────────────────────
  async getSpecializations(req, res) {
    try {
      const { rows } = await query('SELECT * FROM specializations ORDER BY sort_order, name');
      res.json({ specializations: rows });
    } catch (err) {
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  async createSpecialization(req, res) {
    try {
      const { name } = req.body;
      if (!name?.trim()) return res.status(400).json({ error: 'Название обязательно' });
      const { rows } = await query(
        'INSERT INTO specializations (name) VALUES ($1) ON CONFLICT (name) DO UPDATE SET name=EXCLUDED.name RETURNING *',
        [name.trim()]
      );
      res.json({ specialization: rows[0] });
    } catch (err) {
      res.status(500).json({ error: 'Ошибка создания' });
    }
  },

  async deleteSpecialization(req, res) {
    try {
      await query('DELETE FROM specializations WHERE id = $1', [req.params.id]);
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: 'Ошибка удаления' });
    }
  },

  // ── Варианты ответа квиза ("Что важно?") ─────────────────────
  async getQuizConcerns(req, res) {
    try {
      const { rows } = await query('SELECT * FROM quiz_concerns ORDER BY sort_order, name');
      res.json({ quiz_concerns: rows });
    } catch (err) {
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  async createQuizConcern(req, res) {
    try {
      const { name } = req.body;
      if (!name?.trim()) return res.status(400).json({ error: 'Название обязательно' });
      const { rows } = await query(
        'INSERT INTO quiz_concerns (name) VALUES ($1) ON CONFLICT (name) DO UPDATE SET name=EXCLUDED.name RETURNING *',
        [name.trim()]
      );
      res.json({ quiz_concern: rows[0] });
    } catch (err) {
      res.status(500).json({ error: 'Ошибка создания' });
    }
  },

  async deleteQuizConcern(req, res) {
    try {
      await query('DELETE FROM quiz_concerns WHERE id = $1', [req.params.id]);
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: 'Ошибка удаления' });
    }
  },
};
