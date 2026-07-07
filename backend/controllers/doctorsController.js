import { query } from '../config/db.js';

export const doctorsController = {

  async getAll(req, res) {
    try {
      const { limit = 100, tier } = req.query;
      let sql = `
        SELECT d.*,
          COALESCE(array_agg(DISTINCT c.slug) FILTER (WHERE c.slug IS NOT NULL), '{}') AS category_slugs,
          COALESCE(array_agg(DISTINCT c.name) FILTER (WHERE c.name IS NOT NULL), '{}') AS category_names,
          COALESCE(array_agg(DISTINCT ls.name) FILTER (WHERE ls.name IS NOT NULL), '{}') AS life_stage_names,
          COALESCE(array_agg(DISTINCT ls.id::text) FILTER (WHERE ls.id IS NOT NULL), '{}') AS life_stage_ids,
          COALESCE(array_agg(DISTINCT s.name) FILTER (WHERE s.name IS NOT NULL), '{}') AS specialization_names,
          COALESCE(array_agg(DISTINCT s.id::text) FILTER (WHERE s.id IS NOT NULL), '{}') AS specialization_ids,
          COALESCE(array_agg(DISTINCT qc.name) FILTER (WHERE qc.name IS NOT NULL), '{}') AS quiz_concern_names,
          COALESCE(array_agg(DISTINCT qc.id::text) FILTER (WHERE qc.id IS NOT NULL), '{}') AS quiz_concern_ids,
          COALESCE(array_agg(DISTINCT ds.slug) FILTER (WHERE ds.slug IS NOT NULL), '{}') AS slugs
        FROM doctors d
        LEFT JOIN doctor_categories dc ON dc.doctor_id = d.id
        LEFT JOIN categories c ON c.slug = dc.category_slug
        LEFT JOIN doctor_life_stages dls ON dls.doctor_id = d.id
        LEFT JOIN life_stages ls ON ls.id = dls.life_stage_id
        LEFT JOIN doctor_specializations dsp ON dsp.doctor_id = d.id
        LEFT JOIN specializations s ON s.id = dsp.specialization_id
        LEFT JOIN doctor_quiz_concerns dqc ON dqc.doctor_id = d.id
        LEFT JOIN quiz_concerns qc ON qc.id = dqc.quiz_concern_id
        LEFT JOIN doctor_slugs ds ON ds.doctor_id = d.id
        WHERE d.is_active = TRUE
          AND (d.active_until IS NULL OR d.active_until >= CURRENT_DATE)
      `;
      const params = [];
      if (tier) { params.push(tier); sql += ` AND d.tier = $${params.length}`; }
      sql += ` GROUP BY d.id ORDER BY CASE WHEN d.tier='featured' THEN 0 ELSE 1 END, d.sort_order DESC, d.created_at DESC LIMIT $${params.length + 1}`;
      params.push(limit);

      const { rows } = await query(sql, params);
      const formattedRows = rows.map(row => ({
        ...row,
        specialization: row.specialization_names?.length > 0
          ? row.specialization_names.join(', ')
          : row.specialization,
      }));

      res.json({
        doctors:  formattedRows,
        featured: formattedRows.filter(d => d.tier === 'featured'),
        standard: formattedRows.filter(d => d.tier !== 'featured'),
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  async getById(req, res) {
    try {
      const { rows } = await query(`
        SELECT d.*,
          COALESCE(array_agg(DISTINCT c.slug) FILTER (WHERE c.slug IS NOT NULL), '{}') AS category_slugs,
          COALESCE(array_agg(DISTINCT c.name) FILTER (WHERE c.name IS NOT NULL), '{}') AS category_names,
          COALESCE(array_agg(DISTINCT ls.name) FILTER (WHERE ls.name IS NOT NULL), '{}') AS life_stage_names,
          COALESCE(array_agg(DISTINCT ls.id::text) FILTER (WHERE ls.id IS NOT NULL), '{}') AS life_stage_ids,
          COALESCE(array_agg(DISTINCT s.name) FILTER (WHERE s.name IS NOT NULL), '{}') AS specialization_names,
          COALESCE(array_agg(DISTINCT s.id::text) FILTER (WHERE s.id IS NOT NULL), '{}') AS specialization_ids,
          COALESCE(array_agg(DISTINCT qc.name) FILTER (WHERE qc.name IS NOT NULL), '{}') AS quiz_concern_names,
          COALESCE(array_agg(DISTINCT qc.id::text) FILTER (WHERE qc.id IS NOT NULL), '{}') AS quiz_concern_ids,
          COALESCE(array_agg(DISTINCT ds.slug) FILTER (WHERE ds.slug IS NOT NULL), '{}') AS slugs
        FROM doctors d
        LEFT JOIN doctor_categories dc ON dc.doctor_id = d.id
        LEFT JOIN categories c ON c.slug = dc.category_slug
        LEFT JOIN doctor_life_stages dls ON dls.doctor_id = d.id
        LEFT JOIN life_stages ls ON ls.id = dls.life_stage_id
        LEFT JOIN doctor_specializations dsp ON dsp.doctor_id = d.id
        LEFT JOIN specializations s ON s.id = dsp.specialization_id
        LEFT JOIN doctor_quiz_concerns dqc ON dqc.doctor_id = d.id
        LEFT JOIN quiz_concerns qc ON qc.id = dqc.quiz_concern_id
        LEFT JOIN doctor_slugs ds ON ds.doctor_id = d.id
        WHERE d.id = $1 AND d.is_active = TRUE
        GROUP BY d.id
      `, [req.params.id]);

      if (!rows.length) return res.status(404).json({ error: 'Врач не найден' });
      const doctor = rows[0];
      if (doctor.specialization_names?.length > 0) {
        doctor.specialization = doctor.specialization_names.join(', ');
      }

      const { rows: reviews } = await query(
        `SELECT * FROM reviews WHERE doctor_id = $1 AND is_visible = TRUE ORDER BY created_at DESC`,
        [doctor.id]
      );
      res.json({ doctor, reviews });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  async create(req, res) {
    try {
      const {
        name, specialization, degree, experience, photo_url, about,
        helps, diagnostics, education, price, category_slug,
        category_slugs, tier, active_until, is_active,
        life_stage_ids, specialization_ids, quiz_concern_ids, slugs,
      } = req.body;

      const { rows } = await query(
        `INSERT INTO doctors
          (name, specialization, degree, experience, photo_url, about,
           helps, diagnostics, education, price, category_slug, tier, active_until, is_active)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14) RETURNING *`,
        [name, specialization || null, degree || null, experience || null, photo_url || null,
         about || null, helps || null, diagnostics || null, education || null,
         price || null, category_slug || (category_slugs?.[0]) || null,
         tier || 'standard', active_until || null, is_active !== false]
      );
      const doctor = rows[0];

      await _setRelations(doctor.id, category_slugs, life_stage_ids, specialization_ids, quiz_concern_ids, slugs);
      await _updateSlugMappings(slugs, category_slugs, life_stage_ids, specialization_ids, quiz_concern_ids);

      res.json({ doctor });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка создания врача' });
    }
  },

  async update(req, res) {
    try {
      const {
        name, specialization, degree, experience, photo_url, about,
        helps, diagnostics, education, price, category_slug,
        category_slugs, tier, active_until, is_active,
        life_stage_ids, specialization_ids, quiz_concern_ids, slugs,
      } = req.body;

      const { rows } = await query(
        `UPDATE doctors SET
          name=$2, specialization=$3, degree=$4, experience=$5, photo_url=$6,
          about=$7, helps=$8, diagnostics=$9, education=$10, price=$11,
          category_slug=$12, tier=$13, active_until=$14, is_active=$15,
          updated_at=NOW()
         WHERE id=$1 RETURNING *`,
        [req.params.id, name, specialization || null, degree || null, experience || null,
         photo_url || null, about || null, helps || null, diagnostics || null,
         education || null, price || null,
         category_slug || (category_slugs?.[0]) || null,
         tier || 'standard', active_until || null, is_active !== false]
      );
      if (!rows.length) return res.status(404).json({ error: 'Врач не найден' });

      await _setRelations(req.params.id, category_slugs, life_stage_ids, specialization_ids, quiz_concern_ids, slugs);
      await _updateSlugMappings(slugs, category_slugs, life_stage_ids, specialization_ids, quiz_concern_ids);

      res.json({ doctor: rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка обновления' });
    }
  },

  async remove(req, res) {
    try {
      await query('UPDATE doctors SET is_active = FALSE WHERE id = $1', [req.params.id]);
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: 'Ошибка удаления' });
    }
  },
};

// ── Связи врача ───────────────────────────────────────────────────
async function _setRelations(doctorId, categorySlugs, lifeStageIds, specializationIds, quizConcernIds, slugs) {
  if (Array.isArray(categorySlugs)) {
    await query('DELETE FROM doctor_categories WHERE doctor_id = $1', [doctorId]);
    for (const slug of categorySlugs) {
      await query(
        'INSERT INTO doctor_categories (doctor_id, category_slug) VALUES ($1, $2) ON CONFLICT DO NOTHING',
        [doctorId, slug]
      );
    }
  }
  if (Array.isArray(lifeStageIds)) {
    await query('DELETE FROM doctor_life_stages WHERE doctor_id = $1', [doctorId]);
    for (const id of lifeStageIds) {
      await query(
        'INSERT INTO doctor_life_stages (doctor_id, life_stage_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
        [doctorId, id]
      );
    }
  }
  if (Array.isArray(specializationIds)) {
    await query('DELETE FROM doctor_specializations WHERE doctor_id = $1', [doctorId]);
    for (const id of specializationIds) {
      await query(
        'INSERT INTO doctor_specializations (doctor_id, specialization_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
        [doctorId, id]
      );
    }
  }
  if (Array.isArray(slugs)) {
    await query('DELETE FROM doctor_slugs WHERE doctor_id = $1', [doctorId]);
    for (const slug of slugs) {
      await query(
        'INSERT INTO doctor_slugs (doctor_id, slug) VALUES ($1, $2) ON CONFLICT DO NOTHING',
        [doctorId, slug]
      );
    }
  }
  if (Array.isArray(quizConcernIds)) {
    await query('DELETE FROM doctor_quiz_concerns WHERE doctor_id = $1', [doctorId]);
    for (const id of quizConcernIds) {
      await query(
        'INSERT INTO doctor_quiz_concerns (doctor_id, quiz_concern_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
        [doctorId, id]
      );
    }
  }
}

// ── Обновление slug_mappings — НАКАПЛИВАЕТ данные ─────────────────
// При каждом сохранении врача добавляем его данные к маппингу slug
// Если slug уже есть — добавляем новые связи (не удаляем старые)
async function _updateSlugMappings(slugs, categorySlugs, lifeStageIds, specializationIds, quizConcernIds) {
  if (!Array.isArray(slugs) || slugs.length === 0) return;

  for (const slug of slugs) {
    if (!slug) continue;

    // Создаём slug в таблице если ещё нет
    await query(
      `INSERT INTO slug_mappings (slug) VALUES ($1)
       ON CONFLICT (slug) DO UPDATE SET updated_at = NOW()`,
      [slug]
    );

    // Добавляем категории (ON CONFLICT DO NOTHING = накапливаем)
    if (Array.isArray(categorySlugs)) {
      for (const catSlug of categorySlugs) {
        if (catSlug) {
          await query(
            'INSERT INTO slug_categories (slug, category_slug) VALUES ($1, $2) ON CONFLICT DO NOTHING',
            [slug, catSlug]
          );
        }
      }
    }

    // Добавляем этапы жизни
    if (Array.isArray(lifeStageIds)) {
      for (const id of lifeStageIds) {
        if (id) {
          await query(
            'INSERT INTO slug_life_stages (slug, life_stage_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
            [slug, id]
          );
        }
      }
    }

    // Добавляем профессии
    if (Array.isArray(specializationIds)) {
      for (const id of specializationIds) {
        if (id) {
          await query(
            'INSERT INTO slug_specializations (slug, specialization_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
            [slug, id]
          );
        }
      }
    }

    // Добавляем варианты квиза
    if (Array.isArray(quizConcernIds)) {
      for (const id of quizConcernIds) {
        if (id) {
          await query(
            'INSERT INTO slug_quiz_concerns (slug, quiz_concern_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
            [slug, id]
          );
        }
      }
    }
  }
}
