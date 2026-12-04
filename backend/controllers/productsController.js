import { query } from '../config/db.js';

export const productsController = {

  // Публичный: активные товары
  async getAll(req, res) {
    try {
      const { rows } = await query(
        `SELECT * FROM products WHERE is_active = TRUE ORDER BY sort_order ASC, created_at DESC`
      );
      res.json({ products: rows });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  // Админ: создать товар
  async create(req, res) {
    try {
      const { name, description, price, image_url, shop_url, category } = req.body;
      if (!name || !price) return res.status(400).json({ error: 'Название и цена обязательны' });
      const { rows } = await query(
        `INSERT INTO products (name, description, price, image_url, shop_url, category)
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
        [name.trim(), description || null, String(price).trim(), image_url || null, shop_url || null, category || null]
      );
      res.json({ product: rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка создания товара' });
    }
  },

  // Админ: обновить товар
  async update(req, res) {
    try {
      const { name, description, price, image_url, shop_url, category, is_active, sort_order } = req.body;
      const { rows } = await query(
        `UPDATE products
         SET name=$2, description=$3, price=$4, image_url=$5, shop_url=$6,
             category=$7, is_active=$8, sort_order=$9
         WHERE id=$1 RETURNING *`,
        [req.params.id, name.trim(), description, String(price).trim(), image_url, shop_url, category,
         is_active !== false, sort_order || 0]
      );
      if (!rows.length) return res.status(404).json({ error: 'Товар не найден' });
      res.json({ product: rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка обновления' });
    }
  },

  // Админ: удалить товар (мягкое удаление)
  async remove(req, res) {
    try {
      await query('UPDATE products SET is_active = FALSE WHERE id = $1', [req.params.id]);
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: 'Ошибка удаления' });
    }
  },
};