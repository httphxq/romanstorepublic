import { Router } from 'express';
import { doctorsController }  from '../controllers/doctorsController.js';
import { articlesController } from '../controllers/articlesController.js';
import { leadsController }    from '../controllers/leadsController.js';
import { quizController }     from '../controllers/quizController.js';
import { adminController }    from '../controllers/adminController.js';
import { reviewsController }  from '../controllers/reviewsController.js';
import { productsController } from '../controllers/productsController.js';
import { adminAuth }          from '../middleware/adminAuth.js';

const router = Router();

router.get('/health', async (req, res) => {
  try {
    await query('SELECT 1');
    res.json({ status: 'ok', db: 'connected' });
  } catch {
    res.status(500).json({ status: 'error', db: 'disconnected' });
  }
});

// ── Public ───────────────────────────────────────────────────────
router.get('/doctors',           doctorsController.getAll);
router.get('/doctors/:id',       doctorsController.getById);

router.get('/articles',          articlesController.getAll);
router.get('/articles/:id',      articlesController.getById);

router.get('/reviews',           reviewsController.getPublic);   // для главной страницы

router.get('/products',          productsController.getAll);

router.post('/leads',            leadsController.create);
router.post('/quiz/match',       quizController.match);

// ── Admin auth ────────────────────────────────────────────────────
router.post('/admin/login',      adminController.login);

// ── Admin: Лиды ──────────────────────────────────────────────────
router.get('/admin/leads',                    adminAuth, leadsController.getAll);
router.patch('/admin/leads/:id/status',       adminAuth, leadsController.updateStatus);

// ── Admin: Врачи ─────────────────────────────────────────────────
router.post('/admin/doctors',                 adminAuth, doctorsController.create);
router.put('/admin/doctors/:id',              adminAuth, doctorsController.update);
router.delete('/admin/doctors/:id',           adminAuth, doctorsController.remove);

// ── Admin: Статьи ────────────────────────────────────────────────
router.post('/admin/articles',                adminAuth, articlesController.create);
router.put('/admin/articles/:id',             adminAuth, articlesController.update);
router.delete('/admin/articles/:id',          adminAuth, articlesController.remove);

// ── Admin: Отзывы ────────────────────────────────────────────────
router.get('/admin/reviews',                  adminAuth, reviewsController.getAll);
router.post('/admin/reviews',                 adminAuth, reviewsController.create);
router.patch('/admin/reviews/:id/visibility', adminAuth, reviewsController.toggleVisibility);
router.delete('/admin/reviews/:id',           adminAuth, reviewsController.remove);

// ── Admin: Товары магазина ───────────────────────────────────────
router.get('/admin/products',                 adminAuth, productsController.getAll);
router.post('/admin/products',                adminAuth, productsController.create);
router.put('/admin/products/:id',             adminAuth, productsController.update);
router.delete('/admin/products/:id',          adminAuth, productsController.remove);

export default router;
