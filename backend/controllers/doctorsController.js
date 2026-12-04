import { query } from '../config/db.js';

const SELECT_WITH_RELATIONS = `
  SELECT d.*,
    COALESCE(array_agg(DISTINCT c.slug) FILTER (WHERE c.slug IS NOT NULL), '{}') AS category_slugs,
    COALESCE(array_agg(DISTINCT c.name) FILTER (WHERE c.name IS NOT NULL), '{}') AS category_names,
    COALESCE(array_agg(DISTINCT ls.name) FILTER (WHERE ls.name IS NOT NULL), '{}') AS life_stage_names,
    COALESCE(array_agg(DISTINCT ls.id::text) FILTER (WHERE ls.id IS NOT NULL), '{}') AS life_stage_ids,
    COALESCE(array_agg(DISTINCT s.name) FILTER (WHERE s.name IS NOT NULL), '{}') AS specialization_names,
    COALESCE(array_agg(DISTINCT s.id::text) FILTER (WHERE s.id IS NOT NULL), '{}') AS specialization_ids,
    COALESCE(array_agg(DISTINCT qc.name) FILTER (WHERE qc.name IS NOT NULL), '{}') AS quiz_concern_names,
    COALESCE(array_agg(DISTINCT qc.id::text) FILTER (WHERE qc.id IS NOT NULL), '{}') AS quiz_concern_ids
  FROM doctors d
  LEFT JOIN doctor_life_stages dls ON dls.doctor_id = d.id
  LEFT JOIN life_stages ls ON ls.id = dls.life_stage_id
  LEFT JOIN doctor_specializations dsp ON dsp.doctor_id = d.id
  LEFT JOIN specializations s ON s.id = dsp.specialization_id
  LEFT JOIN specialization_categories sc ON sc.specialization_id = s.id
  LEFT JOIN categories c ON c.slug = sc.category_slug
  LEFT JOIN specialization_concerns scc ON scc.specialization_id = s.id
  LEFT JOIN quiz_concerns qc ON qc.id = scc.quiz_concern_id
`;

function formatDoctor(row) {
  return {
    ...row,
    specialization: row.specialization_names?.length > 0
      ? row.specialization_names.join(', ')
      : row.specialization,
  };
}

export const doctorsController = {

  async getAll(req, res) {
    try {
      const { limit = 100, tier } = req.query;
      let sql = `${SELECT_WITH_RELATIONS}
        WHERE d.is_active = TRUE
          AND (d.active_until IS NULL OR d.active_until >= CURRENT_DATE)`;
      const params = [];
      if (tier) { params.push(tier); sql += ` AND d.tier = $${params.length}`; }
      sql += ` GROUP BY d.id ORDER BY CASE WHEN d.tier='featured' THEN 0 ELSE 1 END, d.sort_order DESC, d.created_at DESC LIMIT $${params.length + 1}`;
      params.push(limit);

      const { rows } = await query(sql, params);
      const formattedRows = rows.map(formatDoctor);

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

  // Админ: ВСЕ врачи, включая скрытых и с истёкшей подпиской.
  // Публичный getAll их отфильтровывает, поэтому админка не могла их ни увидеть,
  // ни продлить / вернуть на сайт.
  async adminGetAll(req, res) {
    try {
      const { rows } = await query(
        `${SELECT_WITH_RELATIONS}
         GROUP BY d.id
         ORDER BY d.is_active DESC,
                  CASE WHEN d.tier='featured' THEN 0 ELSE 1 END,
                  d.sort_order DESC, d.created_at DESC`
      );
      res.json({ doctors: rows.map(formatDoctor) });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  async getById(req, res) {
    try {
      const { rows } = await query(
        `${SELECT_WITH_RELATIONS} WHERE d.id = $1 AND d.is_active = TRUE GROUP BY d.id`,
        [req.params.id]
      );
      if (!rows.length) return res.status(404).json({ error: 'Врач не найден' });
      const doctor = formatDoctor(rows[0]);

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
        helps, diagnostics, education, price,
        tier, active_until, is_active,
        life_stage_ids, specialization_ids,
      } = req.body;

      const { rows } = await query(
        `INSERT INTO doctors
          (name, specialization, degree, experience, photo_url, about,
           helps, diagnostics, education, price, tier, active_until, is_active)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13) RETURNING *`,
        [name, specialization || null, degree || null, experience || null, photo_url || null,
         about || null, helps || null, diagnostics || null, education || null,
         price || null, tier || 'standard', active_until || null, is_active !== false]
      );
      const doctor = rows[0];
      await _setRelations(doctor.id, life_stage_ids, specialization_ids);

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
        helps, diagnostics, education, price,
        tier, active_until, is_active,
        life_stage_ids, specialization_ids,
      } = req.body;

      const { rows } = await query(
        `UPDATE doctors SET
          name=$2, specialization=$3, degree=$4, experience=$5, photo_url=$6,
          about=$7, helps=$8, diagnostics=$9, education=$10, price=$11,
          tier=$12, active_until=$13, is_active=$14,
          updated_at=NOW()
         WHERE id=$1 RETURNING *`,
        [req.params.id, name, specialization || null, degree || null, experience || null,
         photo_url || null, about || null, helps || null, diagnostics || null,
         education || null, price || null,
         tier || 'standard', active_until || null, is_active !== false]
      );
      if (!rows.length) return res.status(404).json({ error: 'Врач не найден' });

      await _setRelations(req.params.id, life_stage_ids, specialization_ids);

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

// ── Связи врача: только этапы жизни (инфо) и профессии (для матчинга) ──
async function _setRelations(doctorId, lifeStageIds, specializationIds) {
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
}