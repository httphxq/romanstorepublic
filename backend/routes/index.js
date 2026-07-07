import { Router } from 'express';
import { doctorsController }    from '../controllers/doctorsController.js';
import { articlesController }   from '../controllers/articlesController.js';
import { leadsController }      from '../controllers/leadsController.js';
import { quizController }       from '../controllers/quizController.js';
import { adminController }      from '../controllers/adminController.js';
import { reviewsController }    from '../controllers/reviewsController.js';
import { productsController }   from '../controllers/productsController.js';
import { dictionaryController } from '../controllers/dictionaryController.js';
import { adminAuth }            from '../middleware/adminAuth.js';
import { professionsController } from '../controllers/professionsController.js';

import {
  validateLead, validateLeadStatus,
  validateDoctor, validateArticle, validateReview,
} from '../middleware/validate.js';

const router = Router();

// ── Public ────────────────────────────────────────────────────────
router.get('/doctors',           doctorsController.getAll);
router.get('/doctors/:id',       doctorsController.getById);

router.get('/articles',          articlesController.getAll);
router.get('/articles/:id',      articlesController.getById);

router.get('/reviews',           reviewsController.getPublic);
router.get('/reviews/:id',       reviewsController.getById);

router.get('/products',          productsController.getAll);

// Справочники (публичные — нужны квизу и фронту)
router.get('/dictionary/categories',       dictionaryController.getCategories); // <-- Добавили
router.get('/dictionary/life-stages',      dictionaryController.getLifeStages);
router.get('/dictionary/specializations',  dictionaryController.getSpecializations);
router.get('/dictionary/quiz-concerns',    dictionaryController.getQuizConcerns);

router.post('/leads',            validateLead, leadsController.create);
router.post('/quiz/match',       quizController.match);

// ── Admin auth ────────────────────────────────────────────────────
router.post('/admin/login',      adminController.login);

// ── Admin: Лиды ──────────────────────────────────────────────────
router.get('/admin/leads',                    adminAuth, leadsController.getAll);
router.patch('/admin/leads/:id/status',       adminAuth, validateLeadStatus, leadsController.updateStatus);

// ── Admin: Врачи ─────────────────────────────────────────────────
router.post('/admin/doctors',                 adminAuth, validateDoctor, doctorsController.create);
router.put('/admin/doctors/:id',              adminAuth, validateDoctor, doctorsController.update);
router.delete('/admin/doctors/:id',           adminAuth, doctorsController.remove);

// ── Admin: Статьи ────────────────────────────────────────────────
router.get('/admin/articles/:id/doctors',     adminAuth, articlesController.getDoctors);
router.post('/admin/articles',                adminAuth, validateArticle, articlesController.create);
router.put('/admin/articles/:id',             adminAuth, validateArticle, articlesController.update);
router.delete('/admin/articles/:id',          adminAuth, articlesController.remove);

// ── Admin: Отзывы ────────────────────────────────────────────────
router.get('/admin/reviews',                  adminAuth, reviewsController.getAll);
router.post('/admin/reviews',                 adminAuth, validateReview, reviewsController.create);
router.put('/admin/reviews/:id',              adminAuth, validateReview, reviewsController.update);
router.patch('/admin/reviews/:id/visibility', adminAuth, reviewsController.toggleVisibility);
router.delete('/admin/reviews/:id',           adminAuth, reviewsController.remove);

// ── Admin: Товары ────────────────────────────────────────────────
router.get('/admin/products',                 adminAuth, productsController.getAll);
router.post('/admin/products',                adminAuth, productsController.create);
router.put('/admin/products/:id',             adminAuth, productsController.update);
router.delete('/admin/products/:id',          adminAuth, productsController.remove);

// ── Admin: Справочники ───────────────────────────────────────────
router.post('/admin/dictionary/categories',       adminAuth, dictionaryController.createCategory); // <-- Добавили
router.delete('/admin/dictionary/categories/:id', adminAuth, dictionaryController.deleteCategory); // <-- Добавили
router.post('/admin/dictionary/specializations',   adminAuth, dictionaryController.createSpecialization);
router.delete('/admin/dictionary/specializations/:id', adminAuth, dictionaryController.deleteSpecialization);
router.post('/admin/dictionary/quiz-concerns',     adminAuth, dictionaryController.createQuizConcern);
router.delete('/admin/dictionary/quiz-concerns/:id',   adminAuth, dictionaryController.deleteQuizConcern);

router.get('/dictionary/professions', professionsController.getAll);
router.get('/dictionary/professions/:id', professionsController.getById);
router.post('/admin/professions', professionsController.create);
router.put('/admin/professions/:id/mappings', professionsController.setMappings);
router.delete('/admin/professions/:id', professionsController.remove);

export default router;
