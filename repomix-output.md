This file is a merged representation of the entire codebase, combined into a single document by Repomix.

# File Summary

## Purpose
This file contains a packed representation of the entire repository's contents.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.

## File Format
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  a. A header with the file path (## File: path/to/file)
  b. The full contents of the file in a code block

## Usage Guidelines
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.

## Notes
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)

# Directory Structure
```
admin/
  css/
    admin.css
  js/
    adminApi.js
  articles.html
  doctors.html
  index.html
  leads.html
  products.html
  reviews.html
backend/
  config/
    db.js
    initDb.js
    logger.js
  controllers/
    adminController.js
    articlesController.js
    doctorsController.js
    leadsController.js
    productsController.js
    quizController.js
    reviewsController.js
  middleware/
    adminAuth.js
  routes/
    index.js
  services/
    telegram.js
  server.js
database/
  schema.sql
frontend/
  assets/
    fonts/
      Montserrat-Bold.ttf
      Montserrat-Light.ttf
      Montserrat-Medium.ttf
      Montserrat-Regular.ttf
      Montserrat-SemiBold.ttf
    icons/
      Arrowbrown.svg
      Arrowwhite.svg
      icon-community.svg
      icon-family.svg
      icon-hands.svg
      icon-reviews.svg
    images/
      bg-texture.png
      header-bg.jpg
      босс.jpg
      ябосс.jpg
  css/
    scss/
      _components.scss
      _layout.scss
      _mixins.scss
      _pages.scss
      _reset.scss
      _typography.scss
      _variables.scss
      main.scss
    main.css
    main.css.map
    reset.css
    variables.css
  js/
    components/
      Accordion.js
      DoctorCard.js
      FadeInObserver.js
      FeaturedCarousel.js
      Marquee.js
      Modal.js
      Quiz.js
    core/
      Api.js
      Component.js
    pages/
      AllDoctorsPage.js
      ArticleDetailPage.js
      ArticlesPage.js
      DoctorPage.js
      HomePage.js
      QuizPage.js
      ResultsPage.js
      SpecialistsPage.js
  agreement.html
  all-doctors.html
  article-detail.html
  articles.html
  consent.html
  doctor.html
  feedback.html
  index.html
  privacy.html
  quiz.html
  results.html
  review-detail.html
  specialists.html
.env.example
.gitignore
package.json
README.md
```

# Files

## File: admin/css/admin.css
````css
/* admin/css/admin.css */
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg:       #FAF6F1;
  --card:     #FFFFFF;
  --primary:  #C4A882;
  --primary-d:#A8906A;
  --text:     #2D1F14;
  --muted:    #A89080;
  --border:   #EAD9C8;
  --danger:   #E07070;
  --success:  #6BAA8A;
  --sidebar-w:220px;
}

body { font-family: 'Montserrat', sans-serif; background: var(--bg); color: var(--text); min-height: 100vh; }

/* ── Login ── */
.login-page { display: flex; align-items: center; justify-content: center; min-height: 100vh; }
.login-card  { background: var(--card); border-radius: 20px; padding: 40px; width: 360px; box-shadow: 0 4px 24px rgba(0,0,0,.07); }
.login-logo  { font-size: 18px; font-weight: 800; color: var(--text); margin-bottom: 6px; }
.login-subtitle { font-size: 13px; color: var(--muted); margin-bottom: 28px; }

/* ── Layout ── */
.admin-layout { display: flex; min-height: 100vh; }

/* ── Sidebar ── */
.sidebar {
  width: var(--sidebar-w); background: var(--card); border-right: 1px solid var(--border);
  display: flex; flex-direction: column; padding: 24px 0; position: sticky; top: 0; height: 100vh; overflow-y: auto;
}
.sidebar__logo  { font-size: 14px; font-weight: 800; padding: 0 20px 24px; border-bottom: 1px solid var(--border); }
.sidebar__nav   { padding: 16px 12px; flex: 1; display: flex; flex-direction: column; gap: 4px; }
.sidebar__link  {
  display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 10px;
  font-size: 13px; font-weight: 500; color: var(--muted); text-decoration: none; transition: all .2s;
}
.sidebar__link:hover, .sidebar__link.active {
  background: #FDF5EC; color: var(--primary-d); font-weight: 600;
}
.sidebar__link-icon { font-size: 16px; }
.sidebar__logout {
  margin: 0 12px 12px; padding: 10px 12px; border-radius: 10px; font-size: 13px; color: var(--muted);
  cursor: pointer; transition: all .2s;
}
.sidebar__logout:hover { background: #FEE; color: var(--danger); }

/* ── Main content ── */
.main-content { flex: 1; padding: 32px; overflow: auto; }
.page-header  { margin-bottom: 24px; }
.page-title   { font-size: 24px; font-weight: 800; }
.page-subtitle { font-size: 13px; color: var(--muted); margin-top: 4px; }

/* ── Cards ── */
.table-card { background: var(--card); border-radius: 16px; padding: 24px; box-shadow: 0 2px 12px rgba(0,0,0,.04); }

/* ── Table ── */
table  { width: 100%; border-collapse: collapse; font-size: 13px; }
th     { text-align: left; padding: 10px 12px; font-weight: 600; color: var(--muted); border-bottom: 1px solid var(--border); white-space: nowrap; }
td     { padding: 10px 12px; border-bottom: 1px solid #F5EDE5; vertical-align: middle; }
tr:last-child td { border-bottom: none; }
tr:hover td { background: #FDF9F5; }

/* ── Badges ── */
.badge          { display: inline-block; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 600; }
.badge-featured { background: #FFF0D6; color: #A07820; }
.badge-standard { background: #F0EBE5; color: #7A6050; }
.badge-new      { background: #D6EDFF; color: #1A5FA0; }
.badge-processed{ background: #D6F5E3; color: #1A7A4A; }
.badge-closed   { background: #F0EBE5; color: #A89080; }

/* ── Buttons ── */
.btn-primary {
  width: 100%; padding: 13px; background: var(--primary); color: #fff;
  border: none; border-radius: 12px; font-size: 14px; font-weight: 600;
  cursor: pointer; font-family: inherit; transition: background .2s;
}
.btn-primary:hover { background: var(--primary-d); }

.btn-edit {
  padding: 5px 12px; background: #FDF5EC; color: var(--primary-d);
  border: 1px solid var(--border); border-radius: 8px; font-size: 12px;
  font-weight: 600; cursor: pointer; font-family: inherit; white-space: nowrap; transition: all .2s;
}
.btn-edit:hover { background: var(--primary); color: #fff; }

.btn-delete {
  padding: 5px 12px; background: #FFF0F0; color: var(--danger);
  border: 1px solid #F5D0D0; border-radius: 8px; font-size: 12px;
  font-weight: 600; cursor: pointer; font-family: inherit; white-space: nowrap; transition: all .2s;
}
.btn-delete:hover { background: var(--danger); color: #fff; }

/* ── Forms ── */
.form-group { margin-bottom: 0; }
.form-label { display: block; font-size: 12px; font-weight: 600; color: var(--muted); margin-bottom: 6px; }
.form-input {
  width: 100%; padding: 10px 14px; border: 1.5px solid var(--border); border-radius: 10px;
  font-size: 13px; font-family: inherit; background: #FDFAF7; color: var(--text);
  transition: border-color .2s; outline: none; resize: vertical;
}
.form-input:focus { border-color: var(--primary); }
select.form-input { cursor: pointer; }

/* ── Modal ── */
.modal-overlay {
  display: none; position: fixed; inset: 0; background: rgba(0,0,0,.4);
  z-index: 1000; align-items: center; justify-content: center; padding: 16px;
}
.modal-overlay.active { display: flex; }
.modal {
  background: var(--card); border-radius: 20px; padding: 28px;
  width: 100%; max-width: 560px; position: relative; display: flex;
  flex-direction: column; gap: 14px;
}
.modal-close {
  position: absolute; top: 16px; right: 16px; background: #F0EBE5; border: none;
  border-radius: 50%; width: 28px; height: 28px; cursor: pointer; font-size: 14px;
  display: flex; align-items: center; justify-content: center;
}
.modal-close:hover { background: var(--border); }
.modal-title { font-size: 18px; font-weight: 800; margin-bottom: 4px; }

/* ── Misc ── */
.error-msg { color: var(--danger); font-size: 12px; min-height: 16px; }

@media (max-width: 768px) {
  .admin-layout { flex-direction: column; }
  .sidebar { width: 100%; height: auto; position: static; flex-direction: row; flex-wrap: wrap; padding: 12px; }
  .sidebar__nav { flex-direction: row; padding: 0; gap: 4px; }
  .sidebar__logo { display: none; }
  .sidebar__logout { margin: 0; }
  .main-content { padding: 16px; }
}
````

## File: admin/js/adminApi.js
````javascript
export class AdminApi {
  constructor() { this.base = '/api'; }

  get token() { return localStorage.getItem('adminToken'); }

  headers() {
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.token}`,
    };
  }

  async req(method, path, body) {
    const res = await fetch(this.base + path, {
      method,
      headers: this.headers(),
      body: body ? JSON.stringify(body) : undefined,
    });
    if (res.status === 401) {
      localStorage.removeItem('adminToken');
      location.href = '/admin-panel/';
      return;
    }
    return res.json();
  }

  // Лиды
  getLeads(status)        { return this.req('GET', `/admin/leads${status ? '?status=' + status : ''}`); }
  updateLeadStatus(id, s) { return this.req('PATCH', `/admin/leads/${id}/status`, { status: s }); }

  // Врачи
  getDoctors()            { return this.req('GET', '/doctors?limit=200'); }
  createDoctor(data)      { return this.req('POST', '/admin/doctors', data); }
  updateDoctor(id, data)  { return this.req('PUT', `/admin/doctors/${id}`, data); }
  deleteDoctor(id)        { return this.req('DELETE', `/admin/doctors/${id}`); }

  // Статьи
  getArticles()           { return this.req('GET', '/articles?limit=200'); }
  createArticle(data)     { return this.req('POST', '/admin/articles', data); }
  updateArticle(id, data) { return this.req('PUT', `/admin/articles/${id}`, data); }
  deleteArticle(id)       { return this.req('DELETE', `/admin/articles/${id}`); }

  // Отзывы
  getReviews()                  { return this.req('GET', '/admin/reviews'); }
  createReview(data)            { return this.req('POST', '/admin/reviews', data); }
  toggleReviewVisibility(id)    { return this.req('PATCH', `/admin/reviews/${id}/visibility`, {}); }
  deleteReview(id)              { return this.req('DELETE', `/admin/reviews/${id}`); }

  // Магазин
  getProducts()           { return this.req('GET', '/admin/products'); }
  createProduct(data)     { return this.req('POST', '/admin/products', data); }
  updateProduct(id, data) { return this.req('PUT', `/admin/products/${id}`, data); }
  deleteProduct(id)       { return this.req('DELETE', `/admin/products/${id}`); }
}

export const adminApi = new AdminApi();

export function guardAdmin() {
  if (!localStorage.getItem('adminToken')) {
    location.href = '/admin-panel/';
    return false;
  }
  return true;
}

export function sidebarHTML(active) {
  return `
    <div class="sidebar__logo">ROMANSTORE — ГИД<br/>
      <span style="font-size:10px;opacity:.6;font-weight:400;">Панель управления</span>
    </div>
    <nav class="sidebar__nav">
      <a class="sidebar__link ${active === 'leads'    ? 'active' : ''}" href="leads.html">
        <span class="sidebar__link-icon">📩</span> Заявки
      </a>
      <a class="sidebar__link ${active === 'doctors'  ? 'active' : ''}" href="doctors.html">
        <span class="sidebar__link-icon">👩‍⚕️</span> Врачи
      </a>
      <a class="sidebar__link ${active === 'articles' ? 'active' : ''}" href="articles.html">
        <span class="sidebar__link-icon">📄</span> Статьи
      </a>
      <a class="sidebar__link ${active === 'reviews'  ? 'active' : ''}" href="reviews.html">
        <span class="sidebar__link-icon">⭐</span> Отзывы
      </a>
      <a class="sidebar__link ${active === 'products' ? 'active' : ''}" href="products.html">
        <span class="sidebar__link-icon">🛍️</span> Магазин
      </a>
    </nav>
    <div class="sidebar__logout"
         onclick="localStorage.removeItem('adminToken');location.href='/admin-panel/'">
      Выйти
    </div>
  `;
}
````

## File: admin/articles.html
````html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Статьи — Админка</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="css/admin.css" />
</head>
<body>
<div class="admin-layout">
  <div class="sidebar" id="sidebar"></div>
  <div class="main-content">
    <div class="page-header" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
      <div>
        <div class="page-title">Статьи</div>
        <div class="page-subtitle">Информационные и партнёрские материалы</div>
      </div>
      <button class="btn-primary" style="width:auto;" onclick="openAddModal()">+ Добавить статью</button>
    </div>

    <!-- Пояснение про featured -->
    <div style="background:#FDF8F3;border:1px solid #E8D5C0;border-radius:12px;padding:14px 18px;margin-bottom:20px;font-size:13px;color:#7A6050;line-height:1.6;">
      <b>Логика приоритетности статей:</b><br>
      ⭐ <b>Рекомендованная (Featured)</b> — появляется в лентах «Рекомендуем» и «Специально для вас» на главной и на странице специалистов.<br>
      📄 <b>Обычная (Standard)</b> — видна только на странице «Все статьи», в ленту рекомендаций не попадает.
    </div>

    <div class="table-card">
      <div id="articles-count" style="font-size:13px;color:#A89080;margin-bottom:16px;"></div>
      <div style="overflow-x:auto;">
        <table>
          <thead>
            <tr>
              <th>#</th><th>Заголовок</th><th>Тег</th>
              <th>Партнёр</th><th>Приоритет</th><th>Дата</th><th>Действия</th>
            </tr>
          </thead>
          <tbody id="articles-tbody"></tbody>
        </table>
      </div>
    </div>
  </div>
</div>

<!-- Add/Edit Modal -->
<div class="modal-overlay" id="article-modal">
  <div class="modal" style="max-height:90vh;overflow-y:auto;">
    <button class="modal-close" onclick="closeModal()">✕</button>
    <div class="modal-title" id="modal-title">Добавить статью</div>
    <div id="modal-error" class="error-msg"></div>
    <input type="hidden" id="a-id" />

    <div class="form-group">
      <label class="form-label">Заголовок *</label>
      <input class="form-input" id="a-title" placeholder="Заголовок статьи" />
    </div>
    <div class="form-group">
      <label class="form-label">Подзаголовок</label>
      <input class="form-input" id="a-subtitle" />
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
      <div class="form-group">
        <label class="form-label">Тег</label>
        <select class="form-input" id="a-tag">
          <option value="Планирование">Планирование</option>
          <option value="Беременность">Беременность</option>
          <option value="Материнство">Материнство</option>
          <option value="Питание">Питание</option>
          <option value="Психология">Психология</option>
          <option value="Здоровье">Здоровье</option>
          <option value="Восстановление">Восстановление</option>
          <option value="ГВ">Грудное вскармливание</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">
          Приоритет
          <span style="font-size:11px;color:#A89080;display:block;font-weight:400;">
            Featured = попадает в ленту рекомендаций
          </span>
        </label>
        <select class="form-input" id="a-featured">
          <option value="true">⭐ Рекомендованная (Featured)</option>
          <option value="false" selected>📄 Обычная (Standard)</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Партнёр / бренд</label>
        <input class="form-input" id="a-partner" placeholder="Мать и Дитя" />
      </div>
      <div class="form-group">
        <label class="form-label">Логотип партнёра (URL)</label>
        <input class="form-input" id="a-logo" placeholder="https://..." />
      </div>
      <div class="form-group" style="grid-column:1/-1">
        <label class="form-label">Фото статьи (URL)</label>
        <input class="form-input" id="a-image" placeholder="https://..." />
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">Краткое описание (для карточки)</label>
      <textarea class="form-input" id="a-excerpt" rows="2" placeholder="Краткое описание..."></textarea>
    </div>
    <div class="form-group">
      <label class="form-label">Полный текст статьи (HTML)</label>
      <textarea class="form-input" id="a-content" rows="8" placeholder="<p>Текст статьи...</p>"></textarea>
    </div>

    <button class="btn-primary" style="margin-top:16px;" onclick="saveArticle()">Сохранить</button>
  </div>
</div>

<script type="module">
import { adminApi, guardAdmin, sidebarHTML } from './js/adminApi.js';
if (!guardAdmin()) throw new Error('not auth');
document.getElementById('sidebar').innerHTML = sidebarHTML('articles');

async function load() {
  const data = await adminApi.getArticles();
  const articles = data?.articles || [];
  const featured = articles.filter(a => a.is_featured).length;
  document.getElementById('articles-count').textContent =
    `Всего: ${articles.length} (⭐ Featured: ${featured}, 📄 Standard: ${articles.length - featured})`;

  const tbody = document.getElementById('articles-tbody');
  if (!articles.length) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:#A89080;padding:32px;">Статей пока нет</td></tr>';
    return;
  }

  tbody.innerHTML = articles.map(a => `
    <tr>
      <td>${a.id}</td>
      <td style="max-width:260px;">
        ${a.image_url ? `<img src="${a.image_url}" style="width:36px;height:36px;object-fit:cover;border-radius:6px;vertical-align:middle;margin-right:8px;">` : ''}
        <b>${a.title}</b>
      </td>
      <td><span class="badge badge-standard">${a.tag || '—'}</span></td>
      <td>${a.partner_name || '<span style="opacity:.4">—</span>'}</td>
      <td>
        <span class="badge ${a.is_featured ? 'badge-featured' : 'badge-standard'}">
          ${a.is_featured ? '⭐ Featured' : '📄 Standard'}
        </span>
      </td>
      <td>${new Date(a.published_at || a.created_at).toLocaleDateString('ru')}</td>
      <td style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn-edit" onclick='openEditModal(${JSON.stringify(a)})'>Ред.</button>
        <button class="btn-delete" onclick="deleteArticle(${a.id})">Удалить</button>
      </td>
    </tr>
  `).join('');
}

function clearForm() {
  ['a-title','a-subtitle','a-partner','a-logo','a-image','a-excerpt','a-content'].forEach(
    id => document.getElementById(id).value = ''
  );
  document.getElementById('a-tag').value = 'Планирование';
  document.getElementById('a-featured').value = 'false';
  document.getElementById('a-id').value = '';
}

window.openAddModal = () => {
  clearForm();
  document.getElementById('modal-title').textContent = 'Добавить статью';
  document.getElementById('modal-error').textContent = '';
  document.getElementById('article-modal').classList.add('active');
};

window.openEditModal = (a) => {
  clearForm();
  document.getElementById('modal-title').textContent = 'Редактировать статью';
  document.getElementById('modal-error').textContent = '';
  document.getElementById('a-id').value = a.id;
  document.getElementById('a-title').value = a.title || '';
  document.getElementById('a-subtitle').value = a.subtitle || '';
  document.getElementById('a-tag').value = a.tag || 'Планирование';
  document.getElementById('a-featured').value = a.is_featured ? 'true' : 'false';
  document.getElementById('a-partner').value = a.partner_name || '';
  document.getElementById('a-logo').value = a.partner_logo_url || '';
  document.getElementById('a-image').value = a.image_url || '';
  document.getElementById('a-excerpt').value = a.excerpt || '';
  document.getElementById('a-content').value = a.content || '';
  document.getElementById('article-modal').classList.add('active');
};

window.closeModal = () => {
  document.getElementById('article-modal').classList.remove('active');
};

window.saveArticle = async () => {
  const title = document.getElementById('a-title').value.trim();
  if (!title) {
    document.getElementById('modal-error').textContent = 'Заголовок обязателен';
    return;
  }
  const data = {
    title,
    subtitle:         document.getElementById('a-subtitle').value.trim() || null,
    tag:              document.getElementById('a-tag').value,
    is_featured:      document.getElementById('a-featured').value === 'true',
    partner_name:     document.getElementById('a-partner').value.trim() || null,
    partner_logo_url: document.getElementById('a-logo').value.trim() || null,
    image_url:        document.getElementById('a-image').value.trim() || null,
    excerpt:          document.getElementById('a-excerpt').value.trim() || null,
    content:          document.getElementById('a-content').value.trim() || null,
  };
  const editId = document.getElementById('a-id').value;
  const res = editId
    ? await adminApi.updateArticle(editId, data)
    : await adminApi.createArticle(data);

  if (res?.article) { closeModal(); load(); }
  else document.getElementById('modal-error').textContent = res?.error || 'Ошибка';
};

window.deleteArticle = async (id) => {
  if (!confirm('Скрыть статью?')) return;
  await adminApi.deleteArticle(id);
  load();
};

load();
</script>
</body>
</html>
````

## File: admin/doctors.html
````html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Врачи — Админка</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="css/admin.css" />
</head>
<body>
<div class="admin-layout">
  <div class="sidebar" id="sidebar"></div>
  <div class="main-content">
    <div class="page-header" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
      <div>
        <div class="page-title">Врачи</div>
        <div class="page-subtitle">Управление специалистами платформы</div>
      </div>
      <button class="btn-primary" style="width:auto;" onclick="openAddModal()">+ Добавить врача</button>
    </div>

    <div class="table-card">
      <div id="doctors-count" style="font-size:13px;color:#A89080;margin-bottom:16px;"></div>
      <div style="overflow-x:auto;">
        <table>
          <thead>
            <tr>
              <th>Фото</th><th>Имя</th><th>Специализация</th>
              <th>Категория</th><th>Тариф</th><th>Активен до</th>
              <th>Статус</th><th>Действия</th>
            </tr>
          </thead>
          <tbody id="doctors-tbody"></tbody>
        </table>
      </div>
    </div>
  </div>
</div>

<!-- Modal -->
<div class="modal-overlay" id="doctor-modal">
  <div class="modal" style="max-height:90vh;overflow-y:auto;">
    <button class="modal-close" onclick="closeModal()">✕</button>
    <div class="modal-title" id="modal-title">Добавить врача</div>
    <div id="modal-error" class="error-msg"></div>
    <input type="hidden" id="d-id" />

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
      <div class="form-group" style="grid-column:1/-1">
        <label class="form-label">ФИО *</label>
        <input class="form-input" id="d-name" placeholder="Иванова Елена Николаевна" />
      </div>
      <div class="form-group">
        <label class="form-label">Специализация *</label>
        <input class="form-input" id="d-spec" placeholder="Врач-гинеколог" />
      </div>
      <div class="form-group">
        <label class="form-label">Учёная степень</label>
        <input class="form-input" id="d-degree" placeholder="Доктор медицинских наук" />
      </div>
      <div class="form-group">
        <label class="form-label">Категория</label>
        <select class="form-input" id="d-category" multiple size="6" style="height:auto;">
          <option value="gynecology">Гинекологи</option>
          <option value="nutrition">Нутрициологи</option>
          <option value="psychology">Психологи</option>
          <option value="pediatrics">Педиатры</option>
          <option value="doula">Доулы</option>
          <option value="planning">Планирование / ЭКО</option>
          <option value="pregnancy">Беременность и роды</option>
          <option value="recovery">Восстановление после родов</option>
          <option value="breastfeeding">Грудное вскармливание</option>
          <option value="plastic">Пластическая хирургия</option>
          <option value="reproductive_endocrinology">Репродуктологи</option>
          <option value="fertility_specialist">Специалисты по фертильности</option>
          <option value="andrology">Андрологи</option>
          <option value="genetics">Генетики</option>
          <option value="endocrinology">Эндокринологи</option>
          <option value="obstetrics">Акушеры</option>
          <option value="fetal_medicine">Пренатальная диагностика</option>
          <option value="physiotherapy">Физиотерапевты</option>
          <option value="osteopathy">Остеопаты</option>
          <option value="pelvic_floor">Тазовое дно</option>
          <option value="lactation_consultant">Консультанты по лактации</option>
          <option value="child_sleep">Сон ребёнка</option>
          <option value="postpartum_support">Поддержка после родов</option>
          <option value="speech_therapy">Логопеды</option>
          <option value="pediatric_neurology">Детские неврологи</option>
        </select>
        <p style="font-size:11px;color:#A89080;margin-top:4px;">Удерживай Cmd (Mac) или Ctrl (Windows) чтобы выбрать несколько</p>
      </div>
      <div class="form-group">
        <label class="form-label">
          Тариф
          <span style="font-size:11px;color:#A89080;display:block;font-weight:400;">
            Featured → попадает в «Чаще всего обращаются»
          </span>
        </label>
        <select class="form-input" id="d-tier">
          <option value="featured">⭐ Featured (вверху)</option>
          <option value="standard" selected>Standard (обычный)</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Активен до</label>
        <input class="form-input" type="date" id="d-active-until" />
      </div>
      <div class="form-group">
        <label class="form-label">Стоимость консультации</label>
        <input class="form-input" id="d-price" placeholder="2 800 ₽" />
      </div>
      <div class="form-group">
        <label class="form-label">Опыт</label>
        <input class="form-input" id="d-exp" placeholder="14 лет практики" />
      </div>
      <div class="form-group" style="grid-column:1/-1">
        <label class="form-label">Ссылка на фото</label>
        <input class="form-input" id="d-photo" placeholder="https://..." />
      </div>
      <div class="form-group" style="grid-column:1/-1">
        <label class="form-label">О враче</label>
        <textarea class="form-input" id="d-about" rows="3" placeholder="Краткое описание..."></textarea>
      </div>
      <div class="form-group" style="grid-column:1/-1">
        <label class="form-label">
          Направления помощи
          <span style="font-size:11px;color:#A89080;display:block;font-weight:400;">через запятую</span>
        </label>
        <input class="form-input" id="d-helps" placeholder="планирование беременности, ЭКО, ведение беременности" />
      </div>
      <div class="form-group" style="grid-column:1/-1">
        <label class="form-label">Диагностика</label>
        <textarea class="form-input" id="d-diag" rows="2"></textarea>
      </div>
      <div class="form-group" style="grid-column:1/-1">
        <label class="form-label">Образование</label>
        <textarea class="form-input" id="d-edu" rows="2"></textarea>
      </div>
    </div>
    <button class="btn-primary" style="margin-top:16px;" onclick="saveDoctor()">Сохранить</button>
  </div>
</div>

<script type="module">
import { adminApi, guardAdmin, sidebarHTML } from './js/adminApi.js';
if (!guardAdmin()) throw new Error('not auth');
document.getElementById('sidebar').innerHTML = sidebarHTML('doctors');

const CATEGORIES = {
  gynecology: 'Гинекологи', nutrition: 'Нутрициологи', psychology: 'Психологи',
  pediatrics: 'Педиатры', doula: 'Доулы', planning: 'Планирование / ЭКО',
  pregnancy: 'Беременность и роды', recovery: 'Восстановление', breastfeeding: 'ГВ', plastic: 'Пластика',
};

async function load() {
  const data = await adminApi.getDoctors();
  const doctors = data?.doctors || [];
  document.getElementById('doctors-count').textContent =
    `Всего: ${doctors.length} (Featured: ${doctors.filter(d => d.tier === 'featured').length})`;

  const tbody = document.getElementById('doctors-tbody');
  if (!doctors.length) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:#A89080;padding:32px;">Врачей пока нет</td></tr>';
    return;
  }

  tbody.innerHTML = doctors.map(d => `
    <tr>
      <td>${d.photo_url
        ? `<img src="${d.photo_url}" style="width:40px;height:40px;border-radius:50%;object-fit:cover;">`
        : '<div style="width:40px;height:40px;border-radius:50%;background:#F0E8DF;display:flex;align-items:center;justify-content:center;font-size:18px;">👩‍⚕️</div>'
      }</td>
      <td><b>${d.name}</b></td>
      <td>${d.specialization}</td>
      <td>${CATEGORIES[d.category_slug] || d.category_slug || '—'}</td>
      <td>
        <span class="badge ${d.tier === 'featured' ? 'badge-featured' : 'badge-standard'}">
          ${d.tier === 'featured' ? '⭐ Featured' : 'Standard'}
        </span>
      </td>
      <td>${d.active_until ? new Date(d.active_until).toLocaleDateString('ru') : '<span style="opacity:.4">∞</span>'}</td>
      <td>
        <span class="badge ${d.is_active ? 'badge-featured' : 'badge-standard'}">
          ${d.is_active ? 'Активен' : 'Скрыт'}
        </span>
      </td>
      <td style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn-edit" onclick='openEditModal(${JSON.stringify(d)})'>Ред.</button>
        <button class="btn-delete" onclick="deleteDoctor(${d.id})">Удалить</button>
      </td>
    </tr>
  `).join('');
}

function clearForm() {
  ['d-name','d-spec','d-degree','d-price','d-exp','d-photo','d-about','d-helps','d-diag','d-edu'].forEach(
    id => document.getElementById(id).value = ''
  );
  document.getElementById('d-tier').value = 'standard';
  Array.from(document.getElementById('d-category').options).forEach(o => o.selected = false);
  document.getElementById('d-active-until').value = '';
  document.getElementById('d-id').value = '';
}

window.openAddModal = () => {
  clearForm();
  document.getElementById('modal-title').textContent = 'Добавить врача';
  document.getElementById('modal-error').textContent = '';
  document.getElementById('doctor-modal').classList.add('active');
};

window.openEditModal = (d) => {
  clearForm();
  document.getElementById('modal-title').textContent = 'Редактировать врача';
  document.getElementById('modal-error').textContent = '';
  document.getElementById('d-id').value = d.id;
  document.getElementById('d-name').value = d.name || '';
  document.getElementById('d-spec').value = d.specialization || '';
  document.getElementById('d-degree').value = d.degree || '';
  document.getElementById('d-price').value = d.price || '';
  document.getElementById('d-exp').value = d.experience || '';
  document.getElementById('d-photo').value = d.photo_url || '';
  document.getElementById('d-about').value = d.about || '';
  document.getElementById('d-helps').value = (d.helps || []).join(', ');
  document.getElementById('d-diag').value = d.diagnostics || '';
  document.getElementById('d-edu').value = d.education || '';
  document.getElementById('d-tier').value = d.tier || 'standard';
  // Выделяем все категории врача при редактировании
  const catSelect = document.getElementById('d-category');
  const docCats = d.category_slugs || (d.category_slug ? [d.category_slug] : []);
  Array.from(catSelect.options).forEach(opt => {
    opt.selected = docCats.includes(opt.value);
  });
  document.getElementById('d-active-until').value = d.active_until
    ? new Date(d.active_until).toISOString().split('T')[0] : '';
  document.getElementById('doctor-modal').classList.add('active');
};

window.closeModal = () => {
  document.getElementById('doctor-modal').classList.remove('active');
};

window.saveDoctor = async () => {
  const name = document.getElementById('d-name').value.trim();
  const spec  = document.getElementById('d-spec').value.trim();
  if (!name || !spec) {
    document.getElementById('modal-error').textContent = 'ФИО и специализация обязательны';
    return;
  }
  const helpsRaw = document.getElementById('d-helps').value;
  const helps = helpsRaw ? helpsRaw.split(',').map(s => s.trim()).filter(Boolean) : [];

  const data = {
    name, specialization: spec,
    degree:            document.getElementById('d-degree').value.trim() || null,
    price:             document.getElementById('d-price').value.trim() || null,
    experience:        document.getElementById('d-exp').value.trim() || null,
    photo_url:         document.getElementById('d-photo').value.trim() || null,
    about:             document.getElementById('d-about').value.trim() || null,
    helps: helps.length ? helps : null,
    diagnostics:       document.getElementById('d-diag').value.trim() || null,
    education:         document.getElementById('d-edu').value.trim() || null,
    category_slugs: Array.from(document.getElementById('d-category').selectedOptions).map(o => o.value),
    tier:              document.getElementById('d-tier').value,
    active_until:      document.getElementById('d-active-until').value || null,
    is_active: true,
  };

  const editId = document.getElementById('d-id').value;
  const res = editId
    ? await adminApi.updateDoctor(editId, data)
    : await adminApi.createDoctor(data);

  if (res?.doctor) { closeModal(); load(); }
  else document.getElementById('modal-error').textContent = res?.error || 'Ошибка сохранения';
};

window.deleteDoctor = async (id) => {
  if (!confirm('Скрыть врача с сайта?')) return;
  await adminApi.deleteDoctor(id);
  load();
};

load();
</script>
</body>
</html>
````

## File: admin/index.html
````html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Вход — Админка ROMANSTORE ГИД</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="css/admin.css" />
</head>
<body class="login-page">
  <div class="login-card">
    <div class="login-logo">ROMANSTORE — ГИД</div>
    <div class="login-subtitle">Панель управления</div>
    <div class="form-group">
      <label class="form-label">Пароль</label>
      <input class="form-input" type="password" id="password" placeholder="Введите пароль" />
    </div>
    <div id="error-msg" class="error-msg"></div>
    <button class="btn-primary" id="login-btn">Войти</button>
  </div>

  <script type="module">
    // Если уже залогинена — сразу на заявки
    if (localStorage.getItem('adminToken')) {
      location.href = 'leads.html';
    }

    document.getElementById('login-btn').addEventListener('click', async () => {
      const pw  = document.getElementById('password').value;
      const err = document.getElementById('error-msg');
      err.textContent = '';
      try {
        const res  = await fetch('/api/admin/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ password: pw }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);
        localStorage.setItem('adminToken', data.token);
        location.href = 'leads.html';
      } catch (e) {
        err.textContent = e.message || 'Неверный пароль';
      }
    });

    document.getElementById('password').addEventListener('keydown', e => {
      if (e.key === 'Enter') document.getElementById('login-btn').click();
    });
  </script>
</body>
</html>
````

## File: admin/leads.html
````html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Заявки — Админка</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="css/admin.css" />
</head>
<body>
<div class="admin-layout">
  <div class="sidebar" id="sidebar"></div>
  <div class="main-content">
    <div class="page-header">
      <div class="page-title">Заявки</div>
      <div class="page-subtitle">Запросы от пользователей сайта</div>
    </div>

    <div style="display:flex;gap:8px;margin-bottom:20px;flex-wrap:wrap;">
      <button class="filter-btn active" data-status="">Все</button>
      <button class="filter-btn" data-status="new">Новые</button>
      <button class="filter-btn" data-status="processed">Обработанные</button>
      <button class="filter-btn" data-status="closed">Закрытые</button>
    </div>

    <div class="table-card">
      <div id="leads-count" style="font-size:13px;color:#A89080;margin-bottom:16px;"></div>
      <div style="overflow-x:auto;">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Имя</th>
              <th>Контакт</th>
              <th>Врач</th>
              <th>Тип</th>
              <th>Статус</th>
              <th>Дата</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody id="leads-tbody"></tbody>
        </table>
      </div>
    </div>
  </div>
</div>

<!-- Модальное окно просмотра заявки -->
<div class="modal-overlay" id="lead-modal">
  <div class="modal" style="max-width:500px;">
    <button class="modal-close" onclick="closeLeadModal()">✕</button>
    <div class="modal-title">Заявка</div>
    <div id="lead-modal-content" style="display:flex;flex-direction:column;gap:12px;"></div>
    <div style="margin-top:16px;">
      <label class="form-label">Статус</label>
      <select class="form-input" id="lead-modal-status" style="width:auto;">
        <option value="new">Новая</option>
        <option value="processed">Обработана</option>
        <option value="closed">Закрыта</option>
      </select>
      <button class="btn-primary" style="margin-top:10px;" onclick="saveLeadStatus()">Сохранить статус</button>
    </div>
  </div>
</div>

<script type="module">
import { adminApi, guardAdmin, sidebarHTML } from './js/adminApi.js';
if (!guardAdmin()) throw new Error('not auth');
document.getElementById('sidebar').innerHTML = sidebarHTML('leads');

const TYPE         = { book: '📅 Запись на приём', question: '❓ Вопрос', feedback: '📝 Отзыв' };
const STATUS_LABELS = { new: 'Новая', processed: 'Обработана', closed: 'Закрыта' };
const STATUS_CLASS  = { new: 'badge-new', processed: 'badge-processed', closed: 'badge-closed' };
const CONTACT_METHOD = { phone: '📞 Телефон', telegram: '✈️ Telegram', whatsapp: '💬 WhatsApp' };

let currentStatus = '';
let currentLeadId = null;

async function load() {
  const data  = await adminApi.getLeads(currentStatus);
  const leads = data?.leads || [];
  document.getElementById('leads-count').textContent = `Всего: ${leads.length}`;

  const tbody = document.getElementById('leads-tbody');
  if (!leads.length) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:#A89080;padding:32px;">Заявок пока нет</td></tr>';
    return;
  }

  tbody.innerHTML = leads.map(l => `
    <tr style="cursor:pointer;" onclick="openLeadModal(${l.id})">
      <td>${l.id}</td>
      <td><b>${[l.first_name, l.last_name].filter(Boolean).join(' ') || '—'}</b></td>
      <td>
        <div style="font-size:11px;color:#A89080;">${CONTACT_METHOD[l.contact_method] || l.contact_method || ''}</div>
        <b>${l.contact}</b>
      </td>
      <td>${l.doctor_name || '<span style="opacity:.4">—</span>'}</td>
      <td>${TYPE[l.type] || l.type}</td>
      <td>
        <span class="badge ${STATUS_CLASS[l.status] || ''}">
          ${STATUS_LABELS[l.status] || l.status}
        </span>
      </td>
      <td style="white-space:nowrap;">
        ${new Date(l.created_at).toLocaleDateString('ru')}<br>
        <span style="font-size:10px;color:#A89080;">
          ${new Date(l.created_at).toLocaleTimeString('ru', {hour:'2-digit', minute:'2-digit'})}
        </span>
      </td>
      <td onclick="event.stopPropagation()">
        <select class="form-input" style="font-size:11px;padding:4px 8px;width:auto;"
                onchange="updateStatus(${l.id}, this.value)">
          <option value="new"       ${l.status==='new'       ?'selected':''}>Новая</option>
          <option value="processed" ${l.status==='processed' ?'selected':''}>Обработана</option>
          <option value="closed"    ${l.status==='closed'    ?'selected':''}>Закрыта</option>
        </select>
      </td>
    </tr>
  `).join('');
}

// Открыть модалку с деталями заявки
window.openLeadModal = async (id) => {
  currentLeadId = id;
  const data  = await adminApi.getLeads(currentStatus);
  const leads = data?.leads || [];
  const l = leads.find(x => x.id === id);
  if (!l) return;

  document.getElementById('lead-modal-status').value = l.status || 'new';

  const rows = [
    ['Тип заявки',  TYPE[l.type] || l.type],
    ['Имя',         [l.first_name, l.last_name].filter(Boolean).join(' ') || '—'],
    ['Способ связи', CONTACT_METHOD[l.contact_method] || l.contact_method || '—'],
    ['Контакт',     l.contact],
    ['Врач',        l.doctor_name || '—'],
    ['Вопрос',      l.question || '—'],
    ['Этап (опросник)', l.quiz_stage || '—'],
    ['Категории (опросник)', (l.quiz_categories || []).join(', ') || '—'],
    ['Дата',        new Date(l.created_at).toLocaleString('ru')],
  ];

  document.getElementById('lead-modal-content').innerHTML = rows.map(([label, value]) => `
    <div style="border-bottom:1px solid #F0E8DF;padding-bottom:10px;">
      <div style="font-size:11px;font-weight:600;color:#A89080;margin-bottom:3px;">${label}</div>
      <div style="font-size:14px;color:#3D2B1F;line-height:1.5;">${value}</div>
    </div>
  `).join('');

  document.getElementById('lead-modal').classList.add('active');
};

window.closeLeadModal = () => {
  document.getElementById('lead-modal').classList.remove('active');
  currentLeadId = null;
};

window.saveLeadStatus = async () => {
  if (!currentLeadId) return;
  const status = document.getElementById('lead-modal-status').value;
  await adminApi.updateLeadStatus(currentLeadId, status);
  closeLeadModal();
  load();
};

window.updateStatus = async (id, status) => {
  await adminApi.updateLeadStatus(id, status);
  load();
};

// Закрыть по клику на фон
document.getElementById('lead-modal').addEventListener('click', (e) => {
  if (e.target === document.getElementById('lead-modal')) closeLeadModal();
});

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentStatus = btn.dataset.status;
    load();
  });
});

load();
</script>
</body>
</html>
````

## File: admin/products.html
````html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Магазин — Админка</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="css/admin.css" />
</head>
<body>
<div class="admin-layout">
  <div class="sidebar" id="sidebar"></div>
  <div class="main-content">
    <div class="page-header" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
      <div>
        <div class="page-title">Магазин</div>
        <div class="page-subtitle">Товары ROMANSTORE</div>
      </div>
      <button class="btn-primary" style="width:auto;" onclick="openAddModal()">+ Добавить товар</button>
    </div>

    <div class="table-card">
      <div id="products-count" style="font-size:13px;color:#A89080;margin-bottom:16px;"></div>
      <div style="overflow-x:auto;">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Название</th>
              <th>Цена</th>
              <th>Категория</th>
              <th>Ссылка магазина</th>
              <th>Статус</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody id="products-tbody"></tbody>
        </table>
      </div>
    </div>
  </div>
</div>

<!-- Add/Edit Modal -->
<div class="modal-overlay" id="product-modal">
  <div class="modal">
    <button class="modal-close" onclick="closeModal()">✕</button>
    <div class="modal-title" id="modal-title">Добавить товар</div>
    <div id="modal-error" class="error-msg"></div>

    <input type="hidden" id="p-id" />

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
      <div class="form-group" style="grid-column:1/-1">
        <label class="form-label">Название *</label>
        <input class="form-input" id="p-name" placeholder="Крем от растяжек" />
      </div>
      <div class="form-group">
        <label class="form-label">Цена *</label>
        <input class="form-input" id="p-price" placeholder="от 890 ₽" />
      </div>
      <div class="form-group">
        <label class="form-label">Категория</label>
        <select class="form-input" id="p-category">
          <option value="Уход">Уход</option>
          <option value="Комфорт">Комфорт</option>
          <option value="Здоровье">Здоровье</option>
          <option value="Питание">Питание</option>
          <option value="Одежда">Одежда</option>
          <option value="Другое">Другое</option>
        </select>
      </div>
      <div class="form-group" style="grid-column:1/-1">
        <label class="form-label">Описание</label>
        <textarea class="form-input" id="p-desc" rows="2" placeholder="Краткое описание товара"></textarea>
      </div>
      <div class="form-group" style="grid-column:1/-1">
        <label class="form-label">URL фото товара</label>
        <input class="form-input" id="p-image" placeholder="https://..." />
      </div>
      <div class="form-group" style="grid-column:1/-1">
        <label class="form-label">Ссылка на товар в магазине</label>
        <input class="form-input" id="p-url" placeholder="https://romanstore.ru/product/..." />
      </div>
      <div class="form-group">
        <label class="form-label">Порядок сортировки</label>
        <input class="form-input" type="number" id="p-order" value="0" />
      </div>
    </div>

    <button class="btn-primary" style="margin-top:16px;" onclick="saveProduct()">Сохранить</button>
  </div>
</div>

<script type="module">
import { adminApi, guardAdmin, sidebarHTML } from './js/adminApi.js';
if (!guardAdmin()) throw new Error('not auth');
document.getElementById('sidebar').innerHTML = sidebarHTML('products');

async function load() {
  const data = await adminApi.getProducts();
  const products = data?.products || [];
  document.getElementById('products-count').textContent = `Всего: ${products.length}`;

  const tbody = document.getElementById('products-tbody');
  if (!products.length) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:#A89080;padding:32px;">Товаров пока нет</td></tr>';
    return;
  }

  tbody.innerHTML = products.map(p => `
    <tr>
      <td>${p.id}</td>
      <td>
        ${p.image_url ? `<img src="${p.image_url}" style="width:40px;height:40px;object-fit:cover;border-radius:8px;vertical-align:middle;margin-right:8px;">` : ''}
        <b>${p.name}</b>
        ${p.description ? `<div style="font-size:11px;color:#A89080;margin-top:2px;">${p.description.slice(0,60)}...</div>` : ''}
      </td>
      <td><b>${p.price}</b></td>
      <td>${p.category || '—'}</td>
      <td>${p.shop_url
        ? `<a href="${p.shop_url}" target="_blank" style="color:#C4A882;font-size:12px;">Ссылка ↗</a>`
        : '<span style="opacity:.4">нет</span>'}</td>
      <td>
        <span class="badge ${p.is_active ? 'badge-featured' : 'badge-standard'}">
          ${p.is_active ? 'Активен' : 'Скрыт'}
        </span>
      </td>
      <td style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn-edit" onclick='openEditModal(${JSON.stringify(p)})'>Ред.</button>
        <button class="btn-delete" onclick="deleteProduct(${p.id})">Удалить</button>
      </td>
    </tr>
  `).join('');
}

window.openAddModal = () => {
  document.getElementById('modal-title').textContent = 'Добавить товар';
  document.getElementById('product-modal').classList.add('active');
  document.getElementById('modal-error').textContent = '';
  document.getElementById('p-id').value = '';
  ['p-name','p-price','p-desc','p-image','p-url'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('p-order').value = '0';
  document.getElementById('p-category').value = 'Уход';
};

window.openEditModal = (p) => {
  document.getElementById('modal-title').textContent = 'Редактировать товар';
  document.getElementById('product-modal').classList.add('active');
  document.getElementById('modal-error').textContent = '';
  document.getElementById('p-id').value = p.id;
  document.getElementById('p-name').value = p.name || '';
  document.getElementById('p-price').value = p.price || '';
  document.getElementById('p-desc').value = p.description || '';
  document.getElementById('p-image').value = p.image_url || '';
  document.getElementById('p-url').value = p.shop_url || '';
  document.getElementById('p-order').value = p.sort_order || 0;
  document.getElementById('p-category').value = p.category || 'Уход';
};

window.closeModal = () => {
  document.getElementById('product-modal').classList.remove('active');
};

window.saveProduct = async () => {
  const name  = document.getElementById('p-name').value.trim();
  const price = document.getElementById('p-price').value.trim();
  if (!name || !price) {
    document.getElementById('modal-error').textContent = 'Название и цена обязательны';
    return;
  }
  const data = {
    name, price,
    description: document.getElementById('p-desc').value.trim() || null,
    image_url:   document.getElementById('p-image').value.trim() || null,
    shop_url:    document.getElementById('p-url').value.trim() || null,
    category:    document.getElementById('p-category').value,
    sort_order:  parseInt(document.getElementById('p-order').value) || 0,
    is_active: true,
  };
  const editId = document.getElementById('p-id').value;
  const res = editId
    ? await adminApi.updateProduct(editId, data)
    : await adminApi.createProduct(data);

  if (res?.product) { closeModal(); load(); }
  else document.getElementById('modal-error').textContent = res?.error || 'Ошибка';
};

window.deleteProduct = async (id) => {
  if (!confirm('Скрыть товар?')) return;
  await adminApi.deleteProduct(id);
  load();
};

load();
</script>
</body>
</html>
````

## File: admin/reviews.html
````html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Отзывы — Админка</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="css/admin.css" />
</head>
<body>
<div class="admin-layout">
  <div class="sidebar" id="sidebar"></div>
  <div class="main-content">
    <div class="page-header" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
      <div>
        <div class="page-title">Отзывы</div>
        <div class="page-subtitle">Управление отзывами на главной странице</div>
      </div>
      <button class="btn-primary" style="width:auto;" onclick="openAddModal()">+ Добавить отзыв</button>
    </div>

    <div class="table-card">
      <div id="reviews-count" style="font-size:13px;color:#A89080;margin-bottom:16px;"></div>
      <div style="overflow-x:auto;">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Автор</th>
              <th>Рейтинг</th>
              <th>Заголовок</th>
              <th>Врач</th>
              <th>Видимость</th>
              <th>Дата</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody id="reviews-tbody"></tbody>
        </table>
      </div>
    </div>
  </div>
</div>

<!-- Add Modal -->
<div class="modal-overlay" id="review-modal">
  <div class="modal">
    <button class="modal-close" onclick="closeModal()">✕</button>
    <div class="modal-title">Добавить отзыв</div>
    <div id="modal-error" class="error-msg"></div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
      <div class="form-group">
        <label class="form-label">Имя автора *</label>
        <input class="form-input" id="r-author" placeholder="Алина Г." />
      </div>
      <div class="form-group">
        <label class="form-label">Рейтинг</label>
        <select class="form-input" id="r-rating">
          <option value="5">⭐⭐⭐⭐⭐ (5)</option>
          <option value="4">⭐⭐⭐⭐ (4)</option>
          <option value="3">⭐⭐⭐ (3)</option>
        </select>
      </div>
      <div class="form-group" style="grid-column:1/-1">
        <label class="form-label">Заголовок</label>
        <input class="form-input" id="r-title" placeholder="Сопровождение нутрициолога" />
      </div>
      <div class="form-group" style="grid-column:1/-1">
        <label class="form-label">Текст отзыва *</label>
        <textarea class="form-input" id="r-text" rows="4" placeholder="Текст отзыва..."></textarea>
      </div>
      <div class="form-group" style="grid-column:1/-1">
        <label class="form-label">Прикрепить к врачу (необязательно)</label>
        <select class="form-input" id="r-doctor">
          <option value="">— без привязки —</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Показывать на сайте</label>
        <select class="form-input" id="r-visible">
          <option value="true">Да (видим)</option>
          <option value="false">Нет (скрыт)</option>
        </select>
      </div>
    </div>

    <button class="btn-primary" style="margin-top:16px;" onclick="saveReview()">Сохранить</button>
  </div>
</div>

<script type="module">
import { adminApi, guardAdmin, sidebarHTML } from './js/adminApi.js';
if (!guardAdmin()) throw new Error('not auth');
document.getElementById('sidebar').innerHTML = sidebarHTML('reviews');

let allDoctors = [];

async function load() {
  const [rData, dData] = await Promise.all([adminApi.getReviews(), adminApi.getDoctors()]);
  allDoctors = dData?.doctors || dData?.featured?.concat(dData?.standard || []) || [];

  // Populate doctor select
  const sel = document.getElementById('r-doctor');
  allDoctors.forEach(d => {
    const o = document.createElement('option');
    o.value = d.id;
    o.textContent = d.name + ' — ' + d.specialization;
    sel.appendChild(o);
  });

  const reviews = rData?.reviews || [];
  document.getElementById('reviews-count').textContent = `Всего: ${reviews.length}`;

  const tbody = document.getElementById('reviews-tbody');
  if (!reviews.length) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:#A89080;padding:32px;">Отзывов пока нет</td></tr>';
    return;
  }

  tbody.innerHTML = reviews.map(r => `
    <tr>
      <td>${r.id}</td>
      <td><b>${r.author_name}</b></td>
      <td>${'⭐'.repeat(Math.round(r.rating || 5))}</td>
      <td style="max-width:200px;">${r.title || '<span style="opacity:.5">—</span>'}</td>
      <td>${r.doctor_name || '<span style="opacity:.5">без врача</span>'}</td>
      <td>
        <span class="badge ${r.is_visible ? 'badge-featured' : 'badge-standard'}"
              style="cursor:pointer;" onclick="toggleVisibility(${r.id}, this)">
          ${r.is_visible ? 'Виден' : 'Скрыт'}
        </span>
      </td>
      <td>${new Date(r.created_at).toLocaleDateString('ru')}</td>
      <td>
        <button class="btn-delete" onclick="deleteReview(${r.id})">Удалить</button>
      </td>
    </tr>
  `).join('');
}

window.openAddModal = () => {
  document.getElementById('review-modal').classList.add('active');
  document.getElementById('modal-error').textContent = '';
  ['r-author','r-title','r-text'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('r-rating').value = '5';
  document.getElementById('r-visible').value = 'true';
  document.getElementById('r-doctor').value = '';
};

window.closeModal = () => {
  document.getElementById('review-modal').classList.remove('active');
};

window.saveReview = async () => {
  const author_name = document.getElementById('r-author').value.trim();
  const text = document.getElementById('r-text').value.trim();
  if (!author_name || !text) {
    document.getElementById('modal-error').textContent = 'Имя и текст обязательны';
    return;
  }
  const data = {
    author_name,
    rating: parseFloat(document.getElementById('r-rating').value),
    title: document.getElementById('r-title').value.trim() || null,
    text,
    doctor_id: document.getElementById('r-doctor').value || null,
    is_visible: document.getElementById('r-visible').value === 'true',
  };
  const res = await adminApi.createReview(data);
  if (res?.review) { closeModal(); load(); }
  else document.getElementById('modal-error').textContent = res?.error || 'Ошибка';
};

window.toggleVisibility = async (id, el) => {
  const res = await adminApi.toggleReviewVisibility(id);
  if (res?.review) {
    el.textContent = res.review.is_visible ? 'Виден' : 'Скрыт';
    el.className = `badge ${res.review.is_visible ? 'badge-featured' : 'badge-standard'}`;
    el.style.cursor = 'pointer';
  }
};

window.deleteReview = async (id) => {
  if (!confirm('Удалить отзыв?')) return;
  await adminApi.deleteReview(id);
  load();
};

load();
</script>
</body>
</html>
````

## File: backend/config/db.js
````javascript
import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const { Pool } = pg;

export const pool = new Pool({
  host:     process.env.DB_HOST     || 'localhost',
  port:     parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME     || 'romanstore_gid',
  user:     process.env.DB_USER     || 'postgres',
  password: process.env.DB_PASSWORD,
});

pool.on('error', (err) => {
  console.error('PostgreSQL error:', err);
});

export async function query(text, params) {
  const res = await pool.query(text, params);
  return res;
}
````

## File: backend/config/initDb.js
````javascript
import { pool } from './db.js';

async function init() {
  try {
    await pool.query('SELECT 1');
    console.log('✅ База данных подключена');
  } catch (err) {
    console.error('❌ Ошибка подключения к БД:', err.message);
  } finally {
    await pool.end();
  }
}

init();
````

## File: backend/config/logger.js
````javascript
import winston from 'winston';

export const logger = winston.createLogger({
  level: 'error',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.Console(),
  ],
});
````

## File: backend/controllers/adminController.js
````javascript
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

export const adminController = {
  login(req, res) {
    const { password } = req.body;
    if (password !== process.env.ADMIN_PASSWORD) {
      return res.status(401).json({ error: 'Неверный пароль' });
    }
    const token = jwt.sign(
      { role: 'admin' },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '7d' }
    );
    res.json({ token });
  },
};
````

## File: backend/controllers/articlesController.js
````javascript
import { query } from '../config/db.js';

export const articlesController = {

  async getAll(req, res) {
    try {
      const { limit = 50, tag, featured } = req.query;
      let sql = `SELECT * FROM articles WHERE is_active = TRUE`;
      const params = [];

      if (tag) {
        params.push(tag);
        sql += ` AND tag = $${params.length}`;
      }
      if (featured === 'true') {
        sql += ` AND is_featured = TRUE`;
      }

      sql += ` ORDER BY is_featured DESC, published_at DESC LIMIT $${params.length + 1}`;
      params.push(limit);

      const { rows } = await query(sql, params);

      // Разделяем: рекомендованные (is_featured=true) и обычные
      const featuredArticles = rows.filter(a => a.is_featured);
      const standardArticles = rows.filter(a => !a.is_featured);

      res.json({ articles: rows, featured: featuredArticles, standard: standardArticles });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  async getById(req, res) {
    try {
      const { rows } = await query(
        'SELECT * FROM articles WHERE id = $1 AND is_active = TRUE',
        [req.params.id]
      );
      if (!rows.length) return res.status(404).json({ error: 'Статья не найдена' });
      const article = rows[0];

      const { rows: doctors } = await query(
        `SELECT d.* FROM doctors d
         JOIN article_doctors ad ON d.id = ad.doctor_id
         WHERE ad.article_id = $1 AND d.is_active = TRUE`,
        [article.id]
      );
      res.json({ article: { ...article, doctors } });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  // ADMIN: создать
  async create(req, res) {
    try {
      const {
        title, subtitle, tag, excerpt, content, image_url,
        partner_name, partner_logo_url, is_featured
      } = req.body;
      if (!title) return res.status(400).json({ error: 'Заголовок обязателен' });

      const { rows } = await query(
        `INSERT INTO articles
           (title, subtitle, tag, excerpt, content, image_url, partner_name, partner_logo_url, is_featured)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
        [title, subtitle || null, tag || null, excerpt || null, content || null,
         image_url || null, partner_name || null, partner_logo_url || null, is_featured === true || is_featured === 'true']
      );
      res.json({ article: rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка создания статьи' });
    }
  },

  // ADMIN: обновить
  async update(req, res) {
    try {
      const {
        title, subtitle, tag, excerpt, content, image_url,
        partner_name, partner_logo_url, is_featured
      } = req.body;
      const { rows } = await query(
        `UPDATE articles
         SET title=$2, subtitle=$3, tag=$4, excerpt=$5, content=$6,
             image_url=$7, partner_name=$8, partner_logo_url=$9, is_featured=$10
         WHERE id=$1 RETURNING *`,
        [req.params.id, title, subtitle, tag, excerpt, content,
         image_url, partner_name, partner_logo_url, is_featured === true || is_featured === 'true']
      );
      res.json({ article: rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка обновления' });
    }
  },

  // ADMIN: удалить (мягкое)
  async remove(req, res) {
    try {
      await query('UPDATE articles SET is_active = FALSE WHERE id = $1', [req.params.id]);
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: 'Ошибка удаления' });
    }
  },
};
````

## File: backend/controllers/doctorsController.js
````javascript
import { query } from '../config/db.js';

export const doctorsController = {

  async getAll(req, res) {
    try {
      const { category, tier, limit = 100 } = req.query;

      let sql = `
        SELECT DISTINCT d.*,
          array_agg(DISTINCT dc.category_slug) FILTER (WHERE dc.category_slug IS NOT NULL) AS category_slugs
        FROM doctors d
        LEFT JOIN doctor_categories dc ON dc.doctor_id = d.id
        WHERE d.is_active = TRUE
          AND (d.active_until IS NULL OR d.active_until >= CURRENT_DATE)
      `;
      const params = [];

      if (category) {
        params.push(category);
        sql += ` AND (d.category_slug = $${params.length} OR dc.category_slug = $${params.length})`;
      }
      if (tier) {
        params.push(tier);
        sql += ` AND d.tier = $${params.length}`;
      }

      sql += ` GROUP BY d.id ORDER BY d.tier DESC, d.sort_order DESC, d.created_at DESC`;
      sql += ` LIMIT $${params.length + 1}`;
      params.push(limit);

      const { rows } = await query(sql, params);
      res.json({
        doctors:  rows,
        featured: rows.filter(d => d.tier === 'featured'),
        standard: rows.filter(d => d.tier !== 'featured'),
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  async getById(req, res) {
    try {
      const { rows } = await query(
        `SELECT d.*,
           array_agg(DISTINCT dc.category_slug) FILTER (WHERE dc.category_slug IS NOT NULL) AS category_slugs
         FROM doctors d
         LEFT JOIN doctor_categories dc ON dc.doctor_id = d.id
         WHERE d.id = $1
         GROUP BY d.id`,
        [req.params.id]
      );
      if (!rows.length) return res.status(404).json({ error: 'Врач не найден' });
      const doctor = rows[0];
      const { rows: reviews } = await query(
        'SELECT * FROM reviews WHERE doctor_id = $1 AND is_visible = TRUE ORDER BY created_at DESC',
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
        name, specialization, degree, experience, photo_url, about, helps,
        diagnostics, experience_detail, education, price,
        category_slugs, tier, active_until
      } = req.body;

      if (!name || !specialization) {
        return res.status(400).json({ error: 'Имя и специализация обязательны' });
      }

      // Первая категория идёт в старое поле для совместимости
      const primarySlug = Array.isArray(category_slugs) ? category_slugs[0] : category_slugs;

      const { rows } = await query(
        `INSERT INTO doctors
           (name, specialization, degree, experience, photo_url, about, helps,
            diagnostics, experience_detail, education, price, category_slug, tier, active_until)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14) RETURNING *`,
        [name, specialization, degree || null, experience || null, photo_url || null,
         about || null, helps || null, diagnostics || null, experience_detail || null,
         education || null, price || null, primarySlug || null,
         tier || 'standard', active_until || null]
      );

      const doctor = rows[0];

      // Добавляем все категории в таблицу связей
      if (Array.isArray(category_slugs) && category_slugs.length) {
        for (const slug of category_slugs) {
          await query(
            `INSERT INTO doctor_categories (doctor_id, category_slug)
             VALUES ($1, $2) ON CONFLICT DO NOTHING`,
            [doctor.id, slug]
          );
        }
      }

      res.json({ doctor });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка создания врача' });
    }
  },

  async update(req, res) {
    try {
      const {
        name, specialization, degree, experience, photo_url, about, helps,
        diagnostics, experience_detail, education, price,
        category_slugs, tier, active_until, is_active
      } = req.body;

      const primarySlug = Array.isArray(category_slugs) ? category_slugs[0] : category_slugs;

      const { rows } = await query(
        `UPDATE doctors SET
           name=$2, specialization=$3, degree=$4, experience=$5, photo_url=$6,
           about=$7, helps=$8, diagnostics=$9, experience_detail=$10, education=$11,
           price=$12, category_slug=$13, tier=$14, active_until=$15, is_active=$16,
           updated_at=NOW()
         WHERE id=$1 RETURNING *`,
        [req.params.id, name, specialization, degree, experience, photo_url,
         about, helps, diagnostics, experience_detail, education, price,
         primarySlug, tier || 'standard', active_until || null, is_active !== false]
      );

      // Обновляем категории — удаляем старые, вставляем новые
      if (Array.isArray(category_slugs)) {
        await query('DELETE FROM doctor_categories WHERE doctor_id = $1', [req.params.id]);
        for (const slug of category_slugs) {
          await query(
            `INSERT INTO doctor_categories (doctor_id, category_slug)
             VALUES ($1, $2) ON CONFLICT DO NOTHING`,
            [req.params.id, slug]
          );
        }
      }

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
````

## File: backend/controllers/leadsController.js
````javascript
import { query } from '../config/db.js';
import { sendTelegramMessage, formatLeadMessage } from '../services/telegram.js';

export const leadsController = {
  // СОЗДАНИЕ ЗАЯВКИ
  async create(req, res) {
    try {
      const {
        first_name, last_name, contact, doctor_id, doctor_name, type, 
        quiz_stage, quiz_categories
      } = req.body;

      if (!contact) return res.status(400).json({ error: 'Контакт обязателен' });

      const { rows } = await query(
        `INSERT INTO leads
           (first_name, last_name, contact, doctor_id, doctor_name, type, quiz_stage, quiz_categories)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
        [
          first_name || null, 
          last_name || null, 
          contact, 
          doctor_id || null, 
          doctor_name || null, 
          type || 'book', 
          quiz_stage || null, 
          quiz_categories || null
        ]
      );

      const lead = rows[0];
      // Отправка в телеграм (не блокирует ответ сайта)
      sendTelegramMessage(formatLeadMessage(lead)).catch(() => {});
      
      res.json({ success: true, lead });
    } catch (err) {
      console.error('Ошибка в create lead:', err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  // ПОЛУЧЕНИЕ ВСЕХ (ДЛЯ АДМИНКИ)
  async getAll(req, res) {
    try {
      const { status } = req.query;
      
      // SQL запрос с JOIN, чтобы вытащить имя врача из таблицы doctors
      let sql = `
        SELECT 
          l.*, 
          d.name as db_doctor_name 
        FROM leads l 
        LEFT JOIN doctors d ON l.doctor_id = d.id
      `;
      
      const params = [];
      if (status) {
        params.push(status);
        sql += ` WHERE l.status = $1`;
      }
      sql += ` ORDER BY l.created_at DESC`;
      
      const { rows } = await query(sql, params);
      res.json({ leads: rows });
    } catch (err) {
      console.error('Ошибка в getAll leads:', err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  // ИЗМЕНЕНИЕ СТАТУСА (Именно эту функцию ищет роут PATCH)
  async updateStatus(req, res) {
    try {
      const { status } = req.body;
      const { id } = req.params;
      
      const allowed = ['new', 'processed', 'closed'];
      if (!allowed.includes(status)) {
        return res.status(400).json({ error: 'Неверный статус' });
      }

      const { rows } = await query(
        `UPDATE leads SET status = $2 WHERE id = $1 RETURNING *`,
        [id, status]
      );
      
      if (rows.length === 0) {
        return res.status(404).json({ error: 'Заявка не найдена' });
      }

      res.json({ success: true, lead: rows[0] });
    } catch (err) {
      console.error('Ошибка в updateStatus:', err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  }
};


// import { query } from '../config/db.js';
// import { sendTelegramMessage, formatLeadMessage } from '../services/telegram.js';

// export const leadsController = {

//   async create(req, res) {
//     try {
//       const {
//         first_name, last_name, contact_method, contact,
//         question, doctor_id, doctor_name, type,
//         quiz_stage, quiz_categories
//       } = req.body;

//       if (!contact) return res.status(400).json({ error: 'Контакт обязателен' });

//       const { rows } = await query(
//         `INSERT INTO leads
//            (first_name, last_name, contact_method, contact, question,
//             doctor_id, doctor_name, type, quiz_stage, quiz_categories)
//          VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
//         [first_name || null, last_name || null, contact_method || null, contact,
//          question || null, doctor_id || null, doctor_name || null,
//          type || 'book', quiz_stage || null, quiz_categories || null]
//       );

//       const lead = rows[0];

//       // Уведомление в Telegram (не блокирует ответ)
//       sendTelegramMessage(formatLeadMessage(lead)).catch(() => {});

//       res.json({ success: true, lead });
//     } catch (err) {
//       console.error(err);
//       res.status(500).json({ error: 'Ошибка создания заявки' });
//     }
//   },

//   // ADMIN: все лиды
//   async getAll(req, res) {
//     try {
//       const { status } = req.query;
//       let sql = `SELECT * FROM leads`;
//       const params = [];
//       if (status) { params.push(status); sql += ` WHERE status = $1`; }
//       sql += ` ORDER BY created_at DESC`;
//       const { rows } = await query(sql, params);
//       res.json({ leads: rows });
//     } catch (err) {
//       console.error(err);
//       res.status(500).json({ error: 'Ошибка сервера' });
//     }
//   },

//   // ADMIN: изменить статус
//   async updateStatus(req, res) {
//     try {
//       const { status } = req.body;
//       const allowed = ['new', 'processed', 'closed'];
//       if (!allowed.includes(status)) return res.status(400).json({ error: 'Неверный статус' });
//       const { rows } = await query(
//         `UPDATE leads SET status = $2 WHERE id = $1 RETURNING *`,
//         [req.params.id, status]
//       );
//       res.json({ lead: rows[0] });
//     } catch (err) {
//       res.status(500).json({ error: 'Ошибка обновления' });
//     }
//   },

  

  
// };
````

## File: backend/controllers/productsController.js
````javascript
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
        [name, description || null, price, image_url || null, shop_url || null, category || null]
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
        [req.params.id, name, description, price, image_url, shop_url, category,
         is_active !== false, sort_order || 0]
      );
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
````

## File: backend/controllers/quizController.js
````javascript
import { query } from '../config/db.js';

/**
 * ЛОГИКА ПОДБОРА ВРАЧЕЙ
 *
 * Принцип: Stage = широкое ядро, Concern = расширяет выдачу.
 * Featured-врачи всегда наверху (монетизация).
 * Матчинг идёт по таблице doctor_categories (многие ко многим).
 *
 * ── Этапы (вопрос 1) ──────────────────────────────────────────
 * planning   → планирование беременности / ЭКО
 * pregnancy  → беременность и роды
 * motherhood → материнство / после родов
 *
 * ── Что важно сейчас (вопрос 2) ──────────────────────────────
 * health       → здоровье / обследование
 * doctor       → найти врача / наблюдение
 * nutrition    → питание и витамины
 * psychology   → психологическое состояние
 * recovery     → восстановление после родов
 * breastfeed   → грудное вскармливание
 * planning_eco → планирование / ЭКО
 *
 * ── Кнопки на /specialists.html ───────────────────────────────
 * planning | pregnancy | recovery | psychology |
 * nutrition | breastfeeding | child | plastic | other
 */

// ── Этап → широкий пул категорий ─────────────────────────────
const STAGE_MAP = {
  planning: [
    'gynecology',
    'reproductive_endocrinology',
    'fertility_specialist',
    'planning',
    'andrology',
    'genetics',
    'endocrinology',
    'nutrition',
    'psychology',
    'sexology',
    'hematology',
    'functional_medicine',
  ],
  pregnancy: [
    'gynecology',
    'pregnancy',
    'doula',
    'obstetrics',
    'fetal_medicine',
    'ultrasound',
    'nutrition',
    'psychology',
    'endocrinology',
    'physiotherapy',
    'osteopathy',
    'pelvic_floor',
    'lactation_prep',
    'childbirth_education',
  ],
  motherhood: [
    'pediatrics',
    'breastfeeding',
    'lactation_consultant',
    'child_sleep',
    'nutrition',
    'psychology',
    'pelvic_floor',
    'recovery',
    'physiotherapy',
    'osteopathy',
    'postpartum_support',
    'speech_therapy',
    'pediatric_neurology',
  ],
};

// ── Ответ вопроса 2 → дополнительные категории ───────────────
const CATEGORY_MAP = {
  health: [
    'gynecology',
    'obstetrics',
    'endocrinology',
    'pediatrics',
    'genetics',
  ],
  doctor: [
    'gynecology',
    'obstetrics',
    'doula',
    'fetal_medicine',
  ],
  nutrition: [
    'nutrition',
    'functional_medicine',
  ],
  psychology: [
    'psychology',
    'sexology',
    'postpartum_support',
  ],
  recovery: [
    'recovery',
    'physiotherapy',
    'osteopathy',
    'pelvic_floor',
    'plastic',
  ],
  breastfeed: [
    'breastfeeding',
    'lactation_consultant',
    'pediatrics',
  ],
  planning_eco: [
    'planning',
    'reproductive_endocrinology',
    'fertility_specialist',
    'gynecology',
    'andrology',
    'genetics',
  ],
};

// ── Кнопки-категории на /specialists.html ─────────────────────
const BUTTON_MAP = {
  planning: [
    'gynecology',
    'planning',
    'reproductive_endocrinology',
    'fertility_specialist',
    'andrology',
  ],
  pregnancy: [
    'gynecology',
    'pregnancy',
    'doula',
    'obstetrics',
  ],
  recovery: [
    'recovery',
    'pelvic_floor',
    'physiotherapy',
    'osteopathy',
    'plastic',
  ],
  psychology: [
    'psychology',
    'sexology',
    'postpartum_support',
  ],
  nutrition: [
    'nutrition',
    'functional_medicine',
  ],
  breastfeeding: [
    'breastfeeding',
    'lactation_consultant',
    'pediatrics',
  ],
  child: [
    'pediatrics',
    'pediatric_neurology',
    'speech_therapy',
    'child_sleep',
  ],
  plastic: [
    'plastic',
    'recovery',
  ],
  other: [], // все активные врачи
};

export const quizController = {
  async match(req, res) {
    try {
      const { stage, categories, buttonCategory } = req.body;

      let allCats = [];

      if (buttonCategory) {
        // Режим 1: кнопка-категория на /specialists
        allCats = BUTTON_MAP[buttonCategory] || [];
      } else {
        // Режим 2: опросник — объединяем этап + ответы вопроса 2
        const stageCats = STAGE_MAP[stage] || [];
        const userCats  = (categories || []).flatMap(c => CATEGORY_MAP[c] || []);
        allCats = [...new Set([...stageCats, ...userCats])];
      }

      let sql, params;

      if (allCats.length) {
        // Каждый параметр один раз — без дублирования
        const ph = allCats.map((_, i) => `$${i + 1}`).join(',');

                sql = `
                  SELECT d.*,
                    array_agg(DISTINCT dc2.category_slug)
                      FILTER (WHERE dc2.category_slug IS NOT NULL) AS category_slugs
                  FROM doctors d
                  LEFT JOIN doctor_categories dc  ON dc.doctor_id  = d.id
                  LEFT JOIN doctor_categories dc2 ON dc2.doctor_id = d.id
                  WHERE d.is_active = TRUE
                    AND (d.active_until IS NULL OR d.active_until >= CURRENT_DATE)
                    AND (
                      dc.category_slug IN (${ph})
                      OR d.category_slug IN (${ph})
                    )
                  GROUP BY d.id
                  ORDER BY
                    CASE WHEN d.tier = 'featured' THEN 0 ELSE 1 END,
                    d.sort_order DESC,
                    d.created_at DESC
                `;

        params = allCats;
      } else {
        // other — все активные врачи
        sql = `
          SELECT * FROM doctors
          WHERE is_active = TRUE
            AND (active_until IS NULL OR active_until >= CURRENT_DATE)
          ORDER BY
            CASE WHEN tier = 'featured' THEN 0 ELSE 1 END,
            sort_order DESC,
            created_at DESC
          LIMIT 50
        `;
        params = [];
      }

      const { rows } = await query(sql, params);

      res.json({
        featured:          rows.filter(d => d.tier === 'featured'),
        standard:          rows.filter(d => d.tier !== 'featured'),
        all:               rows,
        matchedCategories: allCats,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка подбора' });
    }
  },
};
````

## File: backend/controllers/reviewsController.js
````javascript
import { query } from '../config/db.js';

export const reviewsController = {

  // Публичный: для главной страницы (только видимые, любые врачи)
  async getPublic(req, res) {
    try {
      const { rows } = await query(
        `SELECT r.*, d.name AS doctor_name, d.specialization AS doctor_spec
         FROM reviews r
         LEFT JOIN doctors d ON d.id = r.doctor_id
         WHERE r.is_visible = TRUE
         ORDER BY r.created_at DESC
         LIMIT 20`
      );
      res.json({ reviews: rows });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  // Админ: все отзывы
  async getAll(req, res) {
    try {
      const { rows } = await query(
        `SELECT r.*, d.name AS doctor_name
         FROM reviews r
         LEFT JOIN doctors d ON d.id = r.doctor_id
         ORDER BY r.created_at DESC`
      );
      res.json({ reviews: rows });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  // Админ: создать отзыв
  async create(req, res) {
    try {
      const { doctor_id, author_name, rating, title, text, is_visible } = req.body;
      if (!author_name || !text) return res.status(400).json({ error: 'Имя и текст обязательны' });
      const { rows } = await query(
        `INSERT INTO reviews (doctor_id, author_name, rating, title, text, is_visible)
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
        [doctor_id || null, author_name, rating || 5.0, title || null, text, is_visible !== false]
      );
      res.json({ review: rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Ошибка создания отзыва' });
    }
  },

  // Админ: скрыть/показать отзыв
  async toggleVisibility(req, res) {
    try {
      const { rows } = await query(
        `UPDATE reviews SET is_visible = NOT is_visible WHERE id = $1 RETURNING *`,
        [req.params.id]
      );
      res.json({ review: rows[0] });
    } catch (err) {
      res.status(500).json({ error: 'Ошибка обновления' });
    }
  },

  // Админ: удалить отзыв
  async remove(req, res) {
    try {
      await query('DELETE FROM reviews WHERE id = $1', [req.params.id]);
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: 'Ошибка удаления' });
    }
  },
};
````

## File: backend/middleware/adminAuth.js
````javascript
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

export function adminAuth(req, res, next) {
  const auth = req.headers['authorization'];
  if (!auth || !auth.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Нет доступа' });
  }
  const token = auth.slice(7);
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    if (payload.role !== 'admin') throw new Error();
    req.admin = payload;
    next();
  } catch {
    res.status(401).json({ error: 'Токен недействителен' });
  }
}
````

## File: backend/routes/index.js
````javascript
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
````

## File: backend/services/telegram.js
````javascript
/**
 * Telegram-уведомления
 *
 * Как подключить:
 * 1. Откройте Telegram и найдите @BotFather
 * 2. Напишите /newbot → придумайте имя → получите токен вида 7123456789:AAFxxx...
 * 3. Напишите вашему боту хотя бы одно сообщение (иначе он не сможет вам писать)
 * 4. Узнайте ваш chat_id: перейдите на https://api.telegram.org/bot<ВАШ_ТОКЕН>/getUpdates
 *    Найдите в ответе: "chat":{"id":123456789} — это и есть ваш TELEGRAM_CHAT_ID
 * 5. Вставьте оба значения в файл .env
 */

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID   = process.env.TELEGRAM_CHAT_ID;

export async function sendTelegramMessage(text) {
  if (!BOT_TOKEN || !CHAT_ID) {
    console.log('[Telegram] Не настроен — сообщение не отправлено');
    return;
  }
  try {
    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text,
        parse_mode: 'HTML',
      }),
    });
    if (!res.ok) {
      const err = await res.json();
      console.error('[Telegram] Ошибка:', err.description);
    }
  } catch (err) {
    console.error('[Telegram] Не удалось отправить:', err.message);
  }
}

export function formatLeadMessage(lead) {
  const method = { phone: '📞 Телефон', telegram: '✈️ Telegram', whatsapp: '💬 WhatsApp' };
  const type   = { book: '📅 Запись к врачу', question: '❓ Вопрос', feedback: '📝 Отзыв' };

  return `
🌸 <b>Новая заявка — ROMANSTORE ГИД</b>

<b>Тип:</b> ${type[lead.type] || lead.type}
<b>Имя:</b> ${[lead.first_name, lead.last_name].filter(Boolean).join(' ') || '—'}
<b>Контакт:</b> ${method[lead.contact_method] || lead.contact_method || '—'}: <code>${lead.contact}</code>
${lead.doctor_name ? `<b>Врач:</b> ${lead.doctor_name}` : ''}
${lead.question ? `<b>Вопрос:</b> ${lead.question}` : ''}
${lead.quiz_stage ? `<b>Этап (опросник):</b> ${lead.quiz_stage}` : ''}
  `.trim();
}
````

## File: backend/server.js
````javascript
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import routes from './routes/index.js';
import { pool } from './config/db.js';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app  = express();
const PORT = process.env.PORT || 3000;

// ── Безопасность ────────────────────────────────────────────────
// contentSecurityPolicy отключаем — он блокирует inline scripts в admin
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false,
}));

// CORS — разрешаем локальную разработку
app.use(cors({
  origin: '*',
  credentials: true,
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 200,
  message: { error: 'Слишком много запросов, подождите минуту' },
  standardHeaders: true,
  legacyHeaders: false,
});
const leadsLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  message: { error: 'Подождите перед следующей отправкой' },
});

app.use('/api', limiter);
app.use('/api/leads', leadsLimiter);

app.use(express.json({ limit: '1mb' }));

// ── API ─────────────────────────────────────────────────────────
app.use('/api', routes);

// ── Админка ─────────────────────────────────────────────────────
app.use('/admin-panel', express.static(path.join(__dirname, '../admin')));

// ── Фронтенд ────────────────────────────────────────────────────
app.use(express.static(path.join(__dirname, '../frontend')));

// ── Умный fallback — не ломает навигацию ────────────────────────
app.get('*', (req, res) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ error: 'Not found' });
  }
  const htmlPath = path.join(
    __dirname, '../frontend',
    req.path.endsWith('.html') ? req.path : req.path + '.html'
  );
  res.sendFile(htmlPath, (err) => {
    if (err) res.sendFile(path.join(__dirname, '../frontend/index.html'));
  });
});

// ── Запуск ──────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🌸 ROMANSTORE — ГИД запущен!`);
  console.log(`   Сайт:    http://localhost:${PORT}`);
  console.log(`   Админка: http://localhost:${PORT}/admin-panel`);
  console.log(`   API:     http://localhost:${PORT}/api\n`);
});

process.on('SIGTERM', () => { pool.end(() => process.exit(0)); });
process.on('uncaughtException',  (err) => console.error('Ошибка:', err));
process.on('unhandledRejection', (err) => console.error('Promise:', err));
````

## File: database/schema.sql
````sql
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
````

## File: frontend/assets/icons/Arrowbrown.svg
````xml
<svg width="20" height="15" viewBox="0 0 20 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1 6.36395C0.447715 6.36395 0 6.81167 0 7.36395C0 7.91624 0.447715 8.36395 1 8.36395V7.36395V6.36395ZM19.7071 8.07106C20.0976 7.68054 20.0976 7.04737 19.7071 6.65685L13.3431 0.292885C12.9526 -0.0976396 12.3195 -0.0976396 11.9289 0.292885C11.5384 0.683409 11.5384 1.31657 11.9289 1.7071L17.5858 7.36395L11.9289 13.0208C11.5384 13.4113 11.5384 14.0445 11.9289 14.435C12.3195 14.8255 12.9526 14.8255 13.3431 14.435L19.7071 8.07106ZM1 7.36395V8.36395H19V7.36395V6.36395H1V7.36395Z" fill="#3D2B1F"/>
</svg>
````

## File: frontend/assets/icons/Arrowwhite.svg
````xml
<svg width="20" height="15" viewBox="0 0 20 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1 6.36395C0.447715 6.36395 0 6.81167 0 7.36395C0 7.91624 0.447715 8.36395 1 8.36395V7.36395V6.36395ZM19.7071 8.07106C20.0976 7.68054 20.0976 7.04737 19.7071 6.65685L13.3431 0.292885C12.9526 -0.0976396 12.3195 -0.0976396 11.9289 0.292885C11.5384 0.683409 11.5384 1.31657 11.9289 1.7071L17.5858 7.36395L11.9289 13.0208C11.5384 13.4113 11.5384 14.0445 11.9289 14.435C12.3195 14.8255 12.9526 14.8255 13.3431 14.435L19.7071 8.07106ZM1 7.36395V8.36395H19V7.36395V6.36395H1V7.36395Z" fill="white"/>
</svg>
````

## File: frontend/assets/icons/icon-community.svg
````xml
<svg width="35" height="35" viewBox="0 0 35 35" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.5 30.8455V29.1996C0.5 27.1439 1.6614 25.2648 3.5 24.3455M3.5 24.3455V22.6114M3.5 24.3455V28.3455M3.5 24.3455C4.68519 25.2343 6.31481 25.2343 7.5 24.3455M7.5 24.3455L9 25.3455M7.5 24.3455V22.8455M7.5 22.8455L8.17794 22.1675C8.39125 21.9542 8.56878 21.7079 8.70369 21.4381C8.89855 21.0484 9 20.6186 9 20.1829V18.8455M7.5 22.8455C6.19679 23.1713 4.82574 23.098 3.56467 22.6352L3.5 22.6114M2 18.8455V17.6067C2 17.1103 2.14693 16.6251 2.42229 16.212C2.79219 15.6572 3.36736 15.272 4.02126 15.1412L4.62035 15.0214C5.19955 14.9055 5.79725 14.9198 6.37028 15.063L6.81401 15.174C7.26288 15.2862 7.67283 15.5183 8 15.8455C8.32717 16.1726 8.55928 16.5826 8.6715 17.0315L8.87873 17.8604C8.95927 18.1826 9 18.5134 9 18.8455M2 18.8455V19.3826C2 20.6273 2.54882 21.8087 3.5 22.6114M2 18.8455L2.78959 18.3717C3.84238 17.74 5.15762 17.74 6.21041 18.3717C6.72708 18.6817 7.31828 18.8455 7.92081 18.8455H9M3.5 28.3455H4.43934C5.02513 28.3455 5.5 28.8203 5.5 29.4061C5.5 29.6874 5.38825 29.9572 5.18934 30.1561L4.5 30.8455M3.5 28.3455H3.06066C2.47487 28.3455 2 28.8203 2 29.4061C2 29.6874 2.11175 29.9572 2.31066 30.1561L3 30.8455M7 34.3455C7 30.6468 9.02031 27.2435 12.2674 25.4723L12.5 25.3455M12.5 25.3455L12.7231 25.5016C15.6287 27.5355 19.4587 27.6702 22.5 25.8455M12.5 25.3455V29.8455M12.5 25.3455C13.7257 24.7326 14.5 23.4798 14.5 22.1094V21.5955M14.5 21.5955L12.8287 19.2975C12.6109 18.9979 12.4404 18.6666 12.3233 18.3152L11.6815 16.3899C11.5731 16.0648 11.2688 15.8455 10.9261 15.8455C10.6599 15.8455 10.4113 15.7124 10.2636 15.4909L9.84597 14.8644C9.63203 14.5435 9.60645 14.1326 9.77893 13.7876C9.91925 13.507 10.1752 13.3017 10.4796 13.2256L11.4853 12.9741C11.812 12.8925 12.0867 12.6721 12.2373 12.3709C12.4023 12.0408 12.7154 11.8096 13.0795 11.7489L14.9747 11.433C15.3239 11.3748 15.6658 11.2791 15.9945 11.1477L17.7481 10.4462C17.9157 10.3792 18.0778 10.2988 18.2327 10.2058L19.496 9.44786C20.0861 9.09383 20.8413 9.18681 21.3279 9.67338C21.4419 9.78735 21.5367 9.91896 21.6088 10.0631L21.8477 10.5409C21.9491 10.7437 22.036 10.9534 22.1077 11.1685L22.4188 12.1019C22.4722 12.2621 22.5621 12.4076 22.6815 12.527C22.8854 12.7309 23.162 12.8455 23.4504 12.8455H24.5M14.5 21.5955C15.1491 22.0823 15.9386 22.3455 16.75 22.3455H18.25C19.0614 22.3455 19.8509 22.0823 20.5 21.5955M24.5 12.8455L25.1129 13.4584C25.3608 13.7062 25.5 14.0424 25.5 14.3929V14.4119C25.5 14.9694 25.1433 15.4644 24.6144 15.6407C24.2276 15.7696 23.9241 16.0731 23.7952 16.4598L23.5622 17.1588C23.5208 17.2831 23.4706 17.4043 23.412 17.5215L22.5 19.3455L22.1934 19.8054C21.7345 20.4938 21.1618 21.0991 20.5 21.5955M24.5 12.8455V10.3455V8.70323C24.5 7.82189 24.2141 6.96432 23.6853 6.25924C23.2371 5.66158 22.6331 5.1987 21.9395 4.92125L21.75 4.84546M28 34.3455C28 30.6915 25.8265 27.3575 22.5 25.8455M22.5 25.8455V30.8455M22.5 25.8455C21.241 24.9012 20.5 23.4192 20.5 21.8455V21.5955M10 10.8455L10.1641 9.8611C10.3825 8.55017 11.0052 7.34028 11.9449 6.40053C12.3136 6.03187 12.7261 5.70982 13.1731 5.44159L13.75 5.09546M13.75 5.09546L13.9378 4.98279C14.6407 4.56104 15.4109 4.26328 16.2147 4.10252C17.0645 3.93256 17.9381 3.91848 18.7929 4.06095L19.3871 4.15997C20.1269 4.28327 20.8512 4.48595 21.5476 4.7645L21.75 4.84546M13.75 5.09546L13.6916 4.57012C13.5705 3.48003 13.9515 2.39399 14.727 1.61844C15.231 1.11442 15.873 0.770864 16.5719 0.631073L16.8415 0.577169C17.5975 0.425965 18.3811 0.497916 19.097 0.784254C20.0008 1.14577 20.7405 1.82638 21.1758 2.69702L21.2166 2.77864C21.4045 3.15441 21.5351 3.55615 21.6042 3.97056L21.75 4.84546M22.5 30.8455L21.624 31.4294C21.2342 31.6893 21 32.1269 21 32.5955C21 33.064 21.2342 33.5016 21.624 33.7615L21.6679 33.7908C22.1718 34.1267 22.8282 34.1267 23.3321 33.7908L23.376 33.7615C23.7658 33.5016 24 33.064 24 32.5955C24 32.1269 23.7658 31.6893 23.376 31.4294L22.5 30.8455ZM12.5 29.8455L10.9165 30.1094C10.0639 30.2515 9.38789 30.906 9.21837 31.7536C9.08195 32.4357 9.29546 33.1409 9.78735 33.6328L10.5 34.3455M12.5 29.8455L13.8438 30.0694C14.7995 30.2287 15.5 31.0556 15.5 32.0245C15.5 32.5501 15.2912 33.0543 14.9195 33.426L14 34.3455M34.5 30.8455V29.1996C34.5 27.1439 33.3386 25.2648 31.5 24.3455M31.5 24.3455V24.1917C31.5 23.3024 31.6697 22.4212 32 21.5955M31.5 24.3455L31.1971 24.5727C30.2233 25.303 28.8607 25.2062 28 24.3455M31.5 24.3455V28.3455M27.5 21.8455L28.1441 22.2749C28.6966 22.6432 29.3621 22.8031 30.0217 22.7259C30.6549 22.6518 31.2438 22.3638 31.6909 21.9095L32 21.5955M27.5 21.8455L28 24.3455M27.5 21.8455C26.8509 21.1963 26.4298 20.3542 26.3 19.4455L26.1931 18.6968C26.0715 17.8461 26.3576 16.9878 26.9653 16.3802C27.3152 16.0303 27.7536 15.7821 28.2336 15.662L28.5512 15.5827C29.1741 15.4269 29.8259 15.4269 30.4488 15.5827L30.7664 15.662C31.2464 15.7821 31.6848 16.0303 32.0347 16.3802C32.6424 16.9878 32.9285 17.8461 32.8069 18.6968L32.6275 19.9531C32.5436 20.5406 32.3292 21.1017 32 21.5955M28 24.3455L26.5 24.8455M31.5 28.3455L31.2724 28.4593C30.8292 28.6809 30.6164 29.1946 30.7731 29.6647C30.9086 30.0712 31.2891 30.3455 31.7176 30.3455H31.882C32.2607 30.3455 32.607 30.1315 32.7764 29.7927C32.9172 29.5111 32.9172 29.1798 32.7764 28.8982C32.607 28.5595 32.2607 28.3455 31.882 28.3455H31.5Z" stroke="black" stroke-linecap="round"/>
<path d="M15 14.8455V15.8455" stroke="black" stroke-linecap="round"/>
<path d="M16 18.8455C16.9083 19.451 18.0917 19.451 19 18.8455" stroke="black" stroke-linecap="round"/>
<path d="M20 14.8455V15.8455" stroke="black" stroke-linecap="round"/>
</svg>
````

## File: frontend/assets/icons/icon-family.svg
````xml
<svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M11.5 34.6621V29.2072C11.5 28.2603 12.035 27.3946 12.882 26.9711L15.8292 25.4975C16.1374 25.3434 16.5 25.5675 16.5 25.9121M21 25.1621L20.8775 25.5297C20.6399 26.2426 20.0804 26.802 19.3675 27.0396C19.1241 27.1207 18.8692 27.1621 18.6126 27.1621H18.5261C18.1801 27.1621 17.8389 27.0815 17.5294 26.9268C17.1825 26.7533 16.8868 26.4924 16.6717 26.1696L16.5 25.9121M21 25.1621L23.9569 26.8048C24.9093 27.334 25.5 28.3378 25.5 29.4273V34.6621M21 25.1621V23.1621M21 23.1621L21.4962 22.4179C21.8247 21.9251 22 21.3461 22 20.7538V20.0314C22 19.7861 21.9699 19.5418 21.9104 19.3038L21.875 19.1621M21 23.1621L19.9122 23.8148C19.0326 24.3425 17.9444 24.3843 17.027 23.9256L16.5 23.6621M15 19.6621L15.9009 18.7612C15.9666 18.6956 16.0212 18.6198 16.0627 18.5368C16.2949 18.0723 16.8816 17.9165 17.3137 18.2046L17.5477 18.3606C17.8331 18.5508 18.1903 18.5987 18.5157 18.4902L19.5 18.1621L20 18.0371C20.8284 17.83 21.6679 18.3337 21.875 19.1621M15 19.6621V20.6621C15 21.3112 15.2105 21.9428 15.6 22.4621L16.5 23.6621M15 19.6621L14.5008 19.1629C14.1715 18.8336 13.9233 18.4321 13.776 17.9902L13.654 17.624C13.552 17.3181 13.5 16.9977 13.5 16.6753V16.5704C13.5 15.9782 13.6753 15.3991 14.0038 14.9063L14.0581 14.825C14.3477 14.3906 14.7456 14.0393 15.2126 13.8058L15.8666 13.4788C16.2831 13.2705 16.7425 13.1621 17.2082 13.1621H18.0132C18.3356 13.1621 18.656 13.2141 18.9619 13.3161L20 13.6621L21.1893 14.0586C21.3883 14.1249 21.6054 14.1094 21.7929 14.0157C22.1834 13.8204 22.6583 13.9787 22.8536 14.3692L23 14.6621C23.6056 15.5704 23.6056 16.7538 23 17.6621L21.875 19.1621M16.5 23.6621V24.6621V25.9121" stroke="black" stroke-linecap="round"/>
<path d="M0.5 29.1621V24.6399C0.5 23.821 0.966683 23.0737 1.7025 22.7144L4.2215 21.4842C4.482 21.3569 4.78571 21.5466 4.78571 21.8365M8.64286 21.2086L8.54577 21.4931C8.33709 22.1046 7.85273 22.5822 7.23836 22.7822C7.03312 22.849 6.81862 22.883 6.60277 22.883H6.51607C6.2235 22.883 5.93478 22.8163 5.67189 22.6879C5.37198 22.5415 5.11535 22.3195 4.9272 22.0438L4.78571 21.8365M8.64286 21.2086L12.5 23.3016M8.64286 21.2086V19.5342M8.64286 19.5342L8.97785 19.0434C9.31803 18.545 9.5 17.9556 9.5 17.3522V16.9818C9.5 16.7309 9.46852 16.481 9.40631 16.2379L9.39286 16.1854M8.64286 19.5342L7.88788 19.9767C7.02101 20.4847 5.95737 20.525 5.05452 20.0841L4.78571 19.9528M3.5 16.604L4.27078 15.8511C4.32797 15.7953 4.37572 15.7305 4.41216 15.6593C4.61187 15.2692 5.10542 15.1377 5.4727 15.3769L5.68433 15.5147C5.92913 15.6741 6.2329 15.7142 6.51066 15.6238L7.35714 15.3482L7.81213 15.2371C8.50987 15.0667 9.21476 15.4896 9.39286 16.1854M3.5 16.604V17.2595C3.5 17.9202 3.71814 18.5625 4.12055 19.0865L4.78571 19.9528M3.5 16.604L3.15475 16.2667C2.81821 15.938 2.56369 15.5348 2.41175 15.0896L2.35608 14.9264C2.26219 14.6513 2.21429 14.3626 2.21429 14.0719C2.21429 13.5398 2.3753 13.0192 2.67529 12.5797C2.93461 12.1998 3.28878 11.8932 3.70211 11.6913L4.16263 11.4664C4.57261 11.2662 5.02287 11.1621 5.47913 11.1621H6.02393C6.33934 11.1621 6.65277 11.2118 6.95268 11.3095L7.78571 11.5807L8.8066 11.9131C8.97646 11.9684 9.16117 11.9555 9.32169 11.8771C9.65869 11.7125 10.0654 11.8481 10.2363 12.1819L10.3571 12.4179C10.8741 13.1753 10.8741 14.1721 10.3571 14.9296L9.39286 16.1854M4.78571 19.9528V20.79V21.8365" stroke="black" stroke-linecap="round"/>
<path d="M23.5 23.1755L27.2118 21.3238C27.4756 21.1922 27.7857 21.3841 27.7857 21.6789M31.6429 21.0375L31.5386 21.3496C31.3344 21.9607 30.8545 22.44 30.2431 22.6433C30.0348 22.7126 29.8167 22.7479 29.5971 22.7479H29.5218C29.2256 22.7479 28.9335 22.6791 28.6684 22.5469C28.3708 22.3984 28.1171 22.1749 27.9323 21.8983L27.7857 21.6789M31.6429 21.0375L33.9544 22.3188C34.9082 22.8475 35.5 23.8521 35.5 24.9427V29.1621M31.6429 21.0375V19.327M31.6429 19.327L31.8794 18.9534C32.1833 18.4734 32.3447 17.9169 32.3447 17.3487V16.3338V16.2644C32.3447 16.1963 32.3387 16.1284 32.3268 16.0614L32.228 15.5049C32.1479 15.054 31.6691 14.795 31.2479 14.9748C31.022 15.0712 30.7622 15.0443 30.5609 14.9036L30.0011 14.5124C29.6749 14.2844 29.2866 14.1621 28.8886 14.1621H28.7516C28.3375 14.1621 27.9333 14.2893 27.5939 14.5266C27.053 14.9046 26.7308 15.523 26.7308 16.1829V16.3338V17.2876C26.7308 17.8939 26.9145 18.4861 27.2578 18.9859L27.7857 19.7546M31.6429 19.327L30.9098 19.7659C30.0315 20.2917 28.9457 20.3333 28.0297 19.8763L27.7857 19.7546M27.7857 19.7546V20.6099V21.6789" stroke="black" stroke-linecap="round"/>
<path d="M13.5 13.1621V12.9562C13.5 12.3027 13.857 11.7014 14.4307 11.3885L16.5584 10.2281C16.7896 10.102 17.0714 10.2693 17.0714 10.5326M20.2857 9.94828L20.1748 10.3112C20.0198 10.8185 19.6314 11.225 19.1328 11.4063C18.9513 11.4723 18.7584 11.5065 18.5653 11.5065H18.5398C18.2794 11.5065 18.023 11.4411 17.7943 11.3164C17.5547 11.1857 17.3536 10.9944 17.2113 10.7615L17.0714 10.5326M20.2857 9.94828L22.4172 11.2399C23.0894 11.6473 23.5 12.3761 23.5 13.1621M20.2857 9.94828V8.39005M20.2857 8.39005L20.5597 7.9417C20.8477 7.47064 21 6.92926 21 6.37719V6.00256C21 5.77701 20.9746 5.55219 20.9242 5.33234L20.9107 5.27361L20.6556 4.00336C20.6112 3.78231 20.2857 3.81467 20.2857 4.04014C20.2857 4.08211 20.2716 4.12286 20.2456 4.15581L20.0426 4.41308C19.8554 4.65041 19.5809 4.80293 19.2805 4.8366L19.2059 4.84497C18.9774 4.87057 18.7462 4.83566 18.5355 4.74373L17.7141 4.38534C17.316 4.21164 16.8556 4.26186 16.5043 4.51732C16.1875 4.74773 16 5.11585 16 5.50762V5.66316V6.28951C16 6.89645 16.1841 7.48913 16.528 7.98926L17.0714 8.77961M20.2857 8.39005L19.8616 8.66765C19.0232 9.2163 17.951 9.25932 17.0714 8.77961M17.0714 8.77961V9.55872V10.5326" stroke="black" stroke-linecap="round"/>
<path d="M25.5 15.4904V19.6807C25.5 19.9466 25.7155 20.1621 25.9814 20.1621H32.7209C33.121 20.1621 33.4467 19.8402 33.4512 19.4401L33.4953 15.5523C33.4984 15.2745 33.4629 14.9976 33.3899 14.7295L33.2175 14.0966C33.0762 13.5784 32.7984 13.1075 32.4131 12.7333L32.083 12.4126C31.8156 12.153 31.4989 11.9497 31.1516 11.8148C30.0709 11.395 28.8721 11.3949 27.7914 11.8148C27.4441 11.9497 27.1274 12.153 26.86 12.4127L26.5639 12.7003C26.1571 13.0953 25.8707 13.5975 25.7377 14.1486L25.5837 14.7866C25.5281 15.0171 25.5 15.2533 25.5 15.4904Z" stroke="black" stroke-linecap="round"/>
<path d="M14.5 4.4904V8.68072C14.5 8.94658 14.7155 9.16211 14.9814 9.16211H21.7209C22.121 9.16211 22.4467 8.84016 22.4512 8.44007L22.4953 4.55225C22.4984 4.27446 22.4629 3.99757 22.3899 3.72953L22.2175 3.09664C22.0762 2.57838 21.7984 2.10753 21.4131 1.73329L21.083 1.41265C20.8156 1.15303 20.4989 0.949721 20.1516 0.814781C19.0709 0.39495 17.8721 0.39495 16.7914 0.814781C16.4441 0.949721 16.1274 1.15303 15.86 1.41265L15.5639 1.70031C15.1571 2.09532 14.8707 2.59749 14.7377 3.14862L14.5837 3.78663C14.5281 4.01709 14.5 4.25333 14.5 4.4904Z" stroke="black" stroke-linecap="round"/>
</svg>
````

## File: frontend/assets/icons/icon-hands.svg
````xml
<svg width="44" height="28" viewBox="0 0 44 28" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M7.1258 15.4863L6.93908 16.126C6.56558 17.4058 5.39237 18.2855 4.05923 18.2855H3.75C2.09315 18.2855 0.75 16.9424 0.75 15.2855V3.7515C0.75 1.8456 2.50405 0.422825 4.36895 0.816044L8.07951 1.59843C9.16389 1.82707 9.87893 2.86532 9.70588 3.95996M7.1258 15.4863L8.77941 9.82042L9.70588 3.95996M7.1258 15.4863L18.6618 26.0995C19.786 26.9884 21.4523 26.3666 21.7194 24.9586L21.75 24.7972M21.75 24.7972L18.6618 21.5414M21.75 24.7972L23.0879 25.5024C24.2872 26.1346 25.7607 25.4652 26.0735 24.146M26.0735 24.146L22.3676 20.239M26.0735 24.146C27.2971 25.1135 29.1081 24.6131 29.6614 23.1547L29.7794 22.8437M29.7794 22.8437L25.4559 18.2855M29.7794 22.8437L30.7736 23.3677C31.6189 23.8133 32.6635 23.5647 33.2175 22.786C33.7351 22.0585 33.6788 21.0693 33.082 20.4052L32.3475 19.5879M18.0441 3.95996L15.3847 7.88519C15.1052 8.29764 14.9559 8.78439 14.9559 9.28259V9.92097C14.9559 10.9443 15.7855 11.7739 16.8088 11.7739H17.3725C18.1956 11.7739 18.9826 11.4357 19.5491 10.8385L20.5147 9.82042C21.1871 9.11155 22.3156 9.10894 22.9913 9.8147L32.3475 19.5879M18.0441 3.95996H14.3382H9.70588M18.0441 3.95996L20.3191 2.76076C20.4493 2.6921 20.5844 2.63312 20.7234 2.5843L21.4989 2.31177C22.065 2.11282 22.6778 2.08822 23.2581 2.24116L24.8382 2.65763L26.6912 3.30879L31.5907 5.37495C32.4009 5.7166 33.0204 6.39646 33.2854 7.23481L34.7206 11.7739M34.7206 11.7739L32.9843 7.38079C32.2862 5.61442 33.3845 3.65208 35.2552 3.32339L39.2308 2.62482C41.0672 2.30215 42.75 3.71505 42.75 5.57956V16.5879C42.75 18.2447 41.4069 19.5879 39.75 19.5879H39.24C38.0203 19.5879 36.9412 18.7973 36.5735 17.6344M34.7206 11.7739L36.5735 17.6344M36.5735 17.6344L32.3475 19.5879" stroke="black" stroke-width="1.5" stroke-linecap="round"/>
</svg>
````

## File: frontend/assets/icons/icon-reviews.svg
````xml
<svg width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M14.4355 4.14273H1.49188C1.3074 4.14273 1.12658 4.19417 0.969735 4.29128C0.677702 4.4721 0.5 4.79113 0.5 5.1346V20.6635C0.5 21.041 0.712561 21.3863 1.04958 21.5563L1.15851 21.6113C1.2982 21.6818 1.45247 21.7185 1.60893 21.7185H6.46774C7.02003 21.7185 7.46774 22.1662 7.46774 22.7185V24.9804C7.46774 25.8064 8.41249 26.2763 9.07117 25.7778L14.1678 21.9211C14.3415 21.7896 14.5534 21.7185 14.7712 21.7185H22.2928C22.5596 21.7185 22.8153 21.6119 23.0031 21.4224L23.2909 21.132C23.4765 20.9448 23.5806 20.6918 23.5806 20.4281V11.173M7.03226 10.7336H17.4839M7.03226 15.1276H13.129M24.013 2.73667H24.815C25.7412 2.73667 26.1697 3.88716 25.4691 4.49304L24.7124 5.14746C24.4069 5.41173 24.2903 5.83391 24.4171 6.21752L24.7446 7.2089C25.0389 8.09966 24.0552 8.86885 23.2616 8.36845L22.3895 7.81849C22.0636 7.61297 21.6486 7.61297 21.3227 7.81849L20.4506 8.36846C19.6571 8.86885 18.6734 8.09966 18.9677 7.2089L19.2801 6.2633C19.4143 5.85703 19.2752 5.41039 18.934 5.1522L18.1172 4.53408C17.3526 3.95549 17.7618 2.73667 18.7206 2.73667H19.6992C20.1417 2.73667 20.5316 2.44583 20.6578 2.02166L20.8976 1.21499C21.1811 0.261657 22.5312 0.261657 22.8147 1.21499L23.0545 2.02166C23.1806 2.44583 23.5705 2.73667 24.013 2.73667Z" stroke="black" stroke-linecap="round"/>
</svg>
````

## File: frontend/css/scss/_components.scss
````scss
// ============================================
// COMPONENTS — переиспользуемые блоки
// ============================================

// --- Кнопки ---

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: $sp-8;
  padding: $sp-14 $sp-28;
  border-radius: $r-full;
  font-size: $fs-14;
  font-weight: $fw-semibold;
  font-family: $font;
  transition: all $tr;
  cursor: pointer;
  text-align: center;
  border: none;

  &--primary {
    background: $c-primary;
    color: $c-white;
    box-shadow: $shadow-sm;
    &:hover {
      background: $c-primary-dark;
      transform: translateY(-1px);
      box-shadow: $shadow-md;
    }
  }

  &--secondary {
    background: rgba(255, 255, 255, 0.7);
    color: $c-text;
    border: 1px solid $c-border;
    &:hover { background: rgba(255, 255, 255, 0.95); }
  }

  &--outline {
    background: transparent;
    color: $c-white;
    border: 1.5px solid rgba(255, 255, 255, 0.6);
    &:hover { background: rgba(255, 255, 255, 0.15); }
  }

  &--full { width: 100%; }

  &--sm {
    padding: $sp-8 18px;
    font-size: $fs-11;
  }
}

// --- Стеклянная карточка (базовый класс) ---

.card {
  @include glass(0.85, $r-xl);
  padding: $sp-20;
}

// --- Маркиза ---

.marquee-wrapper {
  overflow: hidden;
  position: relative;
  padding: $sp-12 0;

  
}

.marquee-track {
  display: flex;
  gap: $sp-32;
  animation: marquee 20s linear infinite;
  width: max-content;
  margin: 30px 0;
  &:hover { animation-play-state: paused; }
}

@keyframes marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}

.marquee-item {
  @include flex-center;
  gap: $sp-8;
  background: rgba(255, 255, 255, 0.7);
  border-radius: $r-md;
  padding: $sp-10 $sp-20;
  font-size: $fs-13;
  font-weight: $fw-semibold;
  color: $c-text;
  white-space: nowrap;
  border: 1px solid $c-border;

  img { height: 24px; width: auto; }
}

// --- Аккордеон ---

.accordion-item {
  border-bottom: 1px solid $c-border;
  &:last-child { border-bottom: none; }
}

.accordion-toggle {
  width: 100%;
  @include flex-between;
  padding: $sp-14 0;
  font-size: $fs-14;
  font-weight: $fw-semibold;
  color: $c-text;
  cursor: pointer;
  background: none;
  border: none;
}

.accordion-icon {
  font-size: $fs-18;
  color: $c-text-muted;
  transition: transform $tr;
  .accordion-item.open & { transform: rotate(180deg); }
}

.accordion-content {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.35s ease;
  .accordion-item.open & { max-height: 500px; }

  &__inner {
    padding-bottom: $sp-14;
    font-size: $fs-13;
    color: $c-text-light;
    line-height: $lh-loose;
  }
}

// --- Формы ---

.form-group { margin-bottom: $sp-14; }

.form-label {
  display: block;
  font-size: $fs-11;
  font-weight: $fw-semibold;
  color: $c-text;
  margin-bottom: 6px;
}

%form-field {
  width: 100%;
  background: rgba(255, 255, 255, 0.8);
  border: 1.5px solid $c-border;
  border-radius: $r-lg;
  padding: $sp-14 $sp-16;
  font-size: $fs-14;
  font-family: $font;
  color: $c-text;
  transition: border-color $tr;

  &:focus { border-color: $c-primary; }
  &::placeholder { color: $c-text-muted; }
}

.form-input  { @extend %form-field; }
.form-select { @extend %form-field; appearance: none; cursor: pointer; }

.form-checkbox {
  display: flex;
  align-items: flex-start;
  gap: $sp-10;
  margin-bottom: $sp-20;

  input {
    width: 18px; height: 18px;
    margin-top: 2px;
    flex-shrink: 0;
    accent-color: $c-primary;
  }

  label {
    font-size: $fs-10;
    color: $c-text-light;
    line-height: $lh-base;
    a { color: $c-primary; text-decoration: underline; }
  }
}

// --- Модальное окно ---

.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: 1000;
  display: flex;
  align-items: flex-end;
  opacity: 0;
  pointer-events: none;
  transition: opacity $tr-mid;

  &.open { opacity: 1; pointer-events: all; }
  @include md { align-items: center; }
}

.modal {
  width: 100%;
  background: $c-bg;
  background-image: url('../assets/images/bg-texture.png');
  background-size: cover;
  border-radius: $r-xl $r-xl 0 0;
  padding: $sp-28 $px-mobile $sp-48;
  transform: translateY(100%);
  transition: transform $tr-mid;
  max-height: 90vh;
  overflow-y: auto;

  .modal-overlay.open & { transform: translateY(0); }

  @include md {
    max-width: 500px;
    margin: 0 auto $sp-40;
    border-radius: $r-xl;
    transform: translateY(20px);
    .modal-overlay.open & { transform: translateY(0); }
  }

  &__handle {
    width: 40px; height: 4px;
    background: rgba(139, 111, 94, 0.25);
    border-radius: 2px;
    margin: 0 auto $sp-20;
  }

  // Заголовок и подзаголовок берут стили из типографики через миксины
  &__title {
    @include t-h3;
    color: $c-text;
    margin-bottom: 6px;
  }

  &__sub {
    @include t-subtitle;
  }

  &__success {
    display: none;
    text-align: center;
    padding: $sp-32 0;
    &.show { display: block; }

    &-icon  { font-size: 48px; margin-bottom: $sp-16; }
    &-title { @include t-h3; color: $c-text; margin-bottom: $sp-8; }
    &-text  { @include t-subtitle; }
  }
}

// --- CTA-блок (тёмный) ---

.quiz-cta-block {
  margin: $sp-24 $px-mobile;
  background: $c-primary-dark;
  border-radius: $r-xl;
  padding: $sp-28 $sp-24;
  text-align: center;
  color: $c-white;

  @include md { margin: $sp-24 $px-tablet; }
  @include lg { margin: $sp-24 $px-desktop; }

  &__title {
    font-size: $fs-18;
    font-weight: $fw-bold;
    margin-bottom: $sp-16;
    color: $c-white;
  }

  &__sub {
    font-size: $fs-11;
    color: rgba(255, 255, 255, 0.7);
    margin-bottom: $sp-20;
    line-height: $lh-base;
  }
}

// --- Fade-in анимация ---

.fade-in {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s ease, transform 0.6s ease;

  &.visible { opacity: 1; transform: translateY(0); }

  @for $i from 1 through 6 {
    &:nth-child(#{$i}) { transition-delay: #{$i * 0.05}s; }
  }
}
````

## File: frontend/css/scss/_layout.scss
````scss
// ============================================
// LAYOUT
// ============================================
body {
  background-color: $c-bg;
  background-image: url('../assets/images/bg-texture.png');
  background-size: cover;
  background-attachment: fixed;

  @media (max-width: 768px) {
    background-attachment: scroll;
  }
  background-position: center;
}
.page-wrapper {
  min-height: 100vh;
  position: relative;
  

  &::before {
    content: '';
    position: fixed;
    inset: 0;
    background: rgba(245, 237, 227, 0.55);
    pointer-events: none;
    z-index: 0;
  }
}

.page-content {
  position: relative;
  z-index: 1;
}

.container {
  width: 100%;
  max-width: 390px;
  margin: 0 auto;
  padding: 0 $px-mobile;
  @include md { max-width: 720px; }
  @include lg { max-width: 960px; }
}

// --- Header ---

.header-wrapper {
  background-image: url('../assets/images/header-bg.jpg');
  background-color: #0E0907;
    background-size: 500px auto;
  background-position: center;
  background-repeat: no-repeat;

  @include md {
    background-color: #0E0907;
    background-size: 500px auto;
  }
  @include lg {
    background-color: #0E0907;
    background-size: 700px auto;
    
  }
}

.header {
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(12px);
  border-bottom: 1px solid $c-border;
  padding: $sp-20 ($px-mobile + 10px);
  @include flex-center;
  gap: ($sp-48 * 1.5);

  @include md { padding: $sp-20 $px-tablet; gap: ($sp-48 * 5);}
  @include lg { padding: $sp-20 $px-desktop; gap: ($sp-48 * 8);}

  &__btn {
    display: flex;
    align-items: center;
    gap: $sp-8;
    background: none;
    border: 1px solid $c-white;
    border-radius: $r-full;
    padding: $sp-10 $sp-16;
    font-size: $fs-16;
    font-weight: $fw-medium;
    color: $c-white;
    transition: background $tr;
    white-space: nowrap;

    &:hover { background: rgba(255, 255, 255, 0.15); }

    img { width: 16px; height: 16px; }
  }
}

// --- Footer ---

.footer {
  background: $c-primary-dark;
  color: rgba(255, 255, 255, 0.85);
  padding: $sp-32 $px-mobile $sp-24;
  margin: 40px 0 0;

  @include md {
    padding: $sp-48 $px-tablet $sp-32;
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: $sp-32;
  }

  @include lg { padding: 60px $px-desktop $sp-40; }

  &__logo {
    font-size: $fs-13;
    font-weight: $fw-semibold;
    color: $c-white;
    margin-bottom: $sp-16;
  }

  &__links {
    display: flex;
    flex-direction: column;
    gap: $sp-8;
    margin-bottom: $sp-20;
  }

  &__link {
    font-size: $fs-11;
    color: rgba(255, 255, 255, 0.7);
    transition: color $tr;
    &:hover { color: $c-white; }
  }

  &__social-title {
    font-size: $fs-11;
    font-weight: $fw-semibold;
    color: rgba(255, 255, 255, 0.9);
    margin-bottom: $sp-8;
    margin-top: $sp-4;
  }

  &__disclaimer {
    font-size: $fs-10;
    color: rgba(255, 255, 255, 0.45);
    line-height: $lh-base;
    margin-top: $sp-20;
    padding-top: $sp-16;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    @include md { grid-column: 1 / -1; }
  }

  &__copy {
    font-size: $fs-11;
    color: rgba(255, 255, 255, 0.4);
    margin-top: $sp-16;
    text-align: center;
    @include md { grid-column: 1 / -1; }
  }
}
````

## File: frontend/css/scss/_mixins.scss
````scss
// ============================================
// MIXINS
// ============================================

// Медиа
@mixin md { @media (min-width: #{$bp-md}) { @content; } }
@mixin lg { @media (min-width: #{$bp-lg}) { @content; } }

// Скрыть скроллбар
@mixin no-scrollbar {
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar { display: none; }
}

// Горизонтальный слайдер — используется много раз
@mixin slider {
  margin-top: $sp-36;
  margin-bottom: $sp-28;
  display: flex;
  gap: $sp-12;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding-left: $px-mobile;
  padding-bottom: $sp-8;
  @include no-scrollbar;
  & > :first-child {
    margin-left: $px-mobile;
  }
}

// Стеклянная карточка
@mixin glass($opacity: 0.85, $radius: $r-xl) {
  background: rgba(255, 255, 255, $opacity);
  border-radius: $radius;
  backdrop-filter: blur(8px);
  box-shadow: $shadow-sm;
}

// Горизонтальный padding с адаптивом
@mixin px {
  padding-left: $px-mobile;
  padding-right: $px-mobile;
  @include md { padding-left: $px-tablet;  padding-right: $px-tablet; }
  @include lg { padding-left: $px-desktop; padding-right: $px-desktop; }
}

// Flex по центру
@mixin flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

// Flex space-between
@mixin flex-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

// Круглый аватар
@mixin avatar($size) {
  width: $size;
  height: $size;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}

// Обрезка текста
@mixin clamp($n) {
  display: -webkit-box;
  -webkit-line-clamp: $n;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

// Тег (маленький бейдж)
@mixin tag {
  display: inline-block;
  font-size: $fs-10;
  font-weight: $fw-semibold;
  color: $c-primary;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  background: rgba(139, 111, 94, 0.1);
  padding: 3px $sp-10;
  border-radius: $r-full;
}
````

## File: frontend/css/scss/_pages.scss
````scss
// ============================================
// PAGES — стили всех секций и страниц
// ============================================

// ---- ГЛАВНАЯ ----

.hero {
  padding: $sp-48 $px-mobile $sp-36;
  margin: 110px 0 $sp-32;
  gap: $sp-10;
  text-align: left;

  @include md {
    padding: 60px $px-tablet $sp-48;
    // display: grid;
    // grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: $sp-48;
  }

  @include lg { padding: $sp-40 ($px-desktop + 40px) 60px; }

  &__btns {
    display: flex;
    flex-direction: column;
    gap: $sp-12;
    @include md { flex-direction: row; }
  }
  
  .hero_logo {
    margin: $sp-20 0 90px;
  }
  h1 {
    color: $c-white;
    margin-top: $fs-32; 
    text-align: left;
    font-weight: $fw-regular;
    font-size: $fs-24;

  }
  p {
    text-align: left;
  }
}

.trust {
  padding: $sp-20 0;
  // @include md { @include px; }
  h2 {
    padding: 0 ($px-mobile + $sp-10);
  }
  p {
    padding: 0 ($px-mobile + $sp-10);
  }
}

.choose {
  padding: $sp-36 30px;
  @include md { padding-left: ($px-tablet + 30px);  padding-right: ($px-tablet + 30px); }
  @include lg { padding-left: ($px-desktop + 40px); padding-right: ($px-desktop + 40px); }

  &__cards {
    display: flex;
    flex-direction: column;
    gap: $sp-40;
    @include md { display: grid; grid-template-columns: 1fr 1fr; gap: $sp-32; }
  }

  &__card {
    @include glass(0.7, $r-lg);
    border: 1px solid $c-border;
    padding: $sp-20;
    @include flex-between;
    cursor: pointer;
    transition: all $tr;

    &:hover {
      background: rgba(255, 255, 255, 0.95);
      transform: translateY(-2px);
      box-shadow: $shadow-md;
    }

    &-text {
      font-size: 15px;
      font-weight: $fw-semibold;
      color: $c-text;
    }

    &-sub {
      font-size: $fs-11;
      color: $c-text-muted;
      margin-top: $sp-4;
    }

    &-arrow {
      font-size: $fs-18;
      color: $c-primary;
      img { width: 20px; }
    }
  }
}

// Общий паттерн: секция со слайдером
// Используется для reviews, articles-preview, featured-doctors
%section-with-slider {
  padding-top: $sp-36;
  padding-bottom: $sp-36;
}

.reviews {
  @extend %section-with-slider;

  &__header {
    padding: 0 $px-mobile;
    @include md { padding: 0 $px-tablet; }
    @include lg { padding: 0 $px-desktop; }
  }

  &__slider {
    @include slider;
    padding: 0 $px-mobile;
    @include md { padding: 0 $px-tablet; }
    @include lg { padding: 0 $px-desktop; }
    
  }

  &__cta {
    padding: $sp-16 $px-mobile 0;
    text-align: center;
  }
}

.review-card {
  width: 300px;
  @include glass(0.85, $r-lg);
  padding: $sp-20;
  scroll-snap-align: start;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  .review-card:first-of-type {
  margin-left: $px-mobile;
}

  &__top {
    display: flex;
    align-items: center;
    gap: $sp-10;
    margin-bottom: $sp-12;
  }

  &__avatar {
    @include avatar(40px);
    @include flex-center;
    background: $c-accent;
    font-size: $fs-14;
    font-weight: $fw-bold;
    color: $c-white;
  }

  &__author { font-size: $fs-13; font-weight: $fw-semibold; color: $c-text; }

  &__rating {
    display: flex;
    align-items: center;
    gap: $sp-4;
    font-size: $fs-11;
    color: $c-text-muted;
  }

  &__stars { color: #E8B84B; font-size: $fs-11; }

  &__title {
    font-size: $fs-14;
    font-weight: $fw-semibold;
    color: $c-text;
    margin-bottom: $sp-8;
    line-height: $lh-normal;
  }

  &__text {
    font-size: $fs-11;
    color: $c-text-light;
    line-height: $lh-base;
    @include clamp(3);
    margin-bottom: $sp-20;
  }

  &__doctor {
    display: flex;
    align-items: center;
    gap: $sp-8;
    padding-top: $sp-12;
    border-top: 1px solid $c-border;

    &-avatar { @include avatar(32px); background: $c-bg-dark; }
    &-name   { font-size: $fs-10; font-weight: $fw-semibold; color: $c-text; }
    &-spec   { font-size: $fs-10; color: $c-text-muted; }

    margin-top: auto;     // 🔥 толкает вниз // 🔥 центр
    margin-bottom: $sp-20;
    
  }
  &__read-more {
    margin-left: auto;
    margin-right: auto;
    padding: 8px 20px;
    background: transparent;
    border: 1.5px solid var(--color-primary);
    color: var(--color-primary);
    border-radius: 100px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
    white-space: nowrap;
    margin-top: auto;     // 🔥 толкает вниз // 🔥 центр
    margin-bottom: 5px;

    &:hover {
      background: var(--color-primary);
      color: white;
    }
  }
}

.shop {
  @extend %section-with-slider;
  margin: 30px 0;
  padding: 50px 0;
  background: linear-gradient(135deg, #C4A882, #8B6F5E);


  &__header {
    padding: 0 $px-mobile;
    margin-bottom: $sp-20;

    @include md { padding: 0 $px-tablet; }
    @include lg { padding: 0 $px-desktop; }
  }
  &__title {
    color: $c-white
  }
  &__sub {
    color: $c-white
  }

  &__slider {
    @include slider;
    padding: 0 $px-mobile;

    @include md { padding: 0 $px-tablet; }
    @include lg { padding: 0 $px-desktop; }
  }

  &__cta {
    padding: 0 $px-mobile;
    text-align: center;
    margin-top: $sp-20;
    
  }

  
}

.shop-card {
  width: 300px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: $r-lg;
  overflow: hidden;
  scroll-snap-align: start;
  flex-shrink: 0;
  box-shadow: $shadow-sm;
  display: flex;
  flex-direction: column;

  &__img  { width: 100%; height: 160px; object-fit: cover; background: $c-bg-dark; }
  &__body { padding: $sp-12; }
  &__name { font-size: $fs-13; font-weight: $fw-semibold; color: $c-text; margin-bottom: $sp-4; }
  &__price { font-size: $fs-11; color: $c-text-light; margin-top: auto; margin-bottom: 5px;}
}

.stats {
  padding: $sp-36 $px-mobile;
  background: rgba(255, 255, 255, 0.4);
  backdrop-filter: blur(8px);
  @include md { padding-left: $px-tablet;  padding-right: $px-tablet; }
  @include lg { padding-left: $px-desktop; padding-right: $px-desktop; }

  &__grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: $sp-16;
    @include md { grid-template-columns: repeat(4, 1fr); }
  }
}

.stat-item {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: $sp-4;
  margin-bottom: $sp-10;

  &__icon   { width: 55px; height: 55px; margin: 5px;}
  &__number { font-size: $fs-24; font-weight: $fw-medium; color: $c-text; margin: 0; padding: 0;}
  &__label  { font-size: $fs-18; color: $c-text; text-align: center; margin: 0; padding: 0;}
}

.team {
  padding: $sp-48 ($px-mobile + $sp-20) $sp-20;
  @include md { padding-left: $px-tablet;  padding-right: $px-tablet; }
  @include lg { padding-left: $px-desktop; padding-right: $px-desktop; }

  &__members {
    display: flex;
    justify-content: space-around;
    overflow-x: auto;
    padding-bottom: $sp-4;
    @include no-scrollbar;
  }
}

.team-member {
  text-align: center;
  flex-shrink: 0;
  width: 100px;
  margin: 10px;
  &__photo { @include avatar(100px); background: $c-accent; margin: 0 auto $sp-8;}
  &__name  { font-size: $fs-16; font-weight: $fw-semibold; color: $c-text; margin: $sp-10;}
  &__role  { font-size: $fs-11; color: $c-text-muted; margin-top: 2px; }
}

.cta-bottom {
  padding: $sp-40 $px-mobile;
  text-align: center;
  @include md { padding-left: $px-tablet;  padding-right: $px-tablet; }
  @include lg { padding-left: $px-desktop; padding-right: $px-desktop; }

  &__btns { display: flex; flex-direction: column; gap: $sp-12; }
}

.articles-preview {
  @extend %section-with-slider;

  &__header {
    padding: 0 $px-mobile;
    margin-bottom: $sp-20;
    @include md { padding: 0 $px-tablet; }
    @include lg { padding: 0 $px-desktop; }
  }

  &__slider {
    @include slider;
    padding: 0 $px-mobile;
    @include md { padding: 0 $px-tablet; }
    @include lg { padding: 0 $px-desktop; }
  }
}

.article-card-small {
  width: 360px;
  background: rgba(255, 255, 255, 0.85);
  border-radius: $r-lg;
  overflow: hidden;
  scroll-snap-align: start;
  flex-shrink: 0;
  box-shadow: $shadow-sm;
  cursor: pointer;
  transition: transform $tr;

  display: flex;              // 🔥 добавили
  flex-direction: column;     // 🔥 добавили

  &:hover { transform: translateY(-2px); }

  &__img {
    width: 100%;
    height: 130px;
    object-fit: cover;
    background: $c-accent;
  }

  &__body {
    padding: $sp-12;
    display: flex;            // 🔥 добавили
    flex-direction: column;   // 🔥 добавили
    flex: 1;                  // 🔥 чтобы тянулся
  }

  &__tag { @include t-eyebrow; }

  &__title {
    font-size: $fs-13;
    font-weight: $fw-semibold;
    color: $c-text;
    line-height: $lh-normal;
    margin-bottom: $sp-14;
    @include clamp(2);
  }

  &__btn {
    font-size: $fs-13;
    font-weight: $fw-semibold;
    color: $c-primary;
    border: 1px solid $c-primary;
    border-radius: $r-full;
    padding: 5px $sp-20;

    margin-top: auto;     // 🔥 толкает вниз
    margin-left: auto;
    margin-right: auto;   // 🔥 центр
    margin-bottom: 10px;  // 🔥 отступ снизу
  }
}

// ---- СТРАНИЦА СПЕЦИАЛИСТОВ ----

.specialists-hero {
  padding: $sp-32 $px-mobile $sp-24;
  margin-bottom: 50px;
  @include md { padding-left: $px-tablet;  padding-right: $px-tablet; }
  @include lg { padding-left: $px-desktop; padding-right: $px-desktop; }
}

.categories-list {
  padding: $sp-20 $px-mobile;
  display: flex;
  flex-direction: column;
  gap: $sp-10;

  @include md { padding: $sp-20 $px-tablet;  display: grid; grid-template-columns: 1fr 1fr; }
  @include lg { padding: $sp-20 $px-desktop; grid-template-columns: repeat(3, 1fr); }
}

.category-item {
  display: flex;
  background: rgba(255, 255, 255, 0.75);
  border: 1px solid $c-border;
  border-radius: $r-full;
  padding: $sp-16 $sp-24;
  font-size: $fs-14;
  font-weight: $fw-medium;
  color: $c-text;
  cursor: pointer;
  transition: all $tr;
  justify-content: center;
  text-align: center;
  align-items: center;
  @include md { height: 78.8px; }
  @include lg { height: 78.8px;}

  &:hover, &.active {
    background: $c-primary;
    color: $c-white;
    border-color: $c-primary;
    transform: scale(1.01);
  }
}

// ---- ОПРОСНИК ----

.quiz-page {
  
  padding: $sp-32 $px-mobile;
  @include md { padding-left: $px-tablet;  padding-right: $px-tablet; }
  @include lg { padding-left: $px-desktop; padding-right: $px-desktop; }

  &__header { text-align: center; margin-bottom: $sp-32; }
}

.quiz-progress {
  display: flex;
  gap: $sp-8;
  margin-bottom: $sp-32;

  &__dot {
    flex: 1;
    height: 4px;
    border-radius: 2px;
    background: rgba(139, 111, 94, 0.2);
    transition: background $tr-mid;
    &.active { background: $c-primary; }
  }
}

.quiz-slide {
  display: none;
  animation: slideIn 0.4s ease;
  &.active { display: block; }
}

@keyframes slideIn {
  from { transform: translateX(40px); opacity: 0; }
  to   { transform: translateX(0);    opacity: 1; }
}

.quiz-card {
  @include glass(0.85, $r-xl);
  padding: $sp-28 $px-mobile;

  &__question {
    @include t-h3;
    color: $c-text;
    text-align: center;
    margin-bottom: $sp-24;
  }
}

.quiz-options {
  display: flex;
  flex-direction: column;
  gap: $sp-10;
  margin-bottom: $sp-24;
}

.quiz-option {
  display: flex;
  align-items: center;
  gap: $sp-12;
  padding: $sp-14 $sp-16;
  border: 1.5px solid $c-border;
  border-radius: $r-full;
  cursor: pointer;
  transition: all $tr;
  background: rgba(255, 255, 255, 0.5);

  &:hover          { border-color: $c-primary; background: rgba(139, 111, 94, 0.05); }
  &.selected       { border-color: $c-primary; background: rgba(139, 111, 94, 0.1); }

  &__radio {
    @include flex-center;
    width: 18px; height: 18px;
    border-radius: 50%;
    border: 1.5px solid $c-border;
    flex-shrink: 0;
    transition: all $tr;

    .quiz-option.selected & {
      border-color: $c-primary;
      background: $c-primary;
      &::after { content: ''; width: 6px; height: 6px; background: $c-white; border-radius: 50%; }
    }
  }

  &__label { font-size: $fs-14; color: $c-text; }
}

.quiz-thinking {
  display: none;
  text-align: center;
  padding: 60px $px-mobile;
  &.active { display: block; }

  &__card { @include glass(0.85, $r-xl); padding: $sp-48 $sp-28; }
  &__title { @include t-h2; color: $c-text; margin-bottom: $sp-16; }
  &__sub   { @include t-lead; line-height: $lh-base; }

  &__dots { display: flex; justify-content: center; gap: $sp-8; margin-top: $sp-28; }
  &__dot  {
    width: 10px; height: 10px;
    border-radius: 50%;
    background: $c-primary;
    animation: pulse 1.4s infinite;
    &:nth-child(2) { animation-delay: 0.2s; }
    &:nth-child(3) { animation-delay: 0.4s; }
  }
}

@keyframes pulse {
  0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
  40%            { transform: scale(1);   opacity: 1; }
}

// ---- РЕЗУЛЬТАТЫ ----

.results-hero {
  padding: $sp-32 $px-mobile $sp-24;
  text-align: center;
  @include md { padding-left: $px-tablet;  padding-right: $px-tablet; }
  @include lg { padding-left: $px-desktop; padding-right: $px-desktop; }
}

// Табы — один миксин для двух мест
%tabs-row {
  display: flex;
  gap: $sp-8;
  overflow-x: auto;
  margin: 40px 0;
  padding: 0 $px-mobile;
  @include no-scrollbar;
  @include md { padding: 0 $px-tablet; }
  @include lg { padding: 0 $px-desktop; }
}

.results-tabs    { @extend %tabs-row; }
.all-doctors-tabs { @extend %tabs-row; }

.results-tab {
  flex-shrink: 0;
  padding: $sp-10 $sp-20;
  border-radius: $r-full;
  font-size: $fs-13;
  font-weight: $fw-medium;
  cursor: pointer;
  transition: all $tr;
  background: rgba(255, 255, 255, 0.6);
  border: 1px solid $c-border;
  color: $c-text;
  &.active { background: $c-primary; color: $c-white; border-color: $c-primary; }
}

.results-section-title {
  @include t-h3;
  color: $c-text;
  padding: $sp-24 $px-mobile $sp-12;
  @include md { padding: $sp-24 $px-tablet $sp-12; }
  @include lg { padding: $sp-24 $px-desktop $sp-12; }
}

.featured-doctors {
  margin-top: $sp-12;
  margin-bottom: $sp-28;
  position: relative;
  overflow: hidden;
  padding: $sp-20 0 $sp-16;
  touch-action: pan-y;

  &__track {
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    height: 420px;
    @include lg { height: 550px; }
  }

  &__nav {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: $sp-10;
    margin-top: $sp-12;
  }

  &__dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: rgba(139, 111, 94, 0.25);
    transition: all $tr-mid;
    cursor: pointer;
    border: none;
    padding: 0;

    &.active {
      width: 20px;
      border-radius: 3px;
      background: $c-primary;
    }
  }
}

.featured-doctor-card {
  position: absolute;
  width: 240px;
  @include glass(0.85, $r-xl);
  padding: $sp-16 $sp-16 $sp-20;
  flex-shrink: 0;
  cursor: pointer;
  text-align: center;
  transition:
    transform 0.45s cubic-bezier(0.25, 0.46, 0.45, 0.94),
    opacity 0.45s ease,
    box-shadow 0.45s ease,
    width 0.45s ease;
  user-select: none;
  will-change: transform, opacity;
  top: 50%;
  display: flex;
  flex-direction: column;


  &[data-pos="center"] {
    transform: translateY(-50%) translateX(0) scale(1);
    opacity: 1;
    z-index: 10;
    box-shadow: 0 12px 40px rgba(90, 60, 40, 0.18);
    width: 265px;
    @include lg { width: 400px; }

  }
  &[data-pos="left"] {
    transform: translateY(-50%) translateX(-205px) scale(0.82);
    opacity: 0.6;
    z-index: 5;
  }
  &[data-pos="right"] {
    transform: translateY(-50%) translateX(205px) scale(0.82);
    opacity: 0.6;
    z-index: 5;
  }
  &[data-pos="far-left"] {
    transform: translateY(-50%) translateX(-325px) scale(0.66);
    opacity: 0.2;
    z-index: 1;
  }
  &[data-pos="far-right"] {
    transform: translateY(-50%) translateX(325px) scale(0.66);
    opacity: 0.2;
    z-index: 1;
  }
  &[data-pos="hidden"] {
    opacity: 0;
    pointer-events: none;
    z-index: 0;
    transform: translateY(-50%) scale(0.5);
  }

  &__photo {
    width: 100%;
    height: 210px;
    border-radius: $r-lg;
    object-fit: cover;
    object-position: top center;
    background: linear-gradient(135deg, $c-accent, $c-primary);
    margin-bottom: $sp-12;
    transition: height 0.45s ease;
    flex-shrink: 0;
  }
  &[data-pos="center"] &__photo {
    height: 230px;
    @include lg { height: 400px; }
  }

  &__name {
    font-size: $fs-13;
    font-weight: $fw-bold;
    color: $c-text;
    margin-bottom: 3px;
  }

  &__spec {
    font-size: $fs-10;
    color: $c-text-muted;
    margin-bottom: $sp-4;
  }

  &__degree {
    font-size: $fs-10;
    color: $c-text-light;
    line-height: $lh-normal;
    margin-bottom: $sp-12;
  }

  &__btn {
    display: none;
    width: 100%;
    padding: $sp-10 0;
    background: $c-primary;
    color: $c-white;
    border: none;
    border-radius: $r-full;
    font-size: $fs-11;
    font-weight: $fw-semibold;
    font-family: "Montserrat", sans-serif;
    cursor: pointer;
    transition: background $tr;
    margin-top: auto;

    &:hover { background: $c-primary-dark; }
  }
  &[data-pos="center"] &__btn {
    display: block;
  }
}

.all-doctors-block {
  margin: $sp-24 $px-mobile 0;
  background: $c-primary-dark;
  border-radius: $r-xl;
  padding: $sp-24 $px-mobile;
  @include md { margin: $sp-24 $px-tablet 0; }
  @include lg { margin: $sp-24 $px-desktop 0; }

  &__title { font-size: $fs-14; color: rgba(255,255,255,0.85); text-align: center; margin-bottom: $sp-20; line-height: $lh-base; }
}

.all-doctors-tab {
  flex-shrink: 0;
  padding: $sp-8 18px;
  border-radius: $r-full;
  font-size: $fs-11;
  font-weight: $fw-medium;
  cursor: pointer;
  transition: all $tr;
  background: rgba(255,255,255,0.15);
  border: 1px solid rgba(255,255,255,0.3);
  color: rgba(255,255,255,0.8);
  &.active { background: $c-white; color: $c-primary-dark; border-color: $c-white; }
}

.doctors-list {
  display: flex;
  flex-direction: column;
  gap: $sp-10;
  @include lg { display: grid; grid-template-columns: 1fr 1fr; }
}

.doctor-list-item {
  height: 122px;
  background: rgba(255,255,255,0.9);
  border-radius: $r-lg;
  padding: $sp-10 $sp-14;
  display: flex;
  align-items: center;
  gap: $sp-12;
  cursor: pointer;
  transition: all $tr;
  &:hover { background: $c-white; transform: translateX(2px); }

  &__photo  { @include avatar(52px); background: $c-accent; }
  &__info   { flex: 1; }
  &__name   { font-size: $fs-11; font-weight: $fw-bold; color: $c-text; margin-bottom: 4px; }
  &__spec   { font-size: $fs-10; color: $c-text-muted; margin-bottom: 8px; }
  &__degree { font-size: $fs-10; color: $c-text-light; }
  &__btn {

    padding: 0;
    margin: 0;
  }
}

// ---- КАРТОЧКА ВРАЧА ----

// Общий отступ для блоков страницы врача
%doctor-section {
  margin: 0 $px-mobile $sp-16;
  @include md { margin-left: $px-tablet; margin-right: $px-tablet; }
  @include lg { margin-left: $px-desktop; margin-right: $px-desktop; }
}

.doctor-hero {
  position: relative;
  padding: 30px;

  

  &__photo-wrap {
    width: 100%;
    height: 300px;
    overflow: hidden;
    border-radius: $r-xl;

    @include lg {
      height: 500px;
    }
  }

  &__photo {
    width: 100%;
    height: 300px;
    object-fit: cover;
    display: block;
    object-position: 50% 20%; 
    @include lg { height: 400px; }
    border-radius: 24px;
  }

  &__card {
    margin: $sp-24 0 0;
    position: relative;
    z-index: 2;
    background: rgba(255,255,255,0.92);
    border-radius: $r-xl;
    padding: $sp-24 $px-mobile;
    box-shadow: $shadow-md;
    backdrop-filter: blur(8px);
    margin-bottom: $sp-16;
    @include md { margin-left: ($px-tablet * 3); margin-right: ($px-tablet * 3); }
    @include lg { margin-left: ($px-desktop); margin-right: ($px-desktop); min-width: 400px;}
    display: flex;
    flex-direction: column;
    align-items: center;

  }

  // Типографика через миксины — не дублируется
  &__name { @include t-h2; color: $c-text; margin-bottom: $sp-4; margin-top: $sp-24}
  &__spec { @include t-subtitle; margin-bottom: $sp-12; }
  &__desc { @include t-lead; }
}

.doctor-helps {
  @extend %doctor-section;
  @include glass(0.85, $r-xl);
  padding: $sp-20;

  &__title { @include t-h4; color: $c-text; text-align: center; margin-bottom: $sp-12; }
  &__list  { display: flex; flex-direction: column; gap: $sp-8; }
  &__item  {
    display: flex;
    align-items: center;
    gap: $sp-8;
    font-size: $fs-13;
    color: $c-text-light;
    &::before { content: '•'; color: $c-primary; font-size: $fs-18; line-height: 1; }
  }
}

.doctor-book-btn { @extend %doctor-section; }

.doctor-about {
  @extend %doctor-section;
  @include glass(0.85, $r-xl);
  padding: $sp-20;

  &__title { @include t-h4; color: $c-text; text-align: center; margin-bottom: $sp-12; }
  &__text  { @include t-lead; margin-bottom: $sp-16; }
}

.doctor-price {
  @extend %doctor-section;
  @include glass(0.85, $r-xl);
  padding: $sp-20;
  margin-bottom: $sp-48;

  &__title { @include t-h4; color: $c-text; margin-bottom: $sp-8; }
  &__row   { @include flex-between; font-size: $fs-14; color: $c-text; }
  &__value { font-weight: $fw-bold; }
}

.doctor-question-hint {
  @extend %doctor-section;
  background: rgba(196, 168, 130, 0.15);
  border-radius: $r-xl;
  padding: $sp-20;
  text-align: center;


  &__text {
    @include t-lead;
    margin-bottom: $sp-16;
    strong { color: $c-primary; }
  }
}

.doctor-actions {
  @extend %doctor-section;
  display: flex;
  flex-direction: column;
  gap: $sp-12;

  &__hint { @include t-caption; text-align: center; margin-top: $sp-4; }
}

.doctor-reviews {
  padding: 30px 0 $sp-16;
  @include md { padding: 0 $px-tablet $sp-16; }

  &__title  { @include t-h3; color: $c-text; margin-bottom: $sp-16; }
  &__slider { @include slider; }
}

// ---- СТАТЬИ ----

.articles-hero {
  padding: $sp-32 $px-mobile $sp-24;
  @include md { padding-left: $px-tablet;  padding-right: $px-tablet; }
  @include lg { padding-left: $px-desktop; padding-right: $px-desktop; }
}

.articles-grid {
  padding: 0 $px-mobile;
  display: flex;
  flex-direction: column;
  gap: $sp-16;
  margin-bottom: $sp-24;
  @include md { padding: 0 $px-tablet;  display: grid; grid-template-columns: 1fr 1fr; }
  @include lg { padding: 0 $px-desktop; grid-template-columns: repeat(3, 1fr); }
}

.article-card-full {
  @include glass(0.85, $r-xl);
  overflow: hidden;
  cursor: pointer;
  transition: all $tr;
  &:hover { transform: translateY(-3px); box-shadow: $shadow-md; }

  &__img    { width: 100%; height: 200px; object-fit: cover; background: linear-gradient(135deg, $c-accent, $c-primary); }
  &__body   { padding: $sp-20; }
  &__meta   { display: flex; align-items: center; gap: $sp-8; margin-bottom: $sp-10; }
  &__tag    { @include tag; }
  &__date   { @include t-micro; }
  &__title  { @include t-h4; color: $c-text; margin-bottom: $sp-8; }
  &__excerpt {
    @include t-subtitle;
    margin-bottom: $sp-14;
    @include clamp(3);
  }
  &__partner {
    display: flex;
    align-items: center;
    gap: $sp-8;
    padding-top: $sp-12;
    border-top: 1px solid $c-border;

    &-logo { width: 24px; height: 24px; border-radius: 50%; background: $c-primary; }
    &-name { @include t-caption; font-weight: $fw-semibold; }
  }
}

// ---- СТАТЬЯ ДЕТАЛЬНАЯ ----

.article-detail {
  &__hero { position: relative; margin-bottom: 0; }
  &__img  { width: 100%; height: 260px; object-fit: cover; background: linear-gradient(135deg, $c-accent, $c-primary); }

  &__card {
    margin: -$sp-28 $sp-16 0;
    position: relative;
    z-index: 2;
    background: rgba(255,255,255,0.95);
    border-radius: $r-xl;
    padding: $sp-24 $px-mobile;
    box-shadow: $shadow-md;
  }

  &__tag      { @include tag; margin-bottom: $sp-10; }
  &__title    { @include t-h2; color: $c-text; margin-bottom: $sp-12; }
  &__subtitle { @include t-subtitle; font-style: italic; }

  &__body {
    padding: $sp-24 $px-mobile;
    @include md { padding-left: $px-tablet;  padding-right: $px-tablet; }
    @include lg { padding-left: $px-desktop; padding-right: $px-desktop; }
  }

  &__partner {
    display: flex;
    align-items: center;
    gap: $sp-10;
    background: rgba(255,255,255,0.7);
    border-radius: $r-lg;
    padding: $sp-12 $sp-16;
    margin-bottom: $sp-24;
    border: 1px solid $c-border;

    &-logo  { width: 32px; height: 32px; border-radius: 50%; background: $c-primary; flex-shrink: 0; }
    &-name  { @include t-h5; color: $c-text; }
    &-label { @include t-micro; }
  }
}

.article-doctors {
  padding: $sp-32 $px-mobile;
  @include md { padding: $sp-32 $px-tablet;  }
  @include lg { padding: $sp-32 $px-desktop; }

  &__title { @include t-h3; color: $c-text; margin-bottom: $sp-16; }
}

// ---- ЮРИДИЧЕСКИЕ СТРАНИЦЫ ----

.legal-page {
  padding: $sp-32 $px-mobile;
  @include md { padding: $sp-40; }

  &__title { @include t-h2; color: $c-text; margin-bottom: $sp-8; }
  &__date  { @include t-caption; margin-bottom: $sp-28; }
}

.legal-content {
  @include t-lead;
  line-height: $lh-loose;

  h2 { @include t-h4; color: $c-text; margin: $sp-24 0 $sp-8; }
  p  { margin-bottom: $sp-12; }
}

// ============================================
// СТРАНИЦА ОТЗЫВА (review-detail.html)
// ============================================

.header--light {
  .header__back,
  .header__logo-link {
    color: $c-text;
    font-size: $fs-13;
    font-weight: $fw-medium;
    text-decoration: none;
  }
  .header__back { opacity: 0.7; }
}

.review-detail__card {
  margin: $sp-48 $px-mobile $sp-48;
  @include glass(0.88, $r-xl);
  padding: $sp-24;
  @include md {
    margin: 0 $px-tablet $sp-32;
    padding: $sp-32;
  }
}

.review-detail__top {
  display: flex;
  align-items: center;
  gap: $sp-12;
  margin-bottom: $sp-20;
}

.review-card__avatar--lg {
  width: 56px !important;
  height: 56px !important;
  font-size: $fs-20 !important;
  flex-shrink: 0;
}

.review-detail__author {
  font-size: $fs-16;
  font-weight: $fw-bold;
  color: $c-text;
  margin-bottom: 4px;
}

.review-detail__date {
  font-size: $fs-11;
  color: $c-text-muted;
  margin-bottom: 4px;
}

.review-detail__stars {
  color: #E8B84B;
  font-size: $fs-14;
  letter-spacing: 2px;
}

.review-detail__title {
  font-size: $fs-20;
  font-weight: $fw-bold;
  color: $c-text;
  line-height: $lh-tight;
  margin-bottom: $sp-48;
  margin-top: $sp-48;
  text-align: center;
}

.review-detail__text {
  p {
    font-size: $fs-14;
    color: $c-text-light;
    line-height: $lh-base;
    margin-bottom: $sp-16;
    text-align: left;

    &:last-child { margin-bottom: 0; }
  }
}

.review-detail__doctor {
  margin-top: $sp-24;
  padding-top: $sp-20;
  border-top: 1px solid $c-border;
}

.review-detail__doctor-label {
  font-size: $fs-11;
  font-weight: $fw-semibold;
  color: $c-text-muted;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: $sp-10;
}

.review-detail__doctor-card {
  display: flex;
  align-items: center;
  gap: $sp-12;
  padding: $sp-14;
  background: rgba(255,255,255,0.6);
  border-radius: $r-lg;
  text-decoration: none;
  transition: background $tr;

  &:hover { background: rgba(255,255,255,0.9); }
}

.review-detail__doctor-btn {
  margin-left: auto;
  flex-shrink: 0;
  font-size: $fs-10;
  font-weight: $fw-semibold;
  color: $c-text;
  background: $c-bg;
  border: 1px solid $c-border;
  border-radius: $r-full;
  padding: 6px $sp-14;
  white-space: nowrap;
}

.all-specialists-btn {
  padding: 0 $px-mobile $sp-16;
  @include md { padding: 0 $px-tablet $sp-16; }
  @include lg { padding: 0 $px-desktop $sp-16; }
}
````

## File: frontend/css/scss/_reset.scss
````scss
// ============================================
// RESET
// ============================================

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  -webkit-text-size-adjust: 100%;
}

img, svg { display: block; max-width: 100%; }

a { text-decoration: none; color: inherit; font-size: $fs-16; font-weight: $fw-medium;}

button {
  font-family: $font;
  cursor: pointer;
  border: none;
  background: none;
}

input, textarea, select {
  font-family: $font;
  border: none;
  outline: none;
}

ul, ol { list-style: none; }
````

## File: frontend/css/scss/_typography.scss
````scss
// ============================================
// TYPOGRAPHY
// Все размеры взяты из твоего скомпилированного CSS
// ============================================

// --- Миксины типографики (используй везде вместо дублирования) ---

@mixin t-h1 {
  font-size: 30px;
  font-weight: $fw-bold;
  line-height: 1.15;
  @include md { font-size: $fs-44; }
  @include lg { font-size: $fs-44; }
}

@mixin t-h2 {
  font-size: $fs-20;
  font-weight: $fw-bold;
  @include md { font-size: $fs-20; }
}

@mixin t-h3 {
  font-size: $fs-18;
  font-weight: $fw-bold;
}

@mixin t-h4 {
  font-size: $fs-16;
  font-weight: $fw-semibold;
}

@mixin t-h5 {
  font-size: $fs-14;
  font-weight: $fw-semibold;
}

@mixin t-lead {
  font-size: $fs-14;
  font-weight: $fw-regular;
  line-height: $lh-base;
  color: $c-text-light;
}

@mixin t-subtitle {
  font-size: $fs-13;
  font-weight: $fw-regular;
  line-height: $lh-base;
  color: $c-text-light;
  margin-bottom: $sp-20;
}

@mixin t-caption {
  font-size: $fs-11;
  font-weight: $fw-regular;
  color: $c-text-muted;
  line-height: $lh-normal;
}

@mixin t-micro {
  font-size: $fs-10;
  color: $c-text-muted;
  line-height: $lh-normal;
}

@mixin t-eyebrow {
  font-size: $fs-10;
  font-weight: $fw-bold;
  color: $c-primary;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: $sp-4;
}

// --- Базовые стили ---

body {
  font-family: $font;
  font-size: $fs-13;
  font-weight: $fw-regular;
  line-height: $lh-base;
  color: $c-text;
  -webkit-font-smoothing: antialiased;
}

// Базовые параметры всех заголовков
%heading {
  font-family: $font;
  color: $c-primary-dark;
  line-height: $lh-tight;
  margin-bottom: $sp-32;  // единый отступ — меняй только здесь
  text-align: center;
}

h1 { @extend %heading; @include t-h1; margin-top: ($sp-48 * 2); margin-bottom: $sp-48; font-weight: $fw-medium}
h2 { @extend %heading; @include t-h2; }
h3 { @extend %heading; @include t-h3; }
h4 { @extend %heading; @include t-h4; }
h5 { @extend %heading; @include t-h5; }

p {
  font-size: 15px;
  margin-bottom: $sp-20;
  font-weight: $fw-light;
  line-height: $lh-base;
  &:last-child { margin-bottom: 0 }
  text-align: center;
  @include md { font-size: $fs-16; }
  @include lg { font-size: $fs-18; }
}

// --- Утилитарные классы ---

.h1 { @extend %heading; @include t-h1; }
.h2 { @extend %heading; @include t-h2; }
.h3 { @extend %heading; @include t-h3; }
.h4 { @extend %heading; @include t-h4; }
.h5 { @extend %heading; @include t-h5; }

.text-lead     { @include t-lead; }
.text-subtitle { @include t-subtitle; }
.text-caption  { @include t-caption; }
.text-micro    { @include t-micro; }
.text-eyebrow  { @include t-eyebrow; }

.text-white   { color: $c-white !important; }
.text-primary { color: $c-primary; }
.text-muted   { color: $c-text-muted; }
.text-light   { color: $c-text-light; }

.text-center { text-align: center; }
.text-left   { text-align: left; }
.text-right  { text-align: right; }

.fw-regular  { font-weight: $fw-regular; }
.fw-medium   { font-weight: $fw-medium; }
.fw-semibold { font-weight: $fw-semibold; }
.fw-bold     { font-weight: $fw-bold; }
.fw-black    { font-weight: $fw-extrabold; }

// Секционные заголовки
.section-title {
  @include t-h2;
  @extend %heading;
  text-align: center;
}

.section-subtitle {
  @include t-subtitle;
  text-align: center;
  margin-bottom: $sp-32;
}

// Hero-типографика (белый текст на тёмном фоне)
.hero_logo {
  font-size: $fs-44;
  font-weight: $fw-regular;
  color: $c-white;
  margin: 30px 0 60px;
  @include md { font-size: 80px; }
  @include lg { font-size: 80px; }
}


.hero-title {
  font-size: $fs-32;
  font-weight: $fw-light;
  line-height: $lh-tight;
  color: $c-white;
  margin-bottom: $sp-24;
}

.hero-subtitle {
  font-size: $fs-13;
  font-weight: $fw-light;
  color: $c-white;
  line-height: $lh-normal;
  max-width: 300px;
}

// Контент статьи
.article-content {
  font-size: $fs-14;
  color: $c-text;
  line-height: $lh-loose;

  h2 { @include t-h3; margin: $sp-24 0 $sp-16; }
  h3 { @include t-h4; margin: $sp-20 0 $sp-8; }
  p  { margin-bottom: $sp-16; }

  ul { padding-left: $sp-8; margin-bottom: $sp-16; }
  li {
    display: flex;
    gap: $sp-8;
    margin-bottom: $sp-8;
    &::before { content: '•'; color: $c-primary; flex-shrink: 0; }
  }

  strong { font-weight: $fw-bold; color: $c-text; }

  .highlight {
    background: rgba(196, 168, 130, 0.2);
    border-left: 3px solid $c-primary;
    padding: $sp-14 $sp-16;
    border-radius: 0 $r-sm $r-sm 0;
    margin: $sp-16 0;
    font-style: italic;
  }
}
.header-wrapper {
  color: $c-white;

}
````

## File: frontend/css/scss/_variables.scss
````scss
// ============================================
// VARIABLES — все значения в одном месте
// ============================================

// --- Цвета ---
$c-bg:           #F5EDE3;
$c-bg-dark:      #7B6354;
$c-primary:      #8B6F5E;
$c-primary-dark: #6B5040;
$c-accent:       #C4A882;
$c-white:        #FFFFFF;
$c-text:         #3D2B1F;
$c-text-light:   #7B6354;
$c-text-muted:   #A89080;
$c-border:       rgba(139, 111, 94, 0.2);
$c-card:         rgba(255, 255, 255, 0.85);
$c-card-light:   rgba(255, 255, 255, 0.7);

// --- Шрифт ---
$font: 'Montserrat', sans-serif;

// Размеры — из твоего скомпилированного CSS
$fs-10: 10px;
$fs-11: 11px;
$fs-13: 13px;   // base
$fs-14: 14px;
$fs-16: 16px;
$fs-18: 18px;
$fs-20: 20px;
$fs-22: 22px;
$fs-24: 24px;
$fs-32: 32px;
$fs-44: 44px;
$fs-52: 52px;

// Веса
$fw-light:     300;
$fw-regular:   400;
$fw-medium:    500;
$fw-semibold:  600;
$fw-bold:      700;
$fw-extrabold: 800;

// Line heights
$lh-tight:   1.2;
$lh-normal:  1.4;
$lh-base:    1.6;
$lh-loose:   1.8;

// --- Отступы ---
$sp-4:  4px;
$sp-8:  8px;
$sp-10: 10px;
$sp-12: 12px;
$sp-14: 14px;
$sp-16: 16px;
$sp-20: 20px;
$sp-24: 24px;
$sp-28: 28px;
$sp-32: 32px;
$sp-36: 36px;
$sp-40: 40px;
$sp-48: 48px;

// --- Скруглления ---
$r-sm:   8px;
$r-md:   16px;
$r-lg:   24px;
$r-xl:   32px;
$r-full: 100px;

// --- Тени ---
$shadow-sm: 0 2px 8px rgba(90, 60, 40, 0.08);
$shadow-md: 0 4px 20px rgba(90, 60, 40, 0.12);

// --- Переходы ---
$tr: 0.2s ease;
$tr-mid: 0.3s ease;

// --- Брейкпоинты ---
$bp-md: 768px;
$bp-lg: 1024px;

// --- Паддинги контейнера по брейкпоинтам ---
$px-mobile:  25px;
$px-tablet:  50px;
$px-desktop: 200px;
````

## File: frontend/css/scss/main.scss
````scss
// ============================================
// MAIN.SCSS — точка входа
// @import даёт доступ к переменным везде
// ============================================

@import 'variables';   // 1. Токены
@import 'mixins';      // 2. Миксины
@import 'reset';       // 3. Сброс
@import 'typography';  // 4. Типографика
@import 'layout';      // 5. Header, footer, container
@import 'components';  // 6. Кнопки, карточки, формы, модал
@import 'pages';       // 7. Все страницы
````

## File: frontend/css/main.css
````css
@charset "UTF-8";
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  -webkit-text-size-adjust: 100%;
}

img, svg {
  display: block;
  max-width: 100%;
}

a {
  text-decoration: none;
  color: inherit;
  font-size: 16px;
  font-weight: 500;
}

button {
  font-family: "Montserrat", sans-serif;
  cursor: pointer;
  border: none;
  background: none;
}

input, textarea, select {
  font-family: "Montserrat", sans-serif;
  border: none;
  outline: none;
}

ul, ol {
  list-style: none;
}

body {
  font-family: "Montserrat", sans-serif;
  font-size: 13px;
  font-weight: 400;
  line-height: 1.6;
  color: #3D2B1F;
  -webkit-font-smoothing: antialiased;
}

.section-title, .h5, .h4, .h3, .h2, .h1, h5, h4, h3, h2, h1 {
  font-family: "Montserrat", sans-serif;
  color: #6B5040;
  line-height: 1.2;
  margin-bottom: 32px;
  text-align: center;
}

h1 {
  font-size: 30px;
  font-weight: 700;
  line-height: 1.15;
}
@media (min-width: 768px) {
  h1 {
    font-size: 44px;
  }
}
@media (min-width: 1024px) {
  h1 {
    font-size: 44px;
  }
}
h1 {
  margin-top: 96px;
  margin-bottom: 48px;
  font-weight: 500;
}

h2 {
  font-size: 20px;
  font-weight: 700;
}
@media (min-width: 768px) {
  h2 {
    font-size: 20px;
  }
}

h3 {
  font-size: 18px;
  font-weight: 700;
}

h4 {
  font-size: 16px;
  font-weight: 600;
}

h5 {
  font-size: 14px;
  font-weight: 600;
}

p {
  font-size: 15px;
  margin-bottom: 20px;
  font-weight: 300;
  line-height: 1.6;
}
p:last-child {
  margin-bottom: 0;
}
p {
  text-align: center;
}
@media (min-width: 768px) {
  p {
    font-size: 16px;
  }
}
@media (min-width: 1024px) {
  p {
    font-size: 18px;
  }
}

.h1 {
  font-size: 30px;
  font-weight: 700;
  line-height: 1.15;
}
@media (min-width: 768px) {
  .h1 {
    font-size: 44px;
  }
}
@media (min-width: 1024px) {
  .h1 {
    font-size: 44px;
  }
}

.h2 {
  font-size: 20px;
  font-weight: 700;
}
@media (min-width: 768px) {
  .h2 {
    font-size: 20px;
  }
}

.h3 {
  font-size: 18px;
  font-weight: 700;
}

.h4 {
  font-size: 16px;
  font-weight: 600;
}

.h5 {
  font-size: 14px;
  font-weight: 600;
}

.text-lead {
  font-size: 14px;
  font-weight: 400;
  line-height: 1.6;
  color: #7B6354;
}

.text-subtitle {
  font-size: 13px;
  font-weight: 400;
  line-height: 1.6;
  color: #7B6354;
  margin-bottom: 20px;
}

.text-caption {
  font-size: 11px;
  font-weight: 400;
  color: #A89080;
  line-height: 1.4;
}

.text-micro {
  font-size: 10px;
  color: #A89080;
  line-height: 1.4;
}

.text-eyebrow {
  font-size: 10px;
  font-weight: 700;
  color: #8B6F5E;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 4px;
}

.text-white {
  color: #FFFFFF !important;
}

.text-primary {
  color: #8B6F5E;
}

.text-muted {
  color: #A89080;
}

.text-light {
  color: #7B6354;
}

.text-center {
  text-align: center;
}

.text-left {
  text-align: left;
}

.text-right {
  text-align: right;
}

.fw-regular {
  font-weight: 400;
}

.fw-medium {
  font-weight: 500;
}

.fw-semibold {
  font-weight: 600;
}

.fw-bold {
  font-weight: 700;
}

.fw-black {
  font-weight: 800;
}

.section-title {
  font-size: 20px;
  font-weight: 700;
}
@media (min-width: 768px) {
  .section-title {
    font-size: 20px;
  }
}
.section-title {
  text-align: center;
}

.section-subtitle {
  font-size: 13px;
  font-weight: 400;
  line-height: 1.6;
  color: #7B6354;
  margin-bottom: 20px;
  text-align: center;
  margin-bottom: 32px;
}

.hero_logo {
  font-size: 44px;
  font-weight: 400;
  color: #FFFFFF;
  margin: 30px 0 60px;
}
@media (min-width: 768px) {
  .hero_logo {
    font-size: 80px;
  }
}
@media (min-width: 1024px) {
  .hero_logo {
    font-size: 80px;
  }
}

.hero-title {
  font-size: 32px;
  font-weight: 300;
  line-height: 1.2;
  color: #FFFFFF;
  margin-bottom: 24px;
}

.hero-subtitle {
  font-size: 13px;
  font-weight: 300;
  color: #FFFFFF;
  line-height: 1.4;
  max-width: 300px;
}

.article-content {
  font-size: 14px;
  color: #3D2B1F;
  line-height: 1.8;
}
.article-content h2 {
  font-size: 18px;
  font-weight: 700;
  margin: 24px 0 16px;
}
.article-content h3 {
  font-size: 16px;
  font-weight: 600;
  margin: 20px 0 8px;
}
.article-content p {
  margin-bottom: 16px;
}
.article-content ul {
  padding-left: 8px;
  margin-bottom: 16px;
}
.article-content li {
  display: flex;
  gap: 8px;
  margin-bottom: 8px;
}
.article-content li::before {
  content: "•";
  color: #8B6F5E;
  flex-shrink: 0;
}
.article-content strong {
  font-weight: 700;
  color: #3D2B1F;
}
.article-content .highlight {
  background: rgba(196, 168, 130, 0.2);
  border-left: 3px solid #8B6F5E;
  padding: 14px 16px;
  border-radius: 0 8px 8px 0;
  margin: 16px 0;
  font-style: italic;
}

.header-wrapper {
  color: #FFFFFF;
}

body {
  background-color: #F5EDE3;
  background-image: url("../assets/images/bg-texture.png");
  background-size: cover;
  background-attachment: fixed;
}
@media (max-width: 768px) {
  body {
    background-attachment: scroll;
  }
}
body {
  background-position: center;
}

.page-wrapper {
  min-height: 100vh;
  position: relative;
}
.page-wrapper::before {
  content: "";
  position: fixed;
  inset: 0;
  background: rgba(245, 237, 227, 0.55);
  pointer-events: none;
  z-index: 0;
}

.page-content {
  position: relative;
  z-index: 1;
}

.container {
  width: 100%;
  max-width: 390px;
  margin: 0 auto;
  padding: 0 25px;
}
@media (min-width: 768px) {
  .container {
    max-width: 720px;
  }
}
@media (min-width: 1024px) {
  .container {
    max-width: 960px;
  }
}

.header-wrapper {
  background-image: url("../assets/images/header-bg.jpg");
  background-color: #0E0907;
  background-size: 500px auto;
  background-position: center;
  background-repeat: no-repeat;
}
@media (min-width: 768px) {
  .header-wrapper {
    background-color: #0E0907;
    background-size: 500px auto;
  }
}
@media (min-width: 1024px) {
  .header-wrapper {
    background-color: #0E0907;
    background-size: 700px auto;
  }
}

.header {
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(139, 111, 94, 0.2);
  padding: 20px 35px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 72px;
}
@media (min-width: 768px) {
  .header {
    padding: 20px 50px;
    gap: 240px;
  }
}
@media (min-width: 1024px) {
  .header {
    padding: 20px 200px;
    gap: 384px;
  }
}
.header__btn {
  display: flex;
  align-items: center;
  gap: 8px;
  background: none;
  border: 1px solid #FFFFFF;
  border-radius: 100px;
  padding: 10px 16px;
  font-size: 16px;
  font-weight: 500;
  color: #FFFFFF;
  transition: background 0.2s ease;
  white-space: nowrap;
}
.header__btn:hover {
  background: rgba(255, 255, 255, 0.15);
}
.header__btn img {
  width: 16px;
  height: 16px;
}

.footer {
  background: #6B5040;
  color: rgba(255, 255, 255, 0.85);
  padding: 32px 25px 24px;
  margin: 40px 0 0;
}
@media (min-width: 768px) {
  .footer {
    padding: 48px 50px 32px;
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 32px;
  }
}
@media (min-width: 1024px) {
  .footer {
    padding: 60px 200px 40px;
  }
}
.footer__logo {
  font-size: 13px;
  font-weight: 600;
  color: #FFFFFF;
  margin-bottom: 16px;
}
.footer__links {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 20px;
}
.footer__link {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.7);
  transition: color 0.2s ease;
}
.footer__link:hover {
  color: #FFFFFF;
}
.footer__social-title {
  font-size: 11px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 8px;
  margin-top: 4px;
}
.footer__disclaimer {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.45);
  line-height: 1.6;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}
@media (min-width: 768px) {
  .footer__disclaimer {
    grid-column: 1/-1;
  }
}
.footer__copy {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.4);
  margin-top: 16px;
  text-align: center;
}
@media (min-width: 768px) {
  .footer__copy {
    grid-column: 1/-1;
  }
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 28px;
  border-radius: 100px;
  font-size: 14px;
  font-weight: 600;
  font-family: "Montserrat", sans-serif;
  transition: all 0.2s ease;
  cursor: pointer;
  text-align: center;
  border: none;
}
.btn--primary {
  background: #8B6F5E;
  color: #FFFFFF;
  box-shadow: 0 2px 8px rgba(90, 60, 40, 0.08);
}
.btn--primary:hover {
  background: #6B5040;
  transform: translateY(-1px);
  box-shadow: 0 4px 20px rgba(90, 60, 40, 0.12);
}
.btn--secondary {
  background: rgba(255, 255, 255, 0.7);
  color: #3D2B1F;
  border: 1px solid rgba(139, 111, 94, 0.2);
}
.btn--secondary:hover {
  background: rgba(255, 255, 255, 0.95);
}
.btn--outline {
  background: transparent;
  color: #FFFFFF;
  border: 1.5px solid rgba(255, 255, 255, 0.6);
}
.btn--outline:hover {
  background: rgba(255, 255, 255, 0.15);
}
.btn--full {
  width: 100%;
}
.btn--sm {
  padding: 8px 18px;
  font-size: 11px;
}

.card {
  background: rgba(255, 255, 255, 0.85);
  border-radius: 32px;
  backdrop-filter: blur(8px);
  box-shadow: 0 2px 8px rgba(90, 60, 40, 0.08);
  padding: 20px;
}

.marquee-wrapper {
  overflow: hidden;
  position: relative;
  padding: 12px 0;
}

.marquee-track {
  display: flex;
  gap: 32px;
  animation: marquee 20s linear infinite;
  width: max-content;
  margin: 30px 0;
}
.marquee-track:hover {
  animation-play-state: paused;
}

@keyframes marquee {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}
.marquee-item {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.7);
  border-radius: 16px;
  padding: 10px 20px;
  font-size: 13px;
  font-weight: 600;
  color: #3D2B1F;
  white-space: nowrap;
  border: 1px solid rgba(139, 111, 94, 0.2);
}
.marquee-item img {
  height: 24px;
  width: auto;
}

.accordion-item {
  border-bottom: 1px solid rgba(139, 111, 94, 0.2);
}
.accordion-item:last-child {
  border-bottom: none;
}

.accordion-toggle {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 0;
  font-size: 14px;
  font-weight: 600;
  color: #3D2B1F;
  cursor: pointer;
  background: none;
  border: none;
}

.accordion-icon {
  font-size: 18px;
  color: #A89080;
  transition: transform 0.2s ease;
}
.accordion-item.open .accordion-icon {
  transform: rotate(180deg);
}

.accordion-content {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.35s ease;
}
.accordion-item.open .accordion-content {
  max-height: 500px;
}
.accordion-content__inner {
  padding-bottom: 14px;
  font-size: 13px;
  color: #7B6354;
  line-height: 1.8;
}

.form-group {
  margin-bottom: 14px;
}

.form-label {
  display: block;
  font-size: 11px;
  font-weight: 600;
  color: #3D2B1F;
  margin-bottom: 6px;
}

.form-select, .form-input {
  width: 100%;
  background: rgba(255, 255, 255, 0.8);
  border: 1.5px solid rgba(139, 111, 94, 0.2);
  border-radius: 24px;
  padding: 14px 16px;
  font-size: 14px;
  font-family: "Montserrat", sans-serif;
  color: #3D2B1F;
  transition: border-color 0.2s ease;
}
.form-select:focus, .form-input:focus {
  border-color: #8B6F5E;
}
.form-select::placeholder, .form-input::placeholder {
  color: #A89080;
}

.form-select {
  appearance: none;
  cursor: pointer;
}

.form-checkbox {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 20px;
}
.form-checkbox input {
  width: 18px;
  height: 18px;
  margin-top: 2px;
  flex-shrink: 0;
  accent-color: #8B6F5E;
}
.form-checkbox label {
  font-size: 10px;
  color: #7B6354;
  line-height: 1.6;
}
.form-checkbox label a {
  color: #8B6F5E;
  text-decoration: underline;
}

.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: 1000;
  display: flex;
  align-items: flex-end;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
}
.modal-overlay.open {
  opacity: 1;
  pointer-events: all;
}
@media (min-width: 768px) {
  .modal-overlay {
    align-items: center;
  }
}

.modal {
  width: 100%;
  background: #F5EDE3;
  background-image: url("../assets/images/bg-texture.png");
  background-size: cover;
  border-radius: 32px 32px 0 0;
  padding: 28px 25px 48px;
  transform: translateY(100%);
  transition: transform 0.3s ease;
  max-height: 90vh;
  overflow-y: auto;
}
.modal-overlay.open .modal {
  transform: translateY(0);
}
@media (min-width: 768px) {
  .modal {
    max-width: 500px;
    margin: 0 auto 40px;
    border-radius: 32px;
    transform: translateY(20px);
  }
  .modal-overlay.open .modal {
    transform: translateY(0);
  }
}
.modal__handle {
  width: 40px;
  height: 4px;
  background: rgba(139, 111, 94, 0.25);
  border-radius: 2px;
  margin: 0 auto 20px;
}
.modal__title {
  font-size: 18px;
  font-weight: 700;
  color: #3D2B1F;
  margin-bottom: 6px;
}
.modal__sub {
  font-size: 13px;
  font-weight: 400;
  line-height: 1.6;
  color: #7B6354;
  margin-bottom: 20px;
}
.modal__success {
  display: none;
  text-align: center;
  padding: 32px 0;
}
.modal__success.show {
  display: block;
}
.modal__success-icon {
  font-size: 48px;
  margin-bottom: 16px;
}
.modal__success-title {
  font-size: 18px;
  font-weight: 700;
  color: #3D2B1F;
  margin-bottom: 8px;
}
.modal__success-text {
  font-size: 13px;
  font-weight: 400;
  line-height: 1.6;
  color: #7B6354;
  margin-bottom: 20px;
}

.quiz-cta-block {
  margin: 24px 25px;
  background: #6B5040;
  border-radius: 32px;
  padding: 28px 24px;
  text-align: center;
  color: #FFFFFF;
}
@media (min-width: 768px) {
  .quiz-cta-block {
    margin: 24px 50px;
  }
}
@media (min-width: 1024px) {
  .quiz-cta-block {
    margin: 24px 200px;
  }
}
.quiz-cta-block__title {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 16px;
  color: #FFFFFF;
}
.quiz-cta-block__sub {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 20px;
  line-height: 1.6;
}

.fade-in {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}
.fade-in.visible {
  opacity: 1;
  transform: translateY(0);
}
.fade-in:nth-child(1) {
  transition-delay: 0.05s;
}
.fade-in:nth-child(2) {
  transition-delay: 0.1s;
}
.fade-in:nth-child(3) {
  transition-delay: 0.15s;
}
.fade-in:nth-child(4) {
  transition-delay: 0.2s;
}
.fade-in:nth-child(5) {
  transition-delay: 0.25s;
}
.fade-in:nth-child(6) {
  transition-delay: 0.3s;
}

.hero {
  padding: 48px 25px 36px;
  margin: 110px 0 32px;
  gap: 10px;
  text-align: left;
}
@media (min-width: 768px) {
  .hero {
    padding: 60px 50px 48px;
    align-items: center;
    gap: 48px;
  }
}
@media (min-width: 1024px) {
  .hero {
    padding: 40px 240px 60px;
  }
}
.hero__btns {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
@media (min-width: 768px) {
  .hero__btns {
    flex-direction: row;
  }
}
.hero .hero_logo {
  margin: 20px 0 90px;
}
.hero h1 {
  color: #FFFFFF;
  margin-top: 32px;
  text-align: left;
  font-weight: 400;
  font-size: 24px;
}
.hero p {
  text-align: left;
}

.trust {
  padding: 20px 0;
}
.trust h2 {
  padding: 0 35px;
}
.trust p {
  padding: 0 35px;
}

.choose {
  padding: 36px 30px;
}
@media (min-width: 768px) {
  .choose {
    padding-left: 80px;
    padding-right: 80px;
  }
}
@media (min-width: 1024px) {
  .choose {
    padding-left: 240px;
    padding-right: 240px;
  }
}
.choose__cards {
  display: flex;
  flex-direction: column;
  gap: 40px;
}
@media (min-width: 768px) {
  .choose__cards {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 32px;
  }
}
.choose__card {
  background: rgba(255, 255, 255, 0.7);
  border-radius: 24px;
  backdrop-filter: blur(8px);
  box-shadow: 0 2px 8px rgba(90, 60, 40, 0.08);
  border: 1px solid rgba(139, 111, 94, 0.2);
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  transition: all 0.2s ease;
}
.choose__card:hover {
  background: rgba(255, 255, 255, 0.95);
  transform: translateY(-2px);
  box-shadow: 0 4px 20px rgba(90, 60, 40, 0.12);
}
.choose__card-text {
  font-size: 15px;
  font-weight: 600;
  color: #3D2B1F;
}
.choose__card-sub {
  font-size: 11px;
  color: #A89080;
  margin-top: 4px;
}
.choose__card-arrow {
  font-size: 18px;
  color: #8B6F5E;
}
.choose__card-arrow img {
  width: 20px;
}

.articles-preview, .shop, .reviews {
  padding-top: 36px;
  padding-bottom: 36px;
}

.reviews__header {
  padding: 0 25px;
}
@media (min-width: 768px) {
  .reviews__header {
    padding: 0 50px;
  }
}
@media (min-width: 1024px) {
  .reviews__header {
    padding: 0 200px;
  }
}
.reviews__slider {
  margin-top: 36px;
  margin-bottom: 28px;
  display: flex;
  gap: 12px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding-left: 25px;
  padding-bottom: 8px;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.reviews__slider::-webkit-scrollbar {
  display: none;
}
.reviews__slider > :first-child {
  margin-left: 25px;
}
.reviews__slider {
  padding: 0 25px;
}
@media (min-width: 768px) {
  .reviews__slider {
    padding: 0 50px;
  }
}
@media (min-width: 1024px) {
  .reviews__slider {
    padding: 0 200px;
  }
}
.reviews__cta {
  padding: 16px 25px 0;
  text-align: center;
}

.review-card {
  width: 300px;
  background: rgba(255, 255, 255, 0.85);
  border-radius: 24px;
  backdrop-filter: blur(8px);
  box-shadow: 0 2px 8px rgba(90, 60, 40, 0.08);
  padding: 20px;
  scroll-snap-align: start;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
}
.review-card .review-card:first-of-type {
  margin-left: 25px;
}
.review-card__top {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}
.review-card__avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #C4A882;
  font-size: 14px;
  font-weight: 700;
  color: #FFFFFF;
}
.review-card__author {
  font-size: 13px;
  font-weight: 600;
  color: #3D2B1F;
}
.review-card__rating {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: #A89080;
}
.review-card__stars {
  color: #E8B84B;
  font-size: 11px;
}
.review-card__title {
  font-size: 14px;
  font-weight: 600;
  color: #3D2B1F;
  margin-bottom: 8px;
  line-height: 1.4;
}
.review-card__text {
  font-size: 11px;
  color: #7B6354;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: 20px;
}
.review-card__doctor {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-top: 12px;
  border-top: 1px solid rgba(139, 111, 94, 0.2);
}
.review-card__doctor-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
  background: #7B6354;
}
.review-card__doctor-name {
  font-size: 10px;
  font-weight: 600;
  color: #3D2B1F;
}
.review-card__doctor-spec {
  font-size: 10px;
  color: #A89080;
}
.review-card__doctor {
  margin-top: auto;
  margin-bottom: 20px;
}
.review-card__read-more {
  margin-left: auto;
  margin-right: auto;
  padding: 8px 20px;
  background: transparent;
  border: 1.5px solid var(--color-primary);
  color: var(--color-primary);
  border-radius: 100px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
  margin-top: auto;
  margin-bottom: 5px;
}
.review-card__read-more:hover {
  background: var(--color-primary);
  color: white;
}

.shop {
  margin: 30px 0;
  padding: 50px 0;
  background: linear-gradient(135deg, #C4A882, #8B6F5E);
}
.shop__header {
  padding: 0 25px;
  margin-bottom: 20px;
}
@media (min-width: 768px) {
  .shop__header {
    padding: 0 50px;
  }
}
@media (min-width: 1024px) {
  .shop__header {
    padding: 0 200px;
  }
}
.shop__title {
  color: #FFFFFF;
}
.shop__sub {
  color: #FFFFFF;
}
.shop__slider {
  margin-top: 36px;
  margin-bottom: 28px;
  display: flex;
  gap: 12px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding-left: 25px;
  padding-bottom: 8px;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.shop__slider::-webkit-scrollbar {
  display: none;
}
.shop__slider > :first-child {
  margin-left: 25px;
}
.shop__slider {
  padding: 0 25px;
}
@media (min-width: 768px) {
  .shop__slider {
    padding: 0 50px;
  }
}
@media (min-width: 1024px) {
  .shop__slider {
    padding: 0 200px;
  }
}
.shop__cta {
  padding: 0 25px;
  text-align: center;
  margin-top: 20px;
}

.shop-card {
  width: 300px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 24px;
  overflow: hidden;
  scroll-snap-align: start;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(90, 60, 40, 0.08);
  display: flex;
  flex-direction: column;
}
.shop-card__img {
  width: 100%;
  height: 160px;
  object-fit: cover;
  background: #7B6354;
}
.shop-card__body {
  padding: 12px;
}
.shop-card__name {
  font-size: 13px;
  font-weight: 600;
  color: #3D2B1F;
  margin-bottom: 4px;
}
.shop-card__price {
  font-size: 11px;
  color: #7B6354;
  margin-top: auto;
  margin-bottom: 5px;
}

.stats {
  padding: 36px 25px;
  background: rgba(255, 255, 255, 0.4);
  backdrop-filter: blur(8px);
}
@media (min-width: 768px) {
  .stats {
    padding-left: 50px;
    padding-right: 50px;
  }
}
@media (min-width: 1024px) {
  .stats {
    padding-left: 200px;
    padding-right: 200px;
  }
}
.stats__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}
@media (min-width: 768px) {
  .stats__grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.stat-item {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  margin-bottom: 10px;
}
.stat-item__icon {
  width: 55px;
  height: 55px;
  margin: 5px;
}
.stat-item__number {
  font-size: 24px;
  font-weight: 500;
  color: #3D2B1F;
  margin: 0;
  padding: 0;
}
.stat-item__label {
  font-size: 18px;
  color: #3D2B1F;
  text-align: center;
  margin: 0;
  padding: 0;
}

.team {
  padding: 48px 45px 20px;
}
@media (min-width: 768px) {
  .team {
    padding-left: 50px;
    padding-right: 50px;
  }
}
@media (min-width: 1024px) {
  .team {
    padding-left: 200px;
    padding-right: 200px;
  }
}
.team__members {
  display: flex;
  justify-content: space-around;
  overflow-x: auto;
  padding-bottom: 4px;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.team__members::-webkit-scrollbar {
  display: none;
}

.team-member {
  text-align: center;
  flex-shrink: 0;
  width: 100px;
  margin: 10px;
}
.team-member__photo {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
  background: #C4A882;
  margin: 0 auto 8px;
}
.team-member__name {
  font-size: 16px;
  font-weight: 600;
  color: #3D2B1F;
  margin: 10px;
}
.team-member__role {
  font-size: 11px;
  color: #A89080;
  margin-top: 2px;
}

.cta-bottom {
  padding: 40px 25px;
  text-align: center;
}
@media (min-width: 768px) {
  .cta-bottom {
    padding-left: 50px;
    padding-right: 50px;
  }
}
@media (min-width: 1024px) {
  .cta-bottom {
    padding-left: 200px;
    padding-right: 200px;
  }
}
.cta-bottom__btns {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.articles-preview__header {
  padding: 0 25px;
  margin-bottom: 20px;
}
@media (min-width: 768px) {
  .articles-preview__header {
    padding: 0 50px;
  }
}
@media (min-width: 1024px) {
  .articles-preview__header {
    padding: 0 200px;
  }
}
.articles-preview__slider {
  margin-top: 36px;
  margin-bottom: 28px;
  display: flex;
  gap: 12px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding-left: 25px;
  padding-bottom: 8px;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.articles-preview__slider::-webkit-scrollbar {
  display: none;
}
.articles-preview__slider > :first-child {
  margin-left: 25px;
}
.articles-preview__slider {
  padding: 0 25px;
}
@media (min-width: 768px) {
  .articles-preview__slider {
    padding: 0 50px;
  }
}
@media (min-width: 1024px) {
  .articles-preview__slider {
    padding: 0 200px;
  }
}

.article-card-small {
  width: 360px;
  background: rgba(255, 255, 255, 0.85);
  border-radius: 24px;
  overflow: hidden;
  scroll-snap-align: start;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(90, 60, 40, 0.08);
  cursor: pointer;
  transition: transform 0.2s ease;
  display: flex;
  flex-direction: column;
}
.article-card-small:hover {
  transform: translateY(-2px);
}
.article-card-small__img {
  width: 100%;
  height: 130px;
  object-fit: cover;
  background: #C4A882;
}
.article-card-small__body {
  padding: 12px;
  display: flex;
  flex-direction: column;
  flex: 1;
}
.article-card-small__tag {
  font-size: 10px;
  font-weight: 700;
  color: #8B6F5E;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 4px;
}
.article-card-small__title {
  font-size: 13px;
  font-weight: 600;
  color: #3D2B1F;
  line-height: 1.4;
  margin-bottom: 14px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.article-card-small__btn {
  font-size: 13px;
  font-weight: 600;
  color: #8B6F5E;
  border: 1px solid #8B6F5E;
  border-radius: 100px;
  padding: 5px 20px;
  margin-top: auto;
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 10px;
}

.specialists-hero {
  padding: 32px 25px 24px;
  margin-bottom: 50px;
}
@media (min-width: 768px) {
  .specialists-hero {
    padding-left: 50px;
    padding-right: 50px;
  }
}
@media (min-width: 1024px) {
  .specialists-hero {
    padding-left: 200px;
    padding-right: 200px;
  }
}

.categories-list {
  padding: 20px 25px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
@media (min-width: 768px) {
  .categories-list {
    padding: 20px 50px;
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
}
@media (min-width: 1024px) {
  .categories-list {
    padding: 20px 200px;
    grid-template-columns: repeat(3, 1fr);
  }
}

.category-item {
  display: flex;
  background: rgba(255, 255, 255, 0.75);
  border: 1px solid rgba(139, 111, 94, 0.2);
  border-radius: 100px;
  padding: 16px 24px;
  font-size: 14px;
  font-weight: 500;
  color: #3D2B1F;
  cursor: pointer;
  transition: all 0.2s ease;
  justify-content: center;
  text-align: center;
  align-items: center;
}
@media (min-width: 768px) {
  .category-item {
    height: 78.8px;
  }
}
@media (min-width: 1024px) {
  .category-item {
    height: 78.8px;
  }
}
.category-item:hover, .category-item.active {
  background: #8B6F5E;
  color: #FFFFFF;
  border-color: #8B6F5E;
  transform: scale(1.01);
}

.quiz-page {
  padding: 32px 25px;
}
@media (min-width: 768px) {
  .quiz-page {
    padding-left: 50px;
    padding-right: 50px;
  }
}
@media (min-width: 1024px) {
  .quiz-page {
    padding-left: 200px;
    padding-right: 200px;
  }
}
.quiz-page__header {
  text-align: center;
  margin-bottom: 32px;
}

.quiz-progress {
  display: flex;
  gap: 8px;
  margin-bottom: 32px;
}
.quiz-progress__dot {
  flex: 1;
  height: 4px;
  border-radius: 2px;
  background: rgba(139, 111, 94, 0.2);
  transition: background 0.3s ease;
}
.quiz-progress__dot.active {
  background: #8B6F5E;
}

.quiz-slide {
  display: none;
  animation: slideIn 0.4s ease;
}
.quiz-slide.active {
  display: block;
}

@keyframes slideIn {
  from {
    transform: translateX(40px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}
.quiz-card {
  background: rgba(255, 255, 255, 0.85);
  border-radius: 32px;
  backdrop-filter: blur(8px);
  box-shadow: 0 2px 8px rgba(90, 60, 40, 0.08);
  padding: 28px 25px;
}
.quiz-card__question {
  font-size: 18px;
  font-weight: 700;
  color: #3D2B1F;
  text-align: center;
  margin-bottom: 24px;
}

.quiz-options {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 24px;
}

.quiz-option {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border: 1.5px solid rgba(139, 111, 94, 0.2);
  border-radius: 100px;
  cursor: pointer;
  transition: all 0.2s ease;
  background: rgba(255, 255, 255, 0.5);
}
.quiz-option:hover {
  border-color: #8B6F5E;
  background: rgba(139, 111, 94, 0.05);
}
.quiz-option.selected {
  border-color: #8B6F5E;
  background: rgba(139, 111, 94, 0.1);
}
.quiz-option__radio {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 1.5px solid rgba(139, 111, 94, 0.2);
  flex-shrink: 0;
  transition: all 0.2s ease;
}
.quiz-option.selected .quiz-option__radio {
  border-color: #8B6F5E;
  background: #8B6F5E;
}
.quiz-option.selected .quiz-option__radio::after {
  content: "";
  width: 6px;
  height: 6px;
  background: #FFFFFF;
  border-radius: 50%;
}
.quiz-option__label {
  font-size: 14px;
  color: #3D2B1F;
}

.quiz-thinking {
  display: none;
  text-align: center;
  padding: 60px 25px;
}
.quiz-thinking.active {
  display: block;
}
.quiz-thinking__card {
  background: rgba(255, 255, 255, 0.85);
  border-radius: 32px;
  backdrop-filter: blur(8px);
  box-shadow: 0 2px 8px rgba(90, 60, 40, 0.08);
  padding: 48px 28px;
}
.quiz-thinking__title {
  font-size: 20px;
  font-weight: 700;
}
@media (min-width: 768px) {
  .quiz-thinking__title {
    font-size: 20px;
  }
}
.quiz-thinking__title {
  color: #3D2B1F;
  margin-bottom: 16px;
}
.quiz-thinking__sub {
  font-size: 14px;
  font-weight: 400;
  line-height: 1.6;
  color: #7B6354;
  line-height: 1.6;
}
.quiz-thinking__dots {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 28px;
}
.quiz-thinking__dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #8B6F5E;
  animation: pulse 1.4s infinite;
}
.quiz-thinking__dot:nth-child(2) {
  animation-delay: 0.2s;
}
.quiz-thinking__dot:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes pulse {
  0%, 80%, 100% {
    transform: scale(0.6);
    opacity: 0.4;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}
.results-hero {
  padding: 32px 25px 24px;
  text-align: center;
}
@media (min-width: 768px) {
  .results-hero {
    padding-left: 50px;
    padding-right: 50px;
  }
}
@media (min-width: 1024px) {
  .results-hero {
    padding-left: 200px;
    padding-right: 200px;
  }
}

.all-doctors-tabs, .results-tabs {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  margin: 40px 0;
  padding: 0 25px;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.all-doctors-tabs::-webkit-scrollbar, .results-tabs::-webkit-scrollbar {
  display: none;
}
@media (min-width: 768px) {
  .all-doctors-tabs, .results-tabs {
    padding: 0 50px;
  }
}
@media (min-width: 1024px) {
  .all-doctors-tabs, .results-tabs {
    padding: 0 200px;
  }
}

.results-tab {
  flex-shrink: 0;
  padding: 10px 20px;
  border-radius: 100px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  background: rgba(255, 255, 255, 0.6);
  border: 1px solid rgba(139, 111, 94, 0.2);
  color: #3D2B1F;
}
.results-tab.active {
  background: #8B6F5E;
  color: #FFFFFF;
  border-color: #8B6F5E;
}

.results-section-title {
  font-size: 18px;
  font-weight: 700;
  color: #3D2B1F;
  padding: 24px 25px 12px;
}
@media (min-width: 768px) {
  .results-section-title {
    padding: 24px 50px 12px;
  }
}
@media (min-width: 1024px) {
  .results-section-title {
    padding: 24px 200px 12px;
  }
}

.featured-doctors {
  margin-top: 12px;
  margin-bottom: 28px;
  position: relative;
  overflow: hidden;
  padding: 20px 0 16px;
  touch-action: pan-y;
}
.featured-doctors__track {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  height: 420px;
}
@media (min-width: 1024px) {
  .featured-doctors__track {
    height: 550px;
  }
}
.featured-doctors__nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 12px;
}
.featured-doctors__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(139, 111, 94, 0.25);
  transition: all 0.3s ease;
  cursor: pointer;
  border: none;
  padding: 0;
}
.featured-doctors__dot.active {
  width: 20px;
  border-radius: 3px;
  background: #8B6F5E;
}

.featured-doctor-card {
  position: absolute;
  width: 240px;
  background: rgba(255, 255, 255, 0.85);
  border-radius: 32px;
  backdrop-filter: blur(8px);
  box-shadow: 0 2px 8px rgba(90, 60, 40, 0.08);
  padding: 16px 16px 20px;
  flex-shrink: 0;
  cursor: pointer;
  text-align: center;
  transition: transform 0.45s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.45s ease, box-shadow 0.45s ease, width 0.45s ease;
  user-select: none;
  will-change: transform, opacity;
  top: 50%;
  display: flex;
  flex-direction: column;
}
.featured-doctor-card[data-pos=center] {
  transform: translateY(-50%) translateX(0) scale(1);
  opacity: 1;
  z-index: 10;
  box-shadow: 0 12px 40px rgba(90, 60, 40, 0.18);
  width: 265px;
}
@media (min-width: 1024px) {
  .featured-doctor-card[data-pos=center] {
    width: 400px;
  }
}
.featured-doctor-card[data-pos=left] {
  transform: translateY(-50%) translateX(-205px) scale(0.82);
  opacity: 0.6;
  z-index: 5;
}
.featured-doctor-card[data-pos=right] {
  transform: translateY(-50%) translateX(205px) scale(0.82);
  opacity: 0.6;
  z-index: 5;
}
.featured-doctor-card[data-pos=far-left] {
  transform: translateY(-50%) translateX(-325px) scale(0.66);
  opacity: 0.2;
  z-index: 1;
}
.featured-doctor-card[data-pos=far-right] {
  transform: translateY(-50%) translateX(325px) scale(0.66);
  opacity: 0.2;
  z-index: 1;
}
.featured-doctor-card[data-pos=hidden] {
  opacity: 0;
  pointer-events: none;
  z-index: 0;
  transform: translateY(-50%) scale(0.5);
}
.featured-doctor-card__photo {
  width: 100%;
  height: 210px;
  border-radius: 24px;
  object-fit: cover;
  object-position: top center;
  background: linear-gradient(135deg, #C4A882, #8B6F5E);
  margin-bottom: 12px;
  transition: height 0.45s ease;
  flex-shrink: 0;
}
.featured-doctor-card[data-pos=center] .featured-doctor-card__photo {
  height: 230px;
}
@media (min-width: 1024px) {
  .featured-doctor-card[data-pos=center] .featured-doctor-card__photo {
    height: 400px;
  }
}
.featured-doctor-card__name {
  font-size: 13px;
  font-weight: 700;
  color: #3D2B1F;
  margin-bottom: 3px;
}
.featured-doctor-card__spec {
  font-size: 10px;
  color: #A89080;
  margin-bottom: 4px;
}
.featured-doctor-card__degree {
  font-size: 10px;
  color: #7B6354;
  line-height: 1.4;
  margin-bottom: 12px;
}
.featured-doctor-card__btn {
  display: none;
  width: 100%;
  padding: 10px 0;
  background: #8B6F5E;
  color: #FFFFFF;
  border: none;
  border-radius: 100px;
  font-size: 11px;
  font-weight: 600;
  font-family: "Montserrat", sans-serif;
  cursor: pointer;
  transition: background 0.2s ease;
  margin-top: auto;
}
.featured-doctor-card__btn:hover {
  background: #6B5040;
}
.featured-doctor-card[data-pos=center] .featured-doctor-card__btn {
  display: block;
}

.all-doctors-block {
  margin: 24px 25px 0;
  background: #6B5040;
  border-radius: 32px;
  padding: 24px 25px;
}
@media (min-width: 768px) {
  .all-doctors-block {
    margin: 24px 50px 0;
  }
}
@media (min-width: 1024px) {
  .all-doctors-block {
    margin: 24px 200px 0;
  }
}
.all-doctors-block__title {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.85);
  text-align: center;
  margin-bottom: 20px;
  line-height: 1.6;
}

.all-doctors-tab {
  flex-shrink: 0;
  padding: 8px 18px;
  border-radius: 100px;
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: rgba(255, 255, 255, 0.8);
}
.all-doctors-tab.active {
  background: #FFFFFF;
  color: #6B5040;
  border-color: #FFFFFF;
}

.doctors-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
@media (min-width: 1024px) {
  .doctors-list {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
}

.doctor-list-item {
  height: 122px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 24px;
  padding: 10px 14px;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
}
.doctor-list-item:hover {
  background: #FFFFFF;
  transform: translateX(2px);
}
.doctor-list-item__photo {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
  background: #C4A882;
}
.doctor-list-item__info {
  flex: 1;
}
.doctor-list-item__name {
  font-size: 11px;
  font-weight: 700;
  color: #3D2B1F;
  margin-bottom: 4px;
}
.doctor-list-item__spec {
  font-size: 10px;
  color: #A89080;
  margin-bottom: 8px;
}
.doctor-list-item__degree {
  font-size: 10px;
  color: #7B6354;
}
.doctor-list-item__btn {
  padding: 0;
  margin: 0;
}

.doctor-actions, .doctor-question-hint, .doctor-price, .doctor-about, .doctor-book-btn, .doctor-helps {
  margin: 0 25px 16px;
}
@media (min-width: 768px) {
  .doctor-actions, .doctor-question-hint, .doctor-price, .doctor-about, .doctor-book-btn, .doctor-helps {
    margin-left: 50px;
    margin-right: 50px;
  }
}
@media (min-width: 1024px) {
  .doctor-actions, .doctor-question-hint, .doctor-price, .doctor-about, .doctor-book-btn, .doctor-helps {
    margin-left: 200px;
    margin-right: 200px;
  }
}

.doctor-hero {
  position: relative;
  padding: 30px;
}
.doctor-hero__photo-wrap {
  width: 100%;
  height: 300px;
  overflow: hidden;
  border-radius: 32px;
}
@media (min-width: 1024px) {
  .doctor-hero__photo-wrap {
    height: 500px;
  }
}
.doctor-hero__photo {
  width: 100%;
  height: 300px;
  object-fit: cover;
  display: block;
  object-position: 50% 20%;
}
@media (min-width: 1024px) {
  .doctor-hero__photo {
    height: 400px;
  }
}
.doctor-hero__photo {
  border-radius: 24px;
}
.doctor-hero__card {
  margin: 24px 0 0;
  position: relative;
  z-index: 2;
  background: rgba(255, 255, 255, 0.92);
  border-radius: 32px;
  padding: 24px 25px;
  box-shadow: 0 4px 20px rgba(90, 60, 40, 0.12);
  backdrop-filter: blur(8px);
  margin-bottom: 16px;
}
@media (min-width: 768px) {
  .doctor-hero__card {
    margin-left: 150px;
    margin-right: 150px;
  }
}
@media (min-width: 1024px) {
  .doctor-hero__card {
    margin-left: 200px;
    margin-right: 200px;
    min-width: 400px;
  }
}
.doctor-hero__card {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.doctor-hero__name {
  font-size: 20px;
  font-weight: 700;
}
@media (min-width: 768px) {
  .doctor-hero__name {
    font-size: 20px;
  }
}
.doctor-hero__name {
  color: #3D2B1F;
  margin-bottom: 4px;
  margin-top: 24px;
}
.doctor-hero__spec {
  font-size: 13px;
  font-weight: 400;
  line-height: 1.6;
  color: #7B6354;
  margin-bottom: 20px;
  margin-bottom: 12px;
}
.doctor-hero__desc {
  font-size: 14px;
  font-weight: 400;
  line-height: 1.6;
  color: #7B6354;
}

.doctor-helps {
  background: rgba(255, 255, 255, 0.85);
  border-radius: 32px;
  backdrop-filter: blur(8px);
  box-shadow: 0 2px 8px rgba(90, 60, 40, 0.08);
  padding: 20px;
}
.doctor-helps__title {
  font-size: 16px;
  font-weight: 600;
  color: #3D2B1F;
  text-align: center;
  margin-bottom: 12px;
}
.doctor-helps__list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.doctor-helps__item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #7B6354;
}
.doctor-helps__item::before {
  content: "•";
  color: #8B6F5E;
  font-size: 18px;
  line-height: 1;
}

.doctor-about {
  background: rgba(255, 255, 255, 0.85);
  border-radius: 32px;
  backdrop-filter: blur(8px);
  box-shadow: 0 2px 8px rgba(90, 60, 40, 0.08);
  padding: 20px;
}
.doctor-about__title {
  font-size: 16px;
  font-weight: 600;
  color: #3D2B1F;
  text-align: center;
  margin-bottom: 12px;
}
.doctor-about__text {
  font-size: 14px;
  font-weight: 400;
  line-height: 1.6;
  color: #7B6354;
  margin-bottom: 16px;
}

.doctor-price {
  background: rgba(255, 255, 255, 0.85);
  border-radius: 32px;
  backdrop-filter: blur(8px);
  box-shadow: 0 2px 8px rgba(90, 60, 40, 0.08);
  padding: 20px;
  margin-bottom: 48px;
}
.doctor-price__title {
  font-size: 16px;
  font-weight: 600;
  color: #3D2B1F;
  margin-bottom: 8px;
}
.doctor-price__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
  color: #3D2B1F;
}
.doctor-price__value {
  font-weight: 700;
}

.doctor-question-hint {
  background: rgba(196, 168, 130, 0.15);
  border-radius: 32px;
  padding: 20px;
  text-align: center;
}
.doctor-question-hint__text {
  font-size: 14px;
  font-weight: 400;
  line-height: 1.6;
  color: #7B6354;
  margin-bottom: 16px;
}
.doctor-question-hint__text strong {
  color: #8B6F5E;
}

.doctor-actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.doctor-actions__hint {
  font-size: 11px;
  font-weight: 400;
  color: #A89080;
  line-height: 1.4;
  text-align: center;
  margin-top: 4px;
}

.doctor-reviews {
  padding: 30px 0 16px;
}
@media (min-width: 768px) {
  .doctor-reviews {
    padding: 0 50px 16px;
  }
}
.doctor-reviews__title {
  font-size: 18px;
  font-weight: 700;
  color: #3D2B1F;
  margin-bottom: 16px;
}
.doctor-reviews__slider {
  margin-top: 36px;
  margin-bottom: 28px;
  display: flex;
  gap: 12px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding-left: 25px;
  padding-bottom: 8px;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.doctor-reviews__slider::-webkit-scrollbar {
  display: none;
}
.doctor-reviews__slider > :first-child {
  margin-left: 25px;
}

.articles-hero {
  padding: 32px 25px 24px;
}
@media (min-width: 768px) {
  .articles-hero {
    padding-left: 50px;
    padding-right: 50px;
  }
}
@media (min-width: 1024px) {
  .articles-hero {
    padding-left: 200px;
    padding-right: 200px;
  }
}

.articles-grid {
  padding: 0 25px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 24px;
}
@media (min-width: 768px) {
  .articles-grid {
    padding: 0 50px;
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
}
@media (min-width: 1024px) {
  .articles-grid {
    padding: 0 200px;
    grid-template-columns: repeat(3, 1fr);
  }
}

.article-card-full {
  background: rgba(255, 255, 255, 0.85);
  border-radius: 32px;
  backdrop-filter: blur(8px);
  box-shadow: 0 2px 8px rgba(90, 60, 40, 0.08);
  overflow: hidden;
  cursor: pointer;
  transition: all 0.2s ease;
}
.article-card-full:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 20px rgba(90, 60, 40, 0.12);
}
.article-card-full__img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  background: linear-gradient(135deg, #C4A882, #8B6F5E);
}
.article-card-full__body {
  padding: 20px;
}
.article-card-full__meta {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}
.article-card-full__tag {
  display: inline-block;
  font-size: 10px;
  font-weight: 600;
  color: #8B6F5E;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  background: rgba(139, 111, 94, 0.1);
  padding: 3px 10px;
  border-radius: 100px;
}
.article-card-full__date {
  font-size: 10px;
  color: #A89080;
  line-height: 1.4;
}
.article-card-full__title {
  font-size: 16px;
  font-weight: 600;
  color: #3D2B1F;
  margin-bottom: 8px;
}
.article-card-full__excerpt {
  font-size: 13px;
  font-weight: 400;
  line-height: 1.6;
  color: #7B6354;
  margin-bottom: 20px;
  margin-bottom: 14px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.article-card-full__partner {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-top: 12px;
  border-top: 1px solid rgba(139, 111, 94, 0.2);
}
.article-card-full__partner-logo {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #8B6F5E;
}
.article-card-full__partner-name {
  font-size: 11px;
  font-weight: 400;
  color: #A89080;
  line-height: 1.4;
  font-weight: 600;
}

.article-detail__hero {
  position: relative;
  margin-bottom: 0;
}
.article-detail__img {
  width: 100%;
  height: 260px;
  object-fit: cover;
  background: linear-gradient(135deg, #C4A882, #8B6F5E);
}
.article-detail__card {
  margin: -28px 16px 0;
  position: relative;
  z-index: 2;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 32px;
  padding: 24px 25px;
  box-shadow: 0 4px 20px rgba(90, 60, 40, 0.12);
}
.article-detail__tag {
  display: inline-block;
  font-size: 10px;
  font-weight: 600;
  color: #8B6F5E;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  background: rgba(139, 111, 94, 0.1);
  padding: 3px 10px;
  border-radius: 100px;
  margin-bottom: 10px;
}
.article-detail__title {
  font-size: 20px;
  font-weight: 700;
}
@media (min-width: 768px) {
  .article-detail__title {
    font-size: 20px;
  }
}
.article-detail__title {
  color: #3D2B1F;
  margin-bottom: 12px;
}
.article-detail__subtitle {
  font-size: 13px;
  font-weight: 400;
  line-height: 1.6;
  color: #7B6354;
  margin-bottom: 20px;
  font-style: italic;
}
.article-detail__body {
  padding: 24px 25px;
}
@media (min-width: 768px) {
  .article-detail__body {
    padding-left: 50px;
    padding-right: 50px;
  }
}
@media (min-width: 1024px) {
  .article-detail__body {
    padding-left: 200px;
    padding-right: 200px;
  }
}
.article-detail__partner {
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(255, 255, 255, 0.7);
  border-radius: 24px;
  padding: 12px 16px;
  margin-bottom: 24px;
  border: 1px solid rgba(139, 111, 94, 0.2);
}
.article-detail__partner-logo {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #8B6F5E;
  flex-shrink: 0;
}
.article-detail__partner-name {
  font-size: 14px;
  font-weight: 600;
  color: #3D2B1F;
}
.article-detail__partner-label {
  font-size: 10px;
  color: #A89080;
  line-height: 1.4;
}

.article-doctors {
  padding: 32px 25px;
}
@media (min-width: 768px) {
  .article-doctors {
    padding: 32px 50px;
  }
}
@media (min-width: 1024px) {
  .article-doctors {
    padding: 32px 200px;
  }
}
.article-doctors__title {
  font-size: 18px;
  font-weight: 700;
  color: #3D2B1F;
  margin-bottom: 16px;
}

.legal-page {
  padding: 32px 25px;
}
@media (min-width: 768px) {
  .legal-page {
    padding: 40px;
  }
}
.legal-page__title {
  font-size: 20px;
  font-weight: 700;
}
@media (min-width: 768px) {
  .legal-page__title {
    font-size: 20px;
  }
}
.legal-page__title {
  color: #3D2B1F;
  margin-bottom: 8px;
}
.legal-page__date {
  font-size: 11px;
  font-weight: 400;
  color: #A89080;
  line-height: 1.4;
  margin-bottom: 28px;
}

.legal-content {
  font-size: 14px;
  font-weight: 400;
  line-height: 1.6;
  color: #7B6354;
  line-height: 1.8;
}
.legal-content h2 {
  font-size: 16px;
  font-weight: 600;
  color: #3D2B1F;
  margin: 24px 0 8px;
}
.legal-content p {
  margin-bottom: 12px;
}

.header--light .header__back,
.header--light .header__logo-link {
  color: #3D2B1F;
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
}
.header--light .header__back {
  opacity: 0.7;
}

.review-detail__card {
  margin: 48px 25px 48px;
  background: rgba(255, 255, 255, 0.88);
  border-radius: 32px;
  backdrop-filter: blur(8px);
  box-shadow: 0 2px 8px rgba(90, 60, 40, 0.08);
  padding: 24px;
}
@media (min-width: 768px) {
  .review-detail__card {
    margin: 0 50px 32px;
    padding: 32px;
  }
}

.review-detail__top {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}

.review-card__avatar--lg {
  width: 56px !important;
  height: 56px !important;
  font-size: 20px !important;
  flex-shrink: 0;
}

.review-detail__author {
  font-size: 16px;
  font-weight: 700;
  color: #3D2B1F;
  margin-bottom: 4px;
}

.review-detail__date {
  font-size: 11px;
  color: #A89080;
  margin-bottom: 4px;
}

.review-detail__stars {
  color: #E8B84B;
  font-size: 14px;
  letter-spacing: 2px;
}

.review-detail__title {
  font-size: 20px;
  font-weight: 700;
  color: #3D2B1F;
  line-height: 1.2;
  margin-bottom: 48px;
  margin-top: 48px;
  text-align: center;
}

.review-detail__text p {
  font-size: 14px;
  color: #7B6354;
  line-height: 1.6;
  margin-bottom: 16px;
  text-align: left;
}
.review-detail__text p:last-child {
  margin-bottom: 0;
}

.review-detail__doctor {
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid rgba(139, 111, 94, 0.2);
}

.review-detail__doctor-label {
  font-size: 11px;
  font-weight: 600;
  color: #A89080;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 10px;
}

.review-detail__doctor-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  background: rgba(255, 255, 255, 0.6);
  border-radius: 24px;
  text-decoration: none;
  transition: background 0.2s ease;
}
.review-detail__doctor-card:hover {
  background: rgba(255, 255, 255, 0.9);
}

.review-detail__doctor-btn {
  margin-left: auto;
  flex-shrink: 0;
  font-size: 10px;
  font-weight: 600;
  color: #3D2B1F;
  background: #F5EDE3;
  border: 1px solid rgba(139, 111, 94, 0.2);
  border-radius: 100px;
  padding: 6px 14px;
  white-space: nowrap;
}

.all-specialists-btn {
  padding: 0 25px 16px;
}
@media (min-width: 768px) {
  .all-specialists-btn {
    padding: 0 50px 16px;
  }
}
@media (min-width: 1024px) {
  .all-specialists-btn {
    padding: 0 200px 16px;
  }
}

/*# sourceMappingURL=main.css.map */
````

## File: frontend/css/main.css.map
````
{"version":3,"sourceRoot":"","sources":["scss/_reset.scss","scss/_variables.scss","scss/_typography.scss","scss/_mixins.scss","scss/_layout.scss","scss/_components.scss","scss/_pages.scss"],"names":[],"mappings":";AAIA;EACE;EACA;EACA;;;AAGF;EACE;EACA;;;AAGF;EAAW;EAAgB;;;AAE3B;EAAI;EAAuB;EAAgB,WCSnC;EDTsD,aCqB/C;;;ADnBf;EACE,aCDK;EDEL;EACA;EACA;;;AAGF;EACE,aCRK;EDSL;EACA;;;AAGF;EAAS;;;AE2CT;EACE,aDzDK;EC0DL,WDrDM;ECsDN,aDzCa;EC0Cb,aDjCW;ECkCX,ODrEe;ECsEf;;;AAIF;EACE,aDnEK;ECoEL,OD/Ee;ECgFf,aD5CW;EC6CX,eD9BM;EC+BN;;;AAGF;EArFE;EACA,aD+Ba;EC9Bb;;ACLU;EDwFZ;IAlFgB,WDqBR;;;AE1BI;EDuFZ;IAjFgB,WDoBR;;;AC6DR;EAAsC;EAA0B,eD/BxD;EC+B+E,aDvDxE;;;ACwDf;EA9EE,WDYM;ECXN,aDuBa;;AEnCH;EDyFZ;IA5EgB,WDUR;;;;ACmER;EAzEE,WDKM;ECJN,aDiBa;;;ACwDf;EArEE,WDDM;ECEN,aDWa;;;AC0Df;EAjEE,WDPM;ECQN,aDMa;;;AC4Df;EACE;EACA,eD7CM;EC8CN,aDlEa;ECmEb,aDzDW;;AC0DX;EAAe;;AALjB;EAME;;ACpGU;ED8FZ;IAOgB,WDhFR;;;AEpBI;ED6FZ;IAQgB,WDhFR;;;;ACqFR;EAxGE;EACA,aD+Ba;EC9Bb;;ACLU;ED2GZ;IArGgB,WDqBR;;;AE1BI;ED0GZ;IApGgB,WDoBR;;;;ACiFR;EAjGE,WDYM;ECXN,aDuBa;;AEnCH;ED4GZ;IA/FgB,WDUR;;;;ACsFR;EA5FE,WDKM;ECJN,aDiBa;;;AC2Ef;EAxFE,WDDM;ECEN,aDWa;;;AC6Ef;EApFE,WDPM;ECQN,aDMa;;;AC+Ef;EAjFE,WDZM;ECaN,aDDa;ECEb,aDOW;ECNX,OD5Be;;;AC2GjB;EA3EE,WDpBM;ECqBN,aDRa;ECSb;EACA,ODnCe;ECoCf,eDQM;;;ACgER;EApEE,WD7BM;EC8BN,aDhBa;ECiBb,ODzCe;EC0Cf,aDVW;;;AC4Eb;EA9DE,WDrCM;ECsCN,OD/Ce;ECgDf,aDhBW;;;AC6Eb;EAzDE,WD3CM;EC4CN,aD1Ba;EC2Bb,OD5De;EC6Df;EACA;EACA,eDpBM;;;AC0ER;EAAgB;;;AAChB;EAAgB,ODtHC;;;ACuHjB;EAAgB,ODjHC;;;ACkHjB;EAAgB,ODnHC;;;ACqHjB;EAAe;;;AACf;EAAe;;;AACf;EAAe;;;AAEf;EAAe,aDhGA;;;ACiGf;EAAe,aDhGA;;;ACiGf;EAAe,aDhGA;;;ACiGf;EAAe,aDhGA;;;ACiGf;EAAe,aDhGA;;;ACmGf;EA5HE,WDYM;ECXN,aDuBa;;AEnCH;EDuIZ;IA1HgB,WDUR;;;ACgHR;EAGE;;;AAGF;EAtGE,WDpBM;ECqBN,aDRa;ECSb;EACA,ODnCe;ECoCf,eDQM;EC4FN;EACA,eD1FM;;;AC8FR;EACE,WD1HM;EC2HN,aDtHa;ECuHb,ODlJe;ECmJf;;ACxJU;EDoJZ;IAKgB;;;ACxJJ;EDmJZ;IAMgB;;;;AAIhB;EACE,WDrIM;ECsIN,aDjIa;ECkIb,aD1HW;EC2HX,OD7Je;EC8Jf,eD/GM;;;ACkHR;EACE,WDpJM;ECqJN,aDzIa;EC0Ib,ODpKe;ECqKf,aDlIW;ECmIX;;;AAIF;EACE,WD5JM;EC6JN,OD3Ke;EC4Kf,aDxIW;;AC0IX;EAnKA,WDKM;ECJN,aDiBa;ECiJO;;AACpB;EA/JA,WDDM;ECEN,aDWa;ECmJO;;AACpB;EAAK,eDpIC;;ACsIN;EAAK,cD1IC;EC0IoB,eDtIpB;;ACuIN;EACE;EACA,KD7II;EC8IJ,eD9II;;AC+IJ;EAAY;EAAc,OD3Lb;EC2LgC;;AAG/C;EAAS,aD7JI;EC6JmB,OD1LjB;;AC4Lf;EACE;EACA;EACA;EACA;EACA;EACA;;;AAGJ;EACE,ODvMe;;;AGPjB;EACE,kBHCe;EGAf;EACA;EACA;;AAEA;EANF;IAOI;;;AAPJ;EASE;;;AAEF;EACE;EACA;;AAGA;EACE;EACA;EACA;EACA;EACA;EACA;;;AAIJ;EACE;EACA;;;AAGF;EACE;EACA;EACA;EACA;;ADjCU;EC6BZ;IAKgB;;;ADjCJ;EC4BZ;IAMgB;;;;AAKhB;EACE;EACA;EACE;EACF;EACA;;AD7CU;ECwCZ;IAQI;IACA;;;ADhDQ;ECuCZ;IAYI;IACA;;;;AAKJ;EACE;EACA;EACA;EACA;EACA;EACA;EDpBA;EACA;EACA;ECoBA;;ADlEU;EC0DZ;IAUgB;IAA4B;;;ADnEhC;ECyDZ;IAWgB;IAA6B;;;AAE3C;EACE;EACA;EACA,KH5BI;EG6BJ;EACA;EACA,eHbK;EGcL;EACA,WH1DI;EG2DJ,aH/CW;EGgDX,OH5Ea;EG6Eb;EACA;;AAEA;EAAU;;AAEV;EAAM;EAAa;;;AAMvB;EACE,YH3Fe;EG4Ff;EACA;EACA;;ADjGU;EC6FZ;IAOI;IACA;IACA;IACA,KHjDI;;;AErDI;EC4FZ;IAagB;;;AAEd;EACE,WH1FI;EG2FJ,aH5EW;EG6EX,OH1Ga;EG2Gb,eH9DI;;AGiEN;EACE;EACA;EACA,KHxEI;EGyEJ,eHpEI;;AGuEN;EACE,WHzGI;EG0GJ;EACA;;AACA;EAAU,OHzHG;;AG4Hf;EACE,WHhHI;EGiHJ,aHjGW;EGkGX;EACA,eHvFI;EGwFJ,YHzFI;;AG4FN;EACE,WHzHI;EG0HJ;EACA,aHnGS;EGoGT,YH1FI;EG2FJ,aH5FI;EG6FJ;;AD/IQ;ECyIV;IAOgB;;;AAGhB;EACE,WHlII;EGmIJ;EACA,YHpGI;EGqGJ;;ADvJQ;ECmJV;IAKgB;;;;ACvJlB;EACE;EACA;EACA;EACA,KJyCM;EIxCN;EACA,eJyDO;EIxDP,WJYM;EIXN,aJyBa;EIxBb,aJIK;EIHL;EACA;EACA;EACA;;AAEA;EACE,YJfa;EIgBb,OJba;EIcb,YJgDQ;;AI/CR;EACE,YJlBW;EImBX;EACA,YJ6CM;;AIzCV;EACE;EACA,OJvBa;EIwBb;;AACA;EAAU;;AAGZ;EACE;EACA,OJ/Ba;EIgCb;;AACA;EAAU;;AAGZ;EAAU;;AAEV;EACE;EACA,WJ3BI;;;AIiCR;EFvBE;EACA,eFkCO;EEjCP;EACA,YFoCU;EIdV,SJFM;;;AIOR;EACE;EACA;EACA;;;AAKF;EACE;EACA,KJdM;EIeN;EACA;EACA;;AACA;EAAU;;;AAGZ;EACE;IAAO;;EACP;IAAO;;;AAGT;EFpCE;EACA;EACA;EEoCA,KJpCM;EIqCN;EACA,eJvBO;EIwBP;EACA,WJnEM;EIoEN,aJrDa;EIsDb,OJlFe;EImFf;EACA;;AAEA;EAAM;EAAc;;;AAKtB;EACE;;AACA;EAAe;;;AAGjB;EACE;EFpDA;EACA;EACA;EEoDA;EACA,WJtFM;EIuFN,aJzEa;EI0Eb,OJtGe;EIuGf;EACA;EACA;;;AAGF;EACE,WJ7FM;EI8FN,OJ5Ge;EI6Gf;;AACA;EAAyB;;;AAG3B;EACE;EACA;EACA;;AACA;EAAyB;;AAEzB;EACE,gBJ/EI;EIgFJ,WJ9GI;EI+GJ,OJ3Ha;EI4Hb,aJzFS;;;AI+Fb;EAAc,eJxFN;;;AI0FR;EACE;EACA,WJ3HM;EI4HN,aJ5Ga;EI6Gb,OJzIe;EI0If;;;AAGF;EACE;EACA;EACA;EACA,eJzFO;EI0FP;EACA,WJrIM;EIsIN,aJ5IK;EI6IL,OJrJe;EIsJf;;AAEA;EAAU,cJ5JK;;AI6Jf;EAAiB,OJvJF;;;AI2JjB;EAAoC;EAAkB;;;AAEtD;EACE;EACA;EACA,KJzHM;EI0HN,eJtHM;;AIwHN;EACE;EAAa;EACb;EACA;EACA,cJ7Ka;;AIgLf;EACE,WJlKI;EImKJ,OJ7Ka;EI8Kb,aJ5IS;;AI6IT;EAAI,OJpLS;EIoLU;;;AAM3B;EACE;EACA;EACA;EACA;EACA;EACA;EACA;EACA;EACA;EACA;;AAEA;EAAS;EAAY;;AFxMX;EE4LZ;IAagB;;;;AAGhB;EACE;EACA,YJ9Me;EI+Mf;EACA;EACA;EACA;EACA;EACA;EACA;EACA;;AAEA;EAAwB;;AFxNd;EE4MZ;IAeI;IACA;IACA,eJ9JK;II+JL;;EACA;IAAwB;;;AAG1B;EACE;EAAa;EACb;EACA;EACA;;AAIF;EHzNA,WDKM;ECJN,aDiBa;EIyMX,OJtOa;EIuOb;;AAGF;EHzMA,WDpBM;ECqBN,aDRa;ECSb;EACA,ODnCe;ECoCf,eDQM;;AIiMN;EACE;EACA;EACA;;AACA;EAAS;;AAET;EAAU;EAAiB,eJxMvB;;AIyMJ;EH1OF,WDKM;ECJN,aDiBa;EIwNc,OJrPZ;EIqP4B,eJ7MrC;;AI8MJ;EHrNF,WDpBM;ECqBN,aDRa;ECSb;EACA,ODnCe;ECoCf,eDQM;;;AI+MR;EACE;EACA,YJjQe;EIkQf,eJtMO;EIuMP;EACA;EACA,OJnQe;;AELL;EEkQZ;IAQgB;;;AFzQJ;EEiQZ;IASgB;;;AAEd;EACE,WJxPI;EIyPJ,aJ5OW;EI6OX,eJ9NI;EI+NJ,OJ5Qa;;AI+Qf;EACE,WJnQI;EIoQJ;EACA,eJpOI;EIqOJ,aJ/OS;;;AIqPb;EACE;EACA;EACA;;AAEA;EAAY;EAAY;;AAGtB;EAAqB;;AAArB;EAAqB;;AAArB;EAAqB;;AAArB;EAAqB;;AAArB;EAAqB;;AAArB;EAAqB;;;ACrSzB;EACE;EACA;EACA,KL2CM;EK1CN;;AHLU;EGCZ;IAOI;IAGA;IACA,KL6CI;;;AExDI;EGAZ;IAcgB;;;AAEd;EACE;EACA;EACA,KL4BI;;AEhDI;EGiBV;IAIgB;;;AAGhB;EACE;;AAEF;EACE,OLvBa;EKwBb,YLHI;EKIJ;EACA,aLCW;EKAX,WLPI;;AKUN;EACE;;;AAIJ;EACE;;AAEA;EACE;;AAEF;EACE;;;AAIJ;EACE;;AHpDU;EGmDZ;IAEgB;IAAoC;;;AHpDxC;EGkDZ;IAGgB;IAAoC;;;AAElD;EACE;EACA;EACA,KLHI;;AExDI;EGwDV;IAIgB;IAAe;IAAgC,KLNzD;;;AKSN;EHnCA;EACA,eFiCO;EEhCP;EACA,YFoCU;EKFR;EACA,SLfI;EEAN;EACA;EACA;EGeE;EACA;;AAEA;EACE;EACA;EACA,YLNM;;AKSR;EACE;EACA,aL7CS;EK8CT,OL1EW;;AK6Eb;EACE,WLlEE;EKmEF,OL7EW;EK8EX,YLzCE;;AK4CJ;EACE,WLpEE;EKqEF,OLzFW;;AK0FX;EAAM;;;AAOZ;EACE,aL7CM;EK8CN,gBL9CM;;;AKoDN;EACE;;AH5GQ;EG2GV;IAEgB;;;AH5GN;EG0GV;IAGgB;;;AAGhB;EHrGA,YF2CM;EE1CN,eFwCM;EEvCN;EACA,KFiCM;EEhCN;EACA;EACA,qBF6DW;EE5DX,gBF2BM;EEzCN;EACA;;AACA;EAAuB;;AAcvB;EACE,aFyDS;;AKkCX;EAEE;;AHnHQ;EGiHV;IAGgB;;;AHnHN;EGgHV;IAIgB;;;AAIhB;EACE;EACA;;;AAIJ;EACE;EHpGA;EACA,eFiCO;EEhCP;EACA,YFoCU;EK+DV,SL/EM;EKgFN;EACA;EACA;EACA;;AACA;EACA,aLzDW;;AK4DX;EACE;EACA;EACA,KL/FI;EKgGJ,eL/FI;;AKkGN;EHxFA,OGyFkB;EHxFlB,QGwFkB;EHvFlB;EACA;EACA;EAlBA;EACA;EACA;EGuGE,YLjJa;EKkJb,WLlII;EKmIJ,aLpHW;EKqHX,OLnJa;;AKsJf;EAAY,WLxIN;EKwIyB,aLzHlB;EKyH6C,OLrJ3C;;AKuJf;EACE;EACA;EACA,KLnHI;EKoHJ,WL/II;EKgJJ,OL1Ja;;AK6Jf;EAAW;EAAgB,WLnJrB;;AKqJN;EACE,WLpJI;EKqJJ,aLvIW;EKwIX,OLpKa;EKqKb,eL7HI;EK8HJ,aLpIS;;AKuIX;EACE,WL9JI;EK+JJ,OL1Ka;EK2Kb,aLzIS;EE0BX;EACA,oBG+GiB;EH9GjB;EACA;EG8GE,eLjII;;AKoIN;EACE;EACA;EACA,KL5II;EK6IJ,aL3II;EK4IJ;;AAEA;EHpIF,OGoI6B;EHnI7B,QGmI6B;EHlI7B;EACA;EACA;EGgIoC,YL7LrB;;AK8Lb;EAAW,WL9KP;EK8K0B,aL7JnB;EK6J8C,OLzL5C;;AK0Lb;EAAW,WL/KP;EK+K0B,OLxLjB;;AK+Kf;EAWE;EACA,eLhJI;;AKmJN;EACE;EACA;EACA;EACA;EACA;EACA;EACA;EACA;EACA;EACA;EACA;EACA;EACA;EACA;;AAEA;EACE;EACA;;;AAKN;EAEE;EACA;EACA;;AAGA;EACE;EACA,eLnLI;;AEnDI;EGoOV;IAIgB;;;AHvON;EGmOV;IAKgB;;;AAEhB;EACE,OLvOa;;AKyOf;EACE,OL1Oa;;AK6Of;EHtOA,YF2CM;EE1CN,eFwCM;EEvCN;EACA,KFiCM;EEhCN;EACA;EACA,qBF6DW;EE5DX,gBF2BM;EEzCN;EACA;;AACA;EAAuB;;AAcvB;EACE,aFyDS;;AKmKX;EAEE;;AHpPQ;EGkPV;IAIgB;;;AHrPN;EGiPV;IAKgB;;;AAGhB;EACE;EACA;EACA,YL1MI;;;AKiNR;EACE;EACA;EACA,eLzMO;EK0MP;EACA;EACA;EACA,YLxMU;EKyMV;EACA;;AAEA;EAAU;EAAa;EAAe;EAAmB,YL9Q1C;;AK+Qf;EAAU,SLhOJ;;AKiON;EAAU,WL9PJ;EK8PuB,aL/OhB;EK+O2C,OL3QzC;EK2QyD,eLpOlE;;AKqON;EAAW,WLhQL;EKgQwB,OL3Qf;EK2QqC;EAAkB;;;AAGxE;EACE;EACA;EACA;;AHxRU;EGqRZ;IAIgB,cLzMH;IKyM8B,eLzM9B;;;AE/ED;EGoRZ;IAKgB,cLzMH;IKyM8B,eLzM9B;;;AK2MX;EACE;EACA;EACA,KL7OI;;AElDI;EG4RV;IAIgB;;;;AAIlB;EACE;EACA;EACA;EACA;EACA,KL5PM;EK6PN,eL3PM;;AK6PN;EAAY;EAAa;EAAc;;AACvC;EAAY,WLpRN;EKoRyB,aL5QlB;EK4Q2C,OLvSzC;EKuSyD;EAAW;;AACnF;EAAY,WLxRN;EKwRyB,OLxShB;EKwSgC;EAAoB;EAAW;;;AAGhF;EACE;;AHlTU;EGiTZ;IAEgB,cLnOH;IKmO8B,eLnO9B;;;AE/ED;EGgTZ;IAGgB,cLnOH;IKmO8B,eLnO9B;;;AKqOX;EACE;EACA;EACA;EACA,gBL7QI;EExCN;EACA;;AACA;EAAuB;;;AGwTzB;EACE;EACA;EACA;EACA;;AACA;EH1QA,OG0Q2B;EHzQ3B,QGyQ2B;EHxQ3B;EACA;EACA;EGsQmC,YLhUpB;EKgU2C;;AAC1D;EAAW,WLhTL;EKgTwB,aLnSjB;EKmS4C,OL/T1C;EK+T0D,QLtRnE;;AKuRN;EAAW,WLpTL;EKoTwB,OL9Tf;EK8TqC;;;AAGtD;EACE;EACA;;AH3UU;EGyUZ;IAGgB,cL5PH;IK4P8B,eL5P9B;;;AE/ED;EGwUZ;IAIgB,cL5PH;IK4P8B,eL5P9B;;;AK8PX;EAAU;EAAe;EAAwB,KL/R3C;;;AKqSN;EACE;EACA,eLpSI;;AEnDI;EGqVV;IAGgB;;;AHvVN;EGoVV;IAIgB;;;AAGhB;EHhVA,YF2CM;EE1CN,eFwCM;EEvCN;EACA,KFiCM;EEhCN;EACA;EACA,qBF6DW;EE5DX,gBF2BM;EEzCN;EACA;;AACA;EAAuB;;AAcvB;EACE,aFyDS;;AK6QX;EAEE;;AH9VQ;EG4VV;IAGgB;;;AH9VN;EG2VV;IAIgB;;;;AAIlB;EACE;EACA;EACA,eLzSO;EK0SP;EACA;EACA;EACA,YLxSU;EKySV;EACA;EAEA;EACA;;AAEA;EAAU;;AAEV;EACE;EACA;EACA;EACA,YLpXa;;AKuXf;EACE,SL5UI;EK6UJ;EACA;EACA;;AAGF;EJtUA,WD3CM;EC4CN,aD1Ba;EC2Bb,OD5De;EC6Df;EACA;EACA,eDpBM;;AKuVN;EACE,WLlXI;EKmXJ,aLpWW;EKqWX,OLjYa;EKkYb,aLhWS;EKiWT,eLxVI;EEkBN;EACA,oBGsUiB;EHrUjB;EACA;;AGuUA;EACE,WL3XI;EK4XJ,aL7WW;EK8WX,OL9Ya;EK+Yb;EACA,eLlVK;EKmVL;EAEA;EACA;EACA;EACA;;;AAMJ;EACE;EACA;;AHhaU;EG8ZZ;IAGgB,cLjVH;IKiV8B,eLjV9B;;;AE/ED;EG6ZZ;IAIgB,cLjVH;IKiV8B,eLjV9B;;;;AKoVb;EACE;EACA;EACA;EACA,KL1XM;;AE/CI;EGqaZ;IAMgB;IAA6B;IAAe;;;AH1ahD;EGoaZ;IAOgB;IAA6B;;;;AAG7C;EACE;EACA;EACA;EACA,eLnXO;EKoXP;EACA,WLjaM;EKkaN,aLrZa;EKsZb,OLjbe;EKkbf;EACA;EACA;EACA;EACA;;AH5bU;EG+aZ;IAcgB;;;AH5bJ;EG8aZ;IAegB;;;AAEd;EACE,YL/ba;EKgcb,OL7ba;EK8bb,cLjca;EKkcb;;;AAMJ;EAEE;;AH5cU;EG0cZ;IAGgB,cL7XH;IK6X8B,eL7X9B;;;AE/ED;EGycZ;IAIgB,cL7XH;IK6X8B,eL7X9B;;;AK+XX;EAAY;EAAoB,eL1Z1B;;;AK6ZR;EACE;EACA,KLvaM;EKwaN,eLhaM;;AKkaN;EACE;EACA;EACA;EACA;EACA;;AACA;EAAW,YL5dE;;;AKgejB;EACE;EACA;;AACA;EAAW;;;AAGb;EACE;IAAO;IAA6B;;EACpC;IAAO;IAA6B;;;AAGtC;EHjdE;EACA,eFkCO;EEjCP;EACA,YFoCU;EK4aV;;AAEA;EJheA,WDKM;ECJN,aDiBa;EKgdX,OL7ea;EK8eb;EACA,eLjcI;;;AKqcR;EACE;EACA;EACA,KL7cM;EK8cN,eLzcM;;;AK4cR;EACE;EACA;EACA,KLndM;EKodN;EACA;EACA,eLtcO;EKucP;EACA;EACA;;AAEA;EAAmB,cLzgBJ;EKygB8B;;AAC7C;EAAmB,cL1gBJ;EK0gB8B;;AAE7C;EHleA;EACA;EACA;EGkeE;EAAa;EACb;EACA;EACA;EACA;;AAEA;EACE,cLrhBW;EKshBX,YLthBW;;AKuhBX;EAAW;EAAa;EAAY;EAAa,YLphBtC;EKohB4D;;AAI3E;EAAW,WLzgBL;EKygBwB,OLvhBf;;;AK0hBjB;EACE;EACA;EACA;;AACA;EAAW;;AAEX;EH1gBA;EACA,eFkCO;EEjCP;EACA,YFoCU;EKme6B;;AACvC;EJ5hBA,WDYM;ECXN,aDuBa;;AEnCH;EGuiBV;IJ1hBc,WDUR;;;AKghBN;EAA0B,OLjiBX;EKiiB2B,eLrfpC;;AKsfN;EJxgBA,WDZM;ECaN,aDDa;ECEb,aDOW;ECNX,OD5Be;EKiiBa,aL/fjB;;AKigBX;EAAU;EAAe;EAAyB,KL5f5C;EK4fwD,YLrfxD;;AKsfN;EACE;EAAa;EACb;EACA,YL5iBa;EK6iBb;;AACA;EAAiB;;AACjB;EAAiB;;;AAIrB;EACE;IAAgB;IAAuB;;EACvC;IAAiB;IAAuB;;;AAK1C;EACE;EACA;;AH9jBU;EG4jBZ;IAGgB,cL/eH;IK+e8B,eL/e9B;;;AE/ED;EG2jBZ;IAIgB,cL/eH;IK+e8B,eL/e9B;;;;AKmfb;EACE;EACA,KLxhBM;EKyhBN;EACA;EACA;EHpkBA;EACA;;AACA;EAAuB;;AAPb;EGokBZ;IAOgB;;;AH1kBJ;EGmkBZ;IAQgB;;;;AAMhB;EACE;EACA;EACA,eLrhBO;EKshBP,WLnkBM;EKokBN,aLtjBa;EKujBb;EACA;EACA;EACA;EACA,OLtlBe;;AKulBf;EAAW,YL3lBI;EK2lBoB,OLxlBpB;EKwlBqC,cL3lBrC;;;AK8lBjB;EJ/kBE,WDKM;ECJN,aDiBa;EK+jBb,OL5lBe;EK6lBf;;AHnmBU;EGgmBZ;IAIgB;;;AHnmBJ;EG+lBZ;IAKgB;;;;AAGhB;EACE,YLzjBM;EK0jBN,eLrjBM;EKsjBN;EACA;EACA;EACA;;AAEA;EACE;EACA;EACA;EACA;EACA;;AHpnBQ;EG+mBV;IAMgB;;;AAGhB;EACE;EACA;EACA;EACA,KL9kBI;EK+kBJ,YL9kBI;;AKilBN;EACE;EACA;EACA;EACA;EACA;EACA;EACA;EACA;;AAEA;EACE;EACA;EACA,YL5oBW;;;AKipBjB;EACE;EACA;EHznBA;EACA,eFkCO;EEjCP;EACA,YFoCU;EKolBV;EACA;EACA;EACA;EACA,YACE;EAIF;EACA;EACA;EACA;EACA;;AAGA;EACE;EACA;EACA;EACA;EACA;;AH3qBQ;EGsqBV;IAMgB;;;AAGhB;EACE;EACA;EACA;;AAEF;EACE;EACA;EACA;;AAEF;EACE;EACA;EACA;;AAEF;EACE;EACA;EACA;;AAEF;EACE;EACA;EACA;EACA;;AAGF;EACE;EACA;EACA,eLhpBK;EKipBL;EACA;EACA;EACA,eLlqBI;EKmqBJ;EACA;;AAEF;EACE;;AHttBQ;EGqtBV;IAEgB;;;AAGhB;EACE,WLzsBI;EK0sBJ,aL1rBW;EK2rBX,OLxtBa;EKytBb;;AAGF;EACE,WLltBI;EKmtBJ,OL5tBa;EK6tBb,eLxrBI;;AK2rBN;EACE,WLxtBI;EKytBJ,OLnuBa;EKouBb,aLnsBS;EKosBT,eL5rBI;;AK+rBN;EACE;EACA;EACA;EACA,YLjvBa;EKkvBb,OL/uBa;EKgvBb;EACA,eLtrBK;EKurBL,WLruBI;EKsuBJ,aLttBW;EKutBX;EACA;EACA;EACA;;AAEA;EAAU,YL3vBG;;AK6vBf;EACE;;;AAIJ;EACE;EACA,YLpwBe;EKqwBf,eLzsBO;EK0sBP;;AHzwBU;EGqwBZ;IAKgB;;;AHzwBJ;EGowBZ;IAMgB;;;AAEd;EAAW,WLzvBL;EKyvBwB;EAA+B;EAAoB,eL1tB3E;EK0tBkG,aLpuB7F;;;AKuuBb;EACE;EACA;EACA,eLntBO;EKotBP,WLlwBM;EKmwBN,aLpvBa;EKqvBb;EACA;EACA;EACA;EACA;;AACA;EAAW,YLtxBI;EKsxBkB,OLxxBlB;EKwxB0C,cLtxB1C;;;AKyxBjB;EACE;EACA;EACA,KLlvBM;;AE9CI;EG6xBZ;IAIgB;IAAe;;;;AAG/B;EACE;EACA;EACA,eL1uBO;EK2uBP;EACA;EACA;EACA,KL5vBM;EK6vBN;EACA;;AACA;EAAU,YL1yBK;EK0yBiB;;AAEhC;EHvvBA,OGuvB4B;EHtvB5B,QGsvB4B;EHrvB5B;EACA;EACA;EGmvBmC,YL7yBpB;;AK8yBf;EAAY;;AACZ;EAAY,WLjyBN;EKiyByB,aLhxBlB;EKgxByC,OL7yBvC;EK6yBuD;;AACtE;EAAY,WLnyBN;EKmyByB,OL5yBhB;EK4yBsC;;AACrD;EAAY,WLpyBN;EKoyByB,OL9yBhB;;AK+yBf;EAEE;EACA;;;AAOJ;EACE;;AHj0BU;EGg0BZ;IAEgB,aLlvBH;IKkvB4B,cLlvB5B;;;AE/ED;EG+zBZ;IAGgB,aLlvBH;IKkvB6B,cLlvB7B;;;;AKqvBb;EACE;EACA;;AAIA;EACE;EACA;EACA;EACA,eLjxBK;;AE9DG;EG20BV;IAOI;;;AAIJ;EACE;EACA;EACA;EACA;EACA;;AH31BQ;EGs1BV;IAMgB;;;AANhB;EAOE;;AAGF;EACE;EACA;EACA;EACA;EACA,eLvyBK;EKwyBL;EACA,YLpyBQ;EKqyBR;EACA,eLxzBI;;AElDI;EGi2BV;IAUgB;IAA+B;;;AH12BrC;EGg2BV;IAWgB;IAA4B;IAA6B;;;AAXzE;EAYE;EACA;EACA;;AAKF;EJz2BA,WDYM;ECXN,aDuBa;;AEnCH;EGo3BV;IJv2Bc,WDUR;;;AK61BN;EAAyB,OL92BV;EK82B0B,eLv0BnC;EKu0ByD,YLh0BzD;;AKi0BN;EJ90BA,WDpBM;ECqBN,aDRa;ECSb;EACA,ODnCe;ECoCf,eDQM;EKk0ByB,eLr0BzB;;AKs0BN;EJt1BA,WDZM;ECaN,aDDa;ECEb,aDOW;ECNX,OD5Be;;;AKk3BjB;EH71BE;EACA,eFkCO;EEjCP;EACA,YFoCU;EKyzBV,SLz0BM;;AK20BN;EJx2BA,WDDM;ECEN,aDWa;EK41Ba,OLx3BX;EKw3B2B;EAAoB,eL90BxD;;AK+0BN;EAAW;EAAe;EAAwB,KLj1B5C;;AKk1BN;EACE;EACA;EACA,KLr1BI;EKs1BJ,WLj3BI;EKk3BJ,OL93Ba;;AK+3Bb;EAAY;EAAc,OLp4Bb;EKo4BgC,WLh3BzC;EKg3B4D;;;AAMpE;EHh3BE;EACA,eFkCO;EEjCP;EACA,YFoCU;EK40BV,SL51BM;;AK81BN;EJ33BA,WDDM;ECEN,aDWa;EK+2Ba,OL34BX;EK24B2B;EAAoB,eLj2BxD;;AKk2BN;EJl3BA,WDZM;ECaN,aDDa;ECEb,aDOW;ECNX,OD5Be;EK24Ba,eLh2BtB;;;AKm2BR;EHz3BE;EACA,eFkCO;EEjCP;EACA,YFoCU;EKq1BV,SLr2BM;EKs2BN,eLh2BM;;AKk2BN;EJr4BA,WDDM;ECEN,aDWa;EKy3Ba,OLr5BX;EKq5B2B,eL72BpC;;AK82BN;EHz2BA;EACA;EACA;EGu2BkC,WLx4B5B;EKw4B+C,OLt5BtC;;AKu5Bf;EAAW,aL13BE;;;AK63Bf;EAEE;EACA,eLp2BO;EKq2BP,SLj3BM;EKk3BN;;AAGA;EJx4BA,WDZM;ECaN,aDDa;ECEb,aDOW;ECNX,OD5Be;EKm6Bb,eLx3BI;;AKy3BJ;EAAS,OLz6BI;;;AK66BjB;EAEE;EACA;EACA,KLn4BM;;AKq4BN;EJt4BA,WD7BM;EC8BN,aDhBa;ECiBb,ODzCe;EC0Cf,aDVW;EK64BmB;EAAoB,YLx4B5C;;;AK24BR;EACE;;AHz7BU;EGw7BZ;IAEgB;;;AAEd;EJ36BA,WDKM;ECJN,aDiBa;EKy5Bc,OLt7BZ;EKs7B4B,eL14BrC;;AK24BN;EHj7BA,YF2CM;EE1CN,eFwCM;EEvCN;EACA,KFiCM;EEhCN;EACA;EACA,qBF6DW;EE5DX,gBF2BM;EEzCN;EACA;;AACA;EAAuB;;AAcvB;EACE,aFyDS;;;AKm3Bb;EACE;;AHn8BU;EGk8BZ;IAEgB,cLp3BH;IKo3B8B,eLp3B9B;;;AE/ED;EGi8BZ;IAGgB,cLp3BH;IKo3B8B,eLp3B9B;;;;AKu3Bb;EACE;EACA;EACA;EACA,KL15BM;EK25BN,eLz5BM;;AEpDI;EGw8BZ;IAMgB;IAAwB;IAAe;;;AH78B3C;EGu8BZ;IAOgB;IAAwB;;;;AAGxC;EHt7BE;EACA,eFkCO;EEjCP;EACA,YFoCU;EKi5BV;EACA;EACA;;AACA;EAAU;EAA6B,YLn5B7B;;AKq5BV;EAAY;EAAa;EAAe;EAAmB;;AAC3D;EAAY,SLv6BN;;AKw6BN;EAAY;EAAe;EAAqB,KL76B1C;EK66BsD,eL56BtD;;AK66BN;EHj5BA;EACA,WF3DM;EE4DN,aF3Ca;EE4Cb,OF5Ee;EE6Ef;EACA;EACA;EACA;EACA,eFnBO;;AK65BP;EJv6BA,WDrCM;ECsCN,OD/Ce;ECgDf,aDhBW;;AKs7BX;EJx8BA,WDDM;ECEN,aDWa;EK47Bc,OLx9BZ;EKw9B4B,eLh7BrC;;AKi7BN;EJx7BA,WDpBM;ECqBN,aDRa;ECSb;EACA,ODnCe;ECoCf,eDQM;EK86BJ,eLh7BI;EEkBN;EACA,oBG85BiB;EH75BjB;EACA;;AG85BA;EACE;EACA;EACA,KLz7BI;EK07BJ,aLx7BI;EKy7BJ;;AAEA;EAAS;EAAa;EAAc;EAAoB,YLz+B3C;;AK0+Bb;EJ77BF,WD7BM;EC8BN,aDhBa;ECiBb,ODzCe;EC0Cf,aDVW;EKo8BoB,aL18BlB;;;AKi9Bb;EAAU;EAAoB;;AAC9B;EAAU;EAAa;EAAe;EAAmB;;AAEzD;EACE;EACA;EACA;EACA;EACA,eL57BK;EK67BL;EACA,YLz7BQ;;AK47BV;EHr7BA;EACA,WF3DM;EE4DN,aF3Ca;EE4Cb,OF5Ee;EE6Ef;EACA;EACA;EACA;EACA,eFnBO;EKg8BqB,eLj9BtB;;AKk9BN;EJt/BA,WDYM;ECXN,aDuBa;;AEnCH;EGigCV;IJp/Bc,WDUR;;;AK0+BN;EAA6B,OL3/Bd;EK2/B8B,eLj9BvC;;AKk9BN;EJ39BA,WDpBM;ECqBN,aDRa;ECSb;EACA,ODnCe;ECoCf,eDQM;EK+8B6B;;AAEnC;EACE;;AHrgCQ;EGogCV;IAEgB,cLt7BL;IKs7BgC,eLt7BhC;;;AE/ED;EGmgCV;IAGgB,cLt7BL;IKs7BgC,eLt7BhC;;;AKy7BX;EACE;EACA;EACA,KL99BI;EK+9BJ;EACA,eLj9BK;EKk9BL;EACA,eL79BI;EK89BJ;;AAEA;EAAU;EAAa;EAAc;EAAoB,YLlhC5C;EKkhCoE;;AACjF;EJ1/BF,WDPM;ECQN,aDMa;EKm/Bc,OL/gCZ;;AKghCb;EJh+BF,WDrCM;ECsCN,OD/Ce;ECgDf,aDhBW;;;AKk/Bb;EACE;;AH3hCU;EG0hCZ;IAEgB;;;AH3hCJ;EGyhCZ;IAGgB;;;AAEd;EJ9gCA,WDKM;ECJN,aDiBa;EK4/Ba,OLzhCX;EKyhC2B,eL7+BpC;;;AKk/BR;EACE;;AHriCU;EGoiCZ;IAEgB,SL9+BR;;;AKg/BN;EJ7hCA,WDYM;ECXN,aDuBa;;AEnCH;EGwiCV;IJ3hCc,WDUR;;;AKihCN;EAA0B,OLliCX;EKkiC2B,eL1/BpC;;AK2/BN;EJ1/BA,WD7BM;EC8BN,aDhBa;ECiBb,ODzCe;EC0Cf,aDVW;EKigCoB,eLp/BzB;;;AKu/BR;EJ5gCE,WDZM;ECaN,aDDa;ECEb,aDOW;ECNX,OD5Be;EKuiCf,aLpgCW;;AKsgCX;EJ1hCA,WDDM;ECEN,aDWa;EK8gCO,OL1iCL;EK0iCqB;;AACpC;EAAK,eLjgCC;;;AKygCN;AAAA;EAEE,OLrjCa;EKsjCb,WLziCI;EK0iCJ,aL5hCW;EK6hCX;;AAEF;EAAgB;;;AAGlB;EACE;EHxiCA;EACA,eFkCO;EEjCP;EACA,YFoCU;EKmgCV,SLlhCM;;AEpDI;EGmkCZ;IAKI;IACA,SLnhCI;;;;AKuhCR;EACE;EACA;EACA,KLhiCM;EKiiCN,eL9hCM;;;AKiiCR;EACE;EACA;EACA;EACA;;;AAGF;EACE,WLvkCM;EKwkCN,aL1jCa;EK2jCb,OLxlCe;EKylCf;;;AAGF;EACE,WLjlCM;EKklCN,OL5lCe;EK6lCf;;;AAGF;EACE;EACA,WLtlCM;EKulCN;;;AAGF;EACE,WLxlCM;EKylCN,aL7kCa;EK8kCb,OL3mCe;EK4mCf,aL3kCW;EK4kCX,eL1jCM;EK2jCN,YL3jCM;EK4jCN;;;AAIA;EACE,WLtmCI;EKumCJ,OLpnCa;EKqnCb,aLnlCS;EKolCT,eL3kCI;EK4kCJ;;AAEA;EAAe;;;AAInB;EACE,YLjlCM;EKklCN,aLnlCM;EKolCN;;;AAGF;EACE,WLznCM;EK0nCN,aL1mCa;EK2mCb,OLroCe;EKsoCf;EACA;EACA,eLjmCM;;;AKomCR;EACE;EACA;EACA,KLtmCM;EKumCN,SLtmCM;EKumCN;EACA,eL3lCO;EK4lCP;EACA;;AAEA;EAAU;;;AAGZ;EACE;EACA;EACA,WLlpCM;EKmpCN,aLloCa;EKmoCb,OL/pCe;EKgqCf,YLtqCe;EKuqCf;EACA,eLxmCO;EKymCP;EACA;;;AAGF;EACE;;AH9qCU;EG6qCZ;IAEgB;;;AH9qCJ;EG4qCZ;IAGgB","file":"main.css"}
````

## File: frontend/css/reset.css
````css
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  -webkit-text-size-adjust: 100%;
}

body {
  font-family: var(--font-main);
  color: var(--color-text);
  background: var(--color-bg);
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

img, svg {
  display: block;
  max-width: 100%;
}

a {
  text-decoration: none;
  color: inherit;
}

button {
  font-family: var(--font-main);
  cursor: pointer;
  border: none;
  background: none;
}

input, textarea, select {
  font-family: var(--font-main);
  border: none;
  outline: none;
}

ul, ol {
  list-style: none;
}
````

## File: frontend/css/variables.css
````css
@font-face {
  font-family: 'Montserrat';
  src: url('../assets/fonts/Montserrat-Regular.ttf') format('truetype');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'Montserrat';
  src: url('../assets/fonts/Montserrat-Medium.ttf') format('truetype');
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'Montserrat';
  src: url('../assets/fonts/Montserrat-SemiBold.ttf') format('truetype');
  font-weight: 600;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'Montserrat';
  src: url('../assets/fonts/Montserrat-Bold.ttf') format('truetype');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'Montserrat';
  src: url('../assets/fonts/Montserrat-ExtraBold.ttf') format('truetype');
  font-weight: 800;
  font-style: normal;
  font-display: swap;
}

:root {
  /* Colors from mockup */
  --color-bg: #F5EDE3;
  --color-bg-dark: #7B6354;
  --color-primary: #8B6F5E;
  --color-primary-dark: #6B5040;
  --color-accent: #C4A882;
  --color-white: #FFFFFF;
  --color-text: #3D2B1F;
  --color-text-light: #7B6354;
  --color-text-muted: #A89080;
  --color-card: rgba(255, 255, 255, 0.85);
  --color-card-hover: rgba(255, 255, 255, 0.95);
  --color-border: rgba(139, 111, 94, 0.2);
  --color-tag-bg: rgba(255,255,255,0.6);

  /* Typography */
  --font-main: 'Montserrat', sans-serif;

  /* Spacing */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
  --spacing-2xl: 48px;
  --spacing-3xl: 64px;

  /* Border radius */
  --radius-sm: 8px;
  --radius-md: 16px;
  --radius-lg: 24px;
  --radius-xl: 32px;
  --radius-full: 100px;

  /* Shadows */
  --shadow-sm: 0 2px 8px rgba(90, 60, 40, 0.08);
  --shadow-md: 0 4px 20px rgba(90, 60, 40, 0.12);
  --shadow-lg: 0 8px 40px rgba(90, 60, 40, 0.16);

  /* Transitions */
  --transition-fast: 0.2s ease;
  --transition-mid: 0.3s ease;
  --transition-slow: 0.5s ease;
}
````

## File: frontend/js/components/Accordion.js
````javascript
import { Component } from '../core/Component.js';

export class Accordion extends Component {
  init() {
    this.delegate('click', '.accordion-toggle', (e, toggle) => {
      const item = toggle.closest('.accordion-item');
      item.classList.toggle('open');
    });
  }
}
````

## File: frontend/js/components/DoctorCard.js
````javascript
import { Component } from '../core/Component.js';

export class DoctorCard extends Component {

  static renderListItem(doctor) {
    return `
      <div class="doctor-list-item" data-doctor-id="${doctor.id}">
        <img
          class="doctor-list-item__photo"
          src="${doctor.photo_url || doctor.photo || 'assets/images/doctor-placeholder.jpg'}"
          alt="${doctor.name}"
          onerror="this.src='assets/images/doctor-placeholder.jpg'"
        />
        <div class="doctor-list-item__info">
          <div class="doctor-list-item__name">${doctor.name}</div>
          <div class="doctor-list-item__spec">${doctor.specialization}</div>
          <div class="doctor-list-item__degree">${doctor.degree || ''}</div>
        </div>
        <button class="doctor-list-item__btn"><img src="assets/icons/ArrowBrown.svg" alt="Подробнее"></button>
      </div>
    `;
  }

  static renderFeatured(doctor) {
    return `
      <div class="featured-doctor-card" data-doctor-id="${doctor.id}" data-pos="hidden">
        <img
          class="featured-doctor-card__photo"
          src="${doctor.photo_url || doctor.photo || 'assets/images/doctor-placeholder.jpg'}"
          alt="${doctor.name}"
          onerror="this.style.background='linear-gradient(135deg,#C4A882,#8B6F5E)';this.style.display='none'"
        />
        <div class="featured-doctor-card__name">${doctor.name}</div>
        <div class="featured-doctor-card__spec">${doctor.specialization}</div>
        <div class="featured-doctor-card__degree">${doctor.degree || ''}</div>
      </div>
    `;
  }

  static renderReviewCard(review, index) {
    const idx = (index !== undefined) ? index : 0;
    const initials = (review.authorName || review.author_name || '?').charAt(0).toUpperCase();
    const author   = review.authorName || review.author_name || 'Анонимно';
    const rating   = review.rating || 5;
    const stars    = '★'.repeat(Math.round(rating));
    const title    = review.title || '';
    const text     = review.text || '';
    const doctorName = review.doctorName || review.doctor_name || '';
    const doctorSpec = review.doctorSpec || review.doctor_spec || '';
    const reviewId   = review.id || (idx + 1);

    return `
      <div class="review-card" data-review-index="${idx}">
        <div class="review-card__top">
          <div class="review-card__avatar">${initials}</div>
          <div>
            <div class="review-card__author">${author}</div>
            <div class="review-card__rating">
              <span class="review-card__stars">${stars}</span>
              ${rating}
            </div>
          </div>
        </div>
        ${title ? `<div class="review-card__title">${title}</div>` : ''}
        <div class="review-card__text">${text}</div>
        ${doctorName ? `
          <div class="review-card__doctor">
            <div class="review-card__doctor-avatar"></div>
            <div>
              <div class="review-card__doctor-name">${doctorName}</div>
              <div class="review-card__doctor-spec">${doctorSpec}</div>
            </div>
          </div>
        ` : ''}
            <a href="review-detail.html?id=${reviewId}" class="review-card__read-more" onclick="event.stopPropagation()">Читать далее</a>

      </div>
    `;
  }
}
````

## File: frontend/js/components/FadeInObserver.js
````javascript
/**
 * FadeInObserver — плавное появление элементов при скролле
 */
export class FadeInObserver {
  constructor(selector = '.fade-in') {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            this.observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );

    document.querySelectorAll(selector).forEach(el => {
      this.observer.observe(el);
    });
  }
}
````

## File: frontend/js/components/FeaturedCarousel.js
````javascript
export class FeaturedCarousel {
  constructor(containerSelector, doctors = [], onBookClick) {
    this.container = typeof containerSelector === 'string'
      ? document.querySelector(containerSelector)
      : containerSelector;
    if (!this.container) return;

    this.doctors     = doctors;
    this.onBookClick = onBookClick || (() => {});
    this.current     = 0;
    this._dragStartX = 0;
    this._dragDelta  = 0;
    this._isDragging = false;
    this._wheelAcc   = 0;
    this._wheelTimer = null;

    this._render();
    this._bindEvents();
  }

  _render() {
    const { doctors } = this;
    if (!doctors.length) {
      this.container.innerHTML =
        '<p style="text-align:center;color:#A89080;padding:32px 25px;">Специалисты появятся здесь</p>';
      return;
    }

    const track = document.createElement('div');
    track.className = 'featured-doctors__track';

    doctors.forEach(d => {
      const card = document.createElement('div');
      card.className        = 'featured-doctor-card';
      card.dataset.doctorId = d.id;
      card.dataset.pos      = 'hidden';

      const src = d.photo_url || d.photo || '';
      card.innerHTML = `
        <img class="featured-doctor-card__photo"
             src="${src}" alt="${d.name}"
             onerror="this.style.opacity='0'">
        <div class="featured-doctor-card__name">${d.name}</div>
        <div class="featured-doctor-card__spec">${d.specialization}</div>
        <div class="featured-doctor-card__degree">${d.degree || ''}</div>
        <button class="featured-doctor-card__btn" data-action="book">Записаться</button>
      `;
      track.appendChild(card);
    });

    const nav = document.createElement('div');
    nav.className = 'featured-doctors__nav';
    doctors.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className     = 'featured-doctors__dot' + (i === 0 ? ' active' : '');
      dot.dataset.index = i;
      nav.appendChild(dot);
    });

    this.container.innerHTML = '';
    this.container.appendChild(track);
    this.container.appendChild(nav);

    this.track = track;
    this.nav   = nav;
    this.cards = Array.from(track.querySelectorAll('.featured-doctor-card'));
    this._updatePositions();
  }

  _updatePositions() {
    const { cards, current } = this;
    const n = cards.length;
    cards.forEach((card, i) => {
      const diff    = ((i - current) % n + n) % n;
      const revDiff = n - diff;
      let pos;
      if      (diff === 0)             pos = 'center';
      else if (diff === 1)             pos = 'right';
      else if (diff === 2 && n > 3)    pos = 'far-right';
      else if (revDiff === 1)          pos = 'left';
      else if (revDiff === 2 && n > 3) pos = 'far-left';
      else                             pos = 'hidden';
      card.dataset.pos = pos;
    });
    this.nav.querySelectorAll('.featured-doctors__dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
    });
  }

  next() { this.current = (this.current + 1) % this.doctors.length; this._updatePositions(); }
  prev() { this.current = (this.current - 1 + this.doctors.length) % this.doctors.length; this._updatePositions(); }
  goTo(i) { this.current = ((i % this.doctors.length) + this.doctors.length) % this.doctors.length; this._updatePositions(); }

  _bindEvents() {
    const el = this.container;

    // Клик по карточке или кнопке
    el.addEventListener('click', e => {
      if (Math.abs(this._dragDelta) > 8) return;

      if (e.target.closest('[data-action="book"]')) {
        const card = e.target.closest('.featured-doctor-card');
        if (card) { e.stopPropagation(); this.onBookClick(card.dataset.doctorId); }
        return;
      }

      const card = e.target.closest('.featured-doctor-card');
      if (!card) return;
      const pos = card.dataset.pos;
      if (pos === 'right' || pos === 'far-right') this.next();
      else if (pos === 'left' || pos === 'far-left') this.prev();
    });

    // Dots
    el.addEventListener('click', e => {
      const dot = e.target.closest('.featured-doctors__dot');
      if (dot) this.goTo(parseInt(dot.dataset.index));
    });

    // Touch swipe
    el.addEventListener('touchstart', e => {
      this._dragStartX = e.touches[0].clientX;
      this._dragDelta  = 0;
    }, { passive: true });
    el.addEventListener('touchmove', e => {
      this._dragDelta = e.touches[0].clientX - this._dragStartX;
    }, { passive: true });
    el.addEventListener('touchend', () => {
      if (this._dragDelta < -50) this.next();
      else if (this._dragDelta > 50) this.prev();
    });

    // Тачпад (wheel) — накапливаем deltaX, переключаем по порогу
    let cooldown = false;
    el.addEventListener('wheel', e => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX) * 1.5) return;
      e.preventDefault();
      if (cooldown) return;
      this._wheelAcc += e.deltaX;
      clearTimeout(this._wheelTimer);
      this._wheelTimer = setTimeout(() => { this._wheelAcc = 0; }, 200);
      if (this._wheelAcc > 60) {
        this.next(); this._wheelAcc = 0;
        cooldown = true; setTimeout(() => { cooldown = false; }, 500);
      } else if (this._wheelAcc < -60) {
        this.prev(); this._wheelAcc = 0;
        cooldown = true; setTimeout(() => { cooldown = false; }, 500);
      }
    }, { passive: false });

    // Mouse drag
    el.addEventListener('mousedown', e => {
      this._isDragging = true;
      this._dragStartX = e.clientX;
      this._dragDelta  = 0;
      el.style.cursor  = 'grabbing';
    });
    window.addEventListener('mousemove', e => {
      if (!this._isDragging) return;
      this._dragDelta = e.clientX - this._dragStartX;
    });
    window.addEventListener('mouseup', () => {
      if (!this._isDragging) return;
      this._isDragging = false;
      el.style.cursor  = '';
      if (this._dragDelta < -50) this.next();
      else if (this._dragDelta > 50) this.prev();
    });
  }
}
````

## File: frontend/js/components/Marquee.js
````javascript
import { Component } from '../core/Component.js';

/**
 * Marquee — бегущая строка с логотипами брендов
 */
export class Marquee extends Component {
  constructor(selector, brands) {
    super(selector);
    this.brands = brands || [];
    this.render(this._buildHTML());
  }

  _buildHTML() {
    const items = this.brands.map(b => `
      <div class="marquee-item">
        ${b.logo ? `<img src="${b.logo}" alt="${b.name}" />` : ''}
        <span>${b.name}</span>
      </div>
    `).join('');

    // Дублируем для бесконечного эффекта
    return `<div class="marquee-track">${items}${items}</div>`;
  }
}
````

## File: frontend/js/components/Modal.js
````javascript
import { Component } from '../core/Component.js';
import { api } from '../core/Api.js';

/**
 * Modal — форма заявки (лида)
 * Открывается при нажатии "Записаться на приём" или "Задать вопрос"
 */
export class Modal extends Component {
  constructor() {
    // Создаём оверлей динамически
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = Modal._template();
    document.body.appendChild(overlay);

    super(overlay);
    this._form = this.el.querySelector('#lead-form');
    this._success = this.el.querySelector('.modal__success');
    this._doctorName = '';
    this._mode = 'book'; // 'book' | 'question'

    this._bindEvents();
  }

  static _template() {
    return `
      <div class="modal">
        <div class="modal__handle"></div>

        <div class="modal__form-content">
          <h2 class="modal__title">Записаться на приём</h2>
          <p class="modal__sub">
            Мы свяжемся с вами в течение 48 часов и организуем всё
          </p>

          <form id="lead-form" novalidate>
            <div class="form-group">
              <label class="form-label">Имя *</label>
              <input class="form-input" name="firstName" type="text" placeholder="Ваше имя" required />
            </div>
            <div class="form-group">
              <label class="form-label">Фамилия</label>
              <input class="form-input" name="lastName" type="text" placeholder="Ваша фамилия" />
            </div>
            <div class="form-group">
              <label class="form-label">Как с вами связаться? *</label>
              <select class="form-select" name="contactMethod" required>
                <option value="">Выберите способ</option>
                <option value="phone">Телефон</option>
                <option value="telegram">Telegram</option>
                <option value="whatsapp">WhatsApp</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Контакт *</label>
              <input class="form-input" name="contact" type="text" placeholder="+7 999 000 00 00 или @username" required />
            </div>
            <div class="form-group" id="question-group" style="display:none">
              <label class="form-label">Ваш вопрос</label>
              <textarea class="form-input" name="question" rows="3" placeholder="Напишите ваш вопрос..."></textarea>
            </div>
            <div class="form-checkbox">
              <input type="checkbox" id="consent" name="consent" required />
              <label for="consent">
                Я согласна на обработку персональных данных в соответствии с
                <a href="privacy.html">Политикой конфиденциальности</a>
              </label>
            </div>
            <button type="submit" class="btn btn--primary btn--full">Отправить заявку</button>
          </form>
        </div>

        <div class="modal__success">
          <div class="modal__success-icon">🌸</div>
          <h3 class="modal__success-title">Заявка отправлена!</h3>
          <p class="modal__success-text">
            Мы свяжемся с вами в течение 48 часов.<br>
            Спасибо, что доверяете нам!
          </p>
        </div>
      </div>
    `;
  }

  _bindEvents() {
    // Закрытие по клику на оверлей
    this.el.addEventListener('click', (e) => {
      if (e.target === this.el) this.close();
    });

    // Отправка формы
    this._form.addEventListener('submit', async (e) => {
      e.preventDefault();
      await this._handleSubmit();
    });
  }

  open(doctorId, doctorName, mode = 'book') {
    this._doctorName = doctorName || '';
    this._mode = mode;

    const title = this.el.querySelector('.modal__title');
    const sub = this.el.querySelector('.modal__sub');
    const questionGroup = this.el.querySelector('#question-group');

    if (mode === 'question') {
      title.textContent = 'Задать вопрос';
      sub.textContent = `Задайте вопрос специалисту — мы передадим и свяжемся с вами`;
      questionGroup.style.display = 'block';
    } else {
      title.textContent = doctorName
        ? `Записаться к ${doctorName}`
        : 'Записаться на приём';
      sub.textContent = 'Мы свяжемся с вами в течение 48 часов и организуем всё';
      questionGroup.style.display = 'none';
    }

    // Сохраняем doctor id в форме
    this._form.dataset.doctorId = doctorId || '';
    this._form.dataset.doctorName = doctorName || '';

    this._success.style.display = 'none';
    this.el.querySelector('.modal__form-content').style.display = 'block';
    this._form.reset();

    this.el.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  close() {
    this.el.classList.remove('open');
    document.body.style.overflow = '';
  }

  async _handleSubmit() {
    const formData = new FormData(this._form);
    const data = Object.fromEntries(formData);

    if (!data.firstName || !data.contactMethod || !data.contact || !data.consent) {
      alert('Пожалуйста, заполните обязательные поля');
      return;
    }

    const submitBtn = this._form.querySelector('[type=submit]');
    submitBtn.textContent = 'Отправляем...';
    submitBtn.disabled = true;

    try {
      await api.submitLead({
        firstName: data.firstName,
        lastName: data.lastName,
        contactMethod: data.contactMethod,
        contact: data.contact,
        question: data.question || null,
        doctorId: this._form.dataset.doctorId || null,
        doctorName: this._form.dataset.doctorName || null,
        type: this._mode,
      });

      this.el.querySelector('.modal__form-content').style.display = 'none';
      this._success.style.display = 'block';

      setTimeout(() => this.close(), 3500);
    } catch (err) {
      alert('Произошла ошибка. Попробуйте ещё раз.');
      submitBtn.textContent = 'Отправить заявку';
      submitBtn.disabled = false;
    }
  }
}

// Синглтон
export const modal = new Modal();
````

## File: frontend/js/components/Quiz.js
````javascript
import { Component } from '../core/Component.js';
import { api } from '../core/Api.js';

export class Quiz extends Component {
  constructor(selector) {
    super(selector);
    this.currentStep = 0;
    this.answers = { stage: null, categories: [] };
    // НЕ инициализируем _slides и _progressDots здесь —
    // они заполняются в init() который вызывается внутри super()
  }

  init() {
    this._slides = Array.from(this.el.querySelectorAll('.quiz-slide'));
    this._progressDots = Array.from(document.querySelectorAll('.quiz-progress__dot'));
    this._thinking = document.getElementById('quiz-thinking');

    this._bindEvents();
    this._showSlide(0);
  }

  _bindEvents() {
    this.delegate('click', '.quiz-option', (e, option) => {
      const slide = option.closest('.quiz-slide');
      const isMulti = slide.dataset.multi === 'true';
      if (isMulti) {
        option.classList.toggle('selected');
      } else {
        slide.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
        option.classList.add('selected');
      }
    });

    this.el.addEventListener('click', (e) => {
      if (e.target.closest('.quiz-next-btn')) {
        this._handleNext();
      }
    });
  }

  _showSlide(index) {
    this._slides.forEach((s, i) => {
      s.classList.toggle('active', i === index);
    });
    this._progressDots.forEach((d, i) => {
      d.classList.toggle('active', i <= index);
    });
    this.currentStep = index;
  }

  async _handleNext() {
    if (!this._slides.length) {
      console.error('Quiz: слайды не найдены');
      return;
    }

    const currentSlide = this._slides[this.currentStep];
    if (!currentSlide) {
      console.error('Quiz: текущий слайд не найден, step =', this.currentStep);
      return;
    }

    const selected = currentSlide.querySelectorAll('.quiz-option.selected');

    if (selected.length === 0) {
      currentSlide.style.animation = 'none';
      currentSlide.offsetHeight;
      currentSlide.style.animation = '';
      alert('Пожалуйста, выберите хотя бы один вариант');
      return;
    }

    if (this.currentStep === 0) {
      this.answers.stage = selected[0].dataset.value;
    } else if (this.currentStep === 1) {
      this.answers.categories = Array.from(selected).map(o => o.dataset.value);
    }

    const nextStep = this.currentStep + 1;

    if (nextStep < this._slides.length) {
      this._showSlide(nextStep);
    } else {
      this._slides.forEach(s => s.classList.remove('active'));
      if (this._thinking) {
        this._thinking.classList.add('active');
      }
      await this._submitAndRedirect();
    }
  }

  async _submitAndRedirect() {
    try {
      sessionStorage.setItem('quizAnswers', JSON.stringify(this.answers));
      await new Promise(r => setTimeout(r, 2200));
      window.location.href = `results.html?stage=${this.answers.stage}&cats=${this.answers.categories.join(',')}`;
    } catch (err) {
      console.error(err);
      window.location.href = 'results.html';
    }
  }
}
````

## File: frontend/js/core/Api.js
````javascript
/**
 * API class
 * Все запросы к бэкенду — через этот класс
 */
export class Api {
  constructor(baseUrl = '') {
    this.baseUrl = baseUrl || window.location.origin;
  }

  async _request(method, path, body = null) {
    const options = {
      method,
      headers: { 'Content-Type': 'application/json' },
    };
    if (body) options.body = JSON.stringify(body);

    const response = await fetch(`${this.baseUrl}/api${path}`, options);

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.message || `HTTP ${response.status}`);
    }

    return response.json();
  }

  get(path) { return this._request('GET', path); }
  post(path, body) { return this._request('POST', path, body); }
  put(path, body) { return this._request('PUT', path, body); }
  delete(path) { return this._request('DELETE', path); }

  // ---- Doctors ----
  async getDoctors(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.get(`/doctors${query ? '?' + query : ''}`);
  }

  async getDoctorById(id) {
    return this.get(`/doctors/${id}`);
  }

  // ---- Quiz ----
  async matchDoctors(stage, categories) {
    return this.post('/quiz/match', { stage, categories });
  }

  // ---- Articles ----
  async getArticles(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.get(`/articles${query ? '?' + query : ''}`);
  }

  async getArticleById(id) {
    return this.get(`/articles/${id}`);
  }

  // ---- Leads ----
  async submitLead(data) {
    return this.post('/leads', data);
  }

  // ---- Admin ----
  async adminLogin(password) {
    return this.post('/admin/login', { password });
  }

  async adminGetLeads(token) {
    return this._requestWithAuth('GET', '/admin/leads', null, token);
  }

  async adminCreateDoctor(data, token) {
    return this._requestWithAuth('POST', '/admin/doctors', data, token);
  }

  async adminDeleteDoctor(id, token) {
    return this._requestWithAuth('DELETE', `/admin/doctors/${id}`, null, token);
  }

  async adminCreateArticle(data, token) {
    return this._requestWithAuth('POST', '/admin/articles', data, token);
  }

  async adminDeleteArticle(id, token) {
    return this._requestWithAuth('DELETE', `/admin/articles/${id}`, null, token);
  }

  async _requestWithAuth(method, path, body, token) {
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    };
    if (body) options.body = JSON.stringify(body);
    const response = await fetch(`${this.baseUrl}/api${path}`, options);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  }
}

// Синглтон для использования во всём приложении
export const api = new Api();
````

## File: frontend/js/core/Component.js
````javascript
/**
 * Base Component class
 * Все UI-компоненты наследуются от этого класса
 */
export class Component {
  constructor(selector, options = {}) {
    this.el = typeof selector === 'string'
      ? document.querySelector(selector)
      : selector;
    this.options = options;
    this._listeners = [];

    if (this.el) {
      this.init();
    }
  }

  init() {
    // Переопределяется в дочерних классах
  }

  /**
   * Безопасно добавляет обработчик события
   */
  on(element, event, handler, options) {
    const el = typeof element === 'string'
      ? this.el.querySelector(element)
      : element;
    if (!el) return;
    el.addEventListener(event, handler, options);
    this._listeners.push({ el, event, handler });
  }

  /**
   * Делегирование событий
   */
  delegate(event, selector, handler) {
    const delegatedHandler = (e) => {
      const target = e.target.closest(selector);
      if (target && this.el.contains(target)) {
        handler.call(target, e, target);
      }
    };
    this.el.addEventListener(event, delegatedHandler);
    this._listeners.push({ el: this.el, event, handler: delegatedHandler });
  }

  /**
   * Удаляет все слушатели
   */
  destroy() {
    this._listeners.forEach(({ el, event, handler }) => {
      el.removeEventListener(event, handler);
    });
    this._listeners = [];
  }

  /**
   * Показать элемент
   */
  show(el) {
    const target = el || this.el;
    target.style.display = '';
    target.classList.add('visible');
  }

  /**
   * Скрыть элемент
   */
  hide(el) {
    const target = el || this.el;
    target.style.display = 'none';
    target.classList.remove('visible');
  }

  /**
   * Рендер HTML внутри элемента
   */
  render(html) {
    if (this.el) this.el.innerHTML = html;
  }
}
````

## File: frontend/js/pages/AllDoctorsPage.js
````javascript
import { api } from '../core/Api.js';
import { DoctorCard } from '../components/DoctorCard.js';
import { FeaturedCarousel } from '../components/FeaturedCarousel.js';
import { FadeInObserver } from '../components/FadeInObserver.js';

const LABELS = {
  gynecology:    'Гинекологи',
  nutrition:     'Нутрициологи',
  psychology:    'Психологи',
  pediatrics:    'Педиатры',
  doula:         'Доулы',
  planning:      'Планирование / ЭКО',
  pregnancy:     'Беременность',
  recovery:      'Восстановление',
  breastfeeding: 'Грудное вскармливание',
  plastic:       'Пластика',
  reproductive_endocrinology: 'Репродуктологи',
  fertility_specialist: 'Специалисты по фертильности',
  andrology:     'Андрологи',
  genetics:      'Генетики',
  endocrinology: 'Эндокринологи',
  obstetrics:    'Акушеры',
  fetal_medicine:'Пренатальная диагностика',
  physiotherapy: 'Физиотерапевты',
  osteopathy:    'Остеопаты',
  pelvic_floor:  'Тазовое дно',
  lactation_consultant: 'Консультанты по лактации',
  child_sleep:   'Сон ребёнка',
  postpartum_support: 'Поддержка после родов',
  speech_therapy:'Логопеды',
  pediatric_neurology: 'Детские неврологи',
  sexology:      'Сексологи',
  hematology:    'Гематологи',
  functional_medicine: 'Функциональная медицина',
  ultrasound:    'УЗИ специалисты',
  lactation_prep:'Подготовка к ГВ',
  childbirth_education: 'Подготовка к родам',
};

let allDoctors = [];
let currentCategory = '';
let carousel = null;

// Все категории врача
function getDoctorCategories(d) {
  const fromArray = Array.isArray(d.category_slugs) ? d.category_slugs : [];
  const fromSlug  = d.category_slug ? [d.category_slug] : [];
  return [...new Set([...fromArray, ...fromSlug])];
}

function doctorMatchesCategory(d, cat) {
  return getDoctorCategories(d).includes(cat);
}

function renderFeatured(doctors) {
  const container = document.getElementById('featured-doctors');
  if (!container) return;

  // Featured врачи текущей категории (или все featured если категория не выбрана)
  const featured = currentCategory
    ? doctors.filter(d => d.tier === 'featured' && doctorMatchesCategory(d, currentCategory))
    : doctors.filter(d => d.tier === 'featured');

  const list = featured.length ? featured : [];

  if (!list.length) {
    container.innerHTML = '<p style="text-align:center;color:#A89080;padding:16px 25px;font-size:13px;">Нет рекомендованных специалистов</p>';
    return;
  }

  carousel = new FeaturedCarousel(
    container,
    list,
    (doctorId) => { location.href = `doctor.html?id=${doctorId}`; }
  );
}

function renderAll(doctors) {
  const container = document.getElementById('all-doctors-list');
  if (!container) return;

  // Стандартные врачи (не featured) текущей категории
  const filtered = currentCategory
    ? doctors.filter(d => d.tier !== 'featured' && doctorMatchesCategory(d, currentCategory))
    : doctors.filter(d => d.tier !== 'featured');

  container.innerHTML = filtered.length
    ? filtered.map(d => DoctorCard.renderListItem(d)).join('')
    : '<p style="padding:16px;color:#A89080;font-size:13px;">Специалисты не найдены</p>';

  container.querySelectorAll('.doctor-list-item').forEach(item => {
    item.addEventListener('click', () => {
      location.href = `doctor.html?id=${item.dataset.doctorId}`;
    });
  });
}

function renderTabs(categories) {
  // Верхние вкладки (над featured)
  const topTabs = document.getElementById('all-doctors-category-tabs');
  if (topTabs) {
    topTabs.innerHTML = [
      `<button class="results-tab active" data-category="">Все</button>`,
      ...categories.map(c =>
        `<button class="results-tab" data-category="${c}">${LABELS[c] || c}</button>`
      )
    ].join('');
  }

  // Нижние вкладки (над списком стандартных)
  const bottomTabs = document.getElementById('all-doctors-tabs');
  if (bottomTabs) {
    bottomTabs.innerHTML = [
      `<button class="all-doctors-tab active" data-category="">Все</button>`,
      ...categories.map(c =>
        `<button class="all-doctors-tab" data-category="${c}">${LABELS[c] || c}</button>`
      )
    ].join('');
  }
}

function bindTabs() {
  document.querySelectorAll('.results-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.results-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentCategory = tab.dataset.category;
      // Синхронизируем нижние вкладки
      document.querySelectorAll('.all-doctors-tab').forEach(t => {
        t.classList.toggle('active', t.dataset.category === currentCategory);
      });
      renderFeatured(allDoctors);
      renderAll(allDoctors);
    });
  });

  document.querySelectorAll('.all-doctors-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.all-doctors-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentCategory = tab.dataset.category;
      // Синхронизируем верхние вкладки
      document.querySelectorAll('.results-tab').forEach(t => {
        t.classList.toggle('active', t.dataset.category === currentCategory);
      });
      renderFeatured(allDoctors);
      renderAll(allDoctors);
    });
  });
}

async function init() {
  try {
    const data = await api.getDoctors();
    allDoctors = data?.doctors || [];
  } catch (e) {
    console.error('Ошибка загрузки врачей:', e.message);
    document.getElementById('featured-doctors')?.insertAdjacentHTML(
      'beforebegin',
      '<p style="text-align:center;color:#A89080;padding:16px 25px;font-size:13px;">Не удалось загрузить специалистов</p>'
    );
    new FadeInObserver();
    return;
  }

  // Собираем только те категории в которых есть врачи
  const categorySet = new Set();
  allDoctors.forEach(d => getDoctorCategories(d).forEach(c => categorySet.add(c)));
  const categories = [...categorySet];

  renderTabs(categories);
  renderFeatured(allDoctors);
  renderAll(allDoctors);
  bindTabs();

  new FadeInObserver();
}

init();
````

## File: frontend/js/pages/ArticleDetailPage.js
````javascript
import { api } from '../core/Api.js';
import { DoctorCard } from '../components/DoctorCard.js';
import { FadeInObserver } from '../components/FadeInObserver.js';

async function init() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');

  if (!id) {
    document.getElementById('article-title')?.textContent !== undefined &&
      (document.getElementById('article-title').textContent = 'Статья не найдена');
    return;
  }

  let article = null;

  try {
    const data = await api.getArticleById(id);
    article = data?.article || null;
  } catch (e) {
    console.error('Ошибка загрузки статьи:', e.message);
  }

  if (!article) {
    document.getElementById('article-title').textContent = 'Статья не найдена';
    return;
  }

  document.title = article.title + ' — ROMANSTORE ГИД';

  const img = document.getElementById('article-img');
  if (img) {
    if (article.image_url) {
      img.src = article.image_url;
    } else {
      img.style.background = 'linear-gradient(135deg, #C4A882, #8B6F5E)';
    }
  }

  const tagEl = document.getElementById('article-tag');
  if (tagEl) tagEl.textContent = article.tag || 'Статья';

  const titleEl = document.getElementById('article-title');
  if (titleEl) titleEl.textContent = article.title || '';

  const subtitleEl = document.getElementById('article-subtitle');
  if (subtitleEl) subtitleEl.textContent = article.subtitle || '';

  // Партнёр
  if (article.partner_name) {
    const partnerBlock = document.getElementById('article-partner');
    if (partnerBlock) {
      partnerBlock.style.display = 'flex';
      const nameEl = document.getElementById('article-partner-name');
      if (nameEl) nameEl.textContent = article.partner_name;
    }
  }

  // Контент
  const contentEl = document.getElementById('article-content');
  if (contentEl) contentEl.innerHTML = article.content || '';

  // Врачи
  const doctorsList = document.getElementById('article-doctors-list');
  if (doctorsList && article.doctors?.length) {
    doctorsList.innerHTML = article.doctors.map(d => DoctorCard.renderListItem(d)).join('');
    doctorsList.querySelectorAll('.doctor-list-item').forEach(item => {
      item.addEventListener('click', () => {
        location.href = `doctor.html?id=${item.dataset.doctorId}`;
      });
    });
  }

  new FadeInObserver();
}

init();
````

## File: frontend/js/pages/ArticlesPage.js
````javascript
import { api } from '../core/Api.js';
import { FadeInObserver } from '../components/FadeInObserver.js';

async function init() {
  const grid    = document.getElementById('articles-grid');
  const monthly = document.getElementById('monthly-articles');

  let articles = [];

  try {
    const data = await api.getArticles();
    articles = data?.articles || [];
  } catch (e) {
    console.error('Ошибка загрузки статей:', e.message);
  }

  const renderCard = (a) => `
    <div class="article-card-full fade-in" onclick="location.href='article-detail.html?id=${a.id}'">
      ${a.image_url
        ? `<img class="article-card-full__img" src="${a.image_url}" alt="${a.title}">`
        : `<div class="article-card-full__img" style="background:linear-gradient(135deg,#C4A882,#8B6F5E);"></div>`
      }
      <div class="article-card-full__body">
        <div class="article-card-full__meta">
          <span class="article-card-full__tag">${a.tag || 'Статья'}</span>
          ${a.published_at ? `<span class="article-card-full__date">${new Date(a.published_at).toLocaleDateString('ru', {month:'long',year:'numeric'})}</span>` : ''}
        </div>
        <h3 class="article-card-full__title">${a.title}</h3>
        <p class="article-card-full__excerpt">${a.excerpt || ''}</p>
        ${a.partner_name ? `
          <div class="article-card-full__partner">
            <div class="article-card-full__partner-logo"></div>
            <span class="article-card-full__partner-name">${a.partner_name}</span>
          </div>` : ''}
      </div>
    </div>
  `;

  if (grid) {
    grid.innerHTML = articles.length
      ? articles.map(renderCard).join('')
      : '<p style="padding:32px 25px;color:#A89080;font-size:13px;text-align:center;">Статьи появятся здесь</p>';
  }

  if (monthly) {
    monthly.innerHTML = articles.slice(0, 3).map(a => `
      <div class="article-card-small" onclick="location.href='article-detail.html?id=${a.id}'">
        <div class="article-card-small__img" style="background:linear-gradient(135deg,#C4A882,#8B6F5E);height:130px;"></div>
        <div class="article-card-small__body">
          <div class="article-card-small__tag">${a.tag || 'Статья'}</div>
          <div class="article-card-small__title">${a.title}</div>
          <span class="article-card-small__btn">Подробнее</span>
        </div>
      </div>
    `).join('');
  }

  new FadeInObserver();
}

init();
````

## File: frontend/js/pages/DoctorPage.js
````javascript
import { api } from '../core/Api.js';
import { modal } from '../components/Modal.js';
import { Accordion } from '../components/Accordion.js';
import { DoctorCard } from '../components/DoctorCard.js';
import { FadeInObserver } from '../components/FadeInObserver.js';

async function init() {
  const params = new URLSearchParams(window.location.search);
  const id     = params.get('id');

  if (!id) {
    document.getElementById('doctor-name').textContent = 'Врач не найден';
    return;
  }

  let doctor  = null;
  let reviews = [];

  try {
    const data = await api.getDoctorById(id);
    doctor  = data?.doctor  || null;
    reviews = data?.reviews || [];
  } catch (e) {
    console.error('Ошибка загрузки врача:', e);
  }

  if (!doctor) {
    document.getElementById('doctor-name').textContent = 'Врач не найден';
    return;
  }

  // Фото
  const photo = document.getElementById('doctor-photo');
  if (photo) {
    if (doctor.photo_url) {
      photo.src = doctor.photo_url;
    } else {
      photo.style.display = 'none';
    }
    photo.onerror = () => { photo.style.display = 'none'; };
  }

  // Основная инфо
  document.getElementById('doctor-name').textContent = doctor.name;
  document.getElementById('doctor-spec').textContent = doctor.specialization || '';
  document.getElementById('doctor-exp').textContent  = doctor.experience || '';

  // Направления помощи
  const helpsList = document.getElementById('doctor-helps-list');
  if (helpsList) {
    const helps = doctor.helps || [];
    helpsList.innerHTML = helps.length
      ? helps.map(h => `<li class="doctor-helps__item">${h}</li>`).join('')
      : '<li class="doctor-helps__item">Информация уточняется</li>';
  }

  // О враче
  const aboutEl = document.getElementById('doctor-about-text');
  if (aboutEl) aboutEl.textContent = doctor.about || '';

  // Аккордеон
  const diagEl = document.getElementById('accordion-diagnostics');
  if (diagEl) diagEl.textContent = doctor.diagnostics || 'Информация уточняется';
  const expEl = document.getElementById('accordion-experience');
  if (expEl) expEl.textContent = doctor.experience_detail || 'Информация уточняется';
  const eduEl = document.getElementById('accordion-education');
  if (eduEl) eduEl.textContent = doctor.education || 'Информация уточняется';

  new Accordion(document.getElementById('doctor-accordion'));

  // Отзывы
  const reviewsSlider = document.getElementById('doctor-reviews-slider');
  if (reviewsSlider) {
    reviewsSlider.innerHTML = reviews.length
      ? reviews.map((r, i) => DoctorCard.renderReviewCard(r, i)).join('')
      : '<p style="padding:0 25px;color:#A89080;font-size:13px;">Отзывов пока нет</p>';
  }

  // Цена
  const priceEl = document.getElementById('doctor-price');
  if (priceEl) priceEl.textContent = doctor.price || 'Уточняйте';

  // Кнопки записи
  document.getElementById('btn-book-top')?.addEventListener('click', () => {
    modal.open(doctor.id, doctor.name, 'book');
  });
  document.getElementById('btn-book-bottom')?.addEventListener('click', () => {
    modal.open(doctor.id, doctor.name, 'book');
  });
  document.getElementById('btn-question')?.addEventListener('click', () => {
    modal.open(doctor.id, doctor.name, 'question');
  });

  new FadeInObserver();
}

init();
````

## File: frontend/js/pages/HomePage.js
````javascript
import { api } from '../core/Api.js';
import { Marquee } from '../components/Marquee.js';
import { DoctorCard } from '../components/DoctorCard.js';
import { FadeInObserver } from '../components/FadeInObserver.js';

const BRANDS = [
  { name: 'Мать и Дитя', logo: '' },
  { name: 'Joonik Premium', logo: '' },
  { name: 'BabyBoom', logo: '' },
  { name: 'MamaHealth', logo: '' },
  { name: 'NutriMom', logo: '' },
  { name: 'PsychoCare', logo: '' },
];

async function init() {
  new Marquee(document.getElementById('brands-marquee'), BRANDS);

  // Отзывы из БД
  const reviewsSlider = document.getElementById('reviews-slider');
  if (reviewsSlider) {
    try {
      const data = await api.get('/reviews');
      const reviews = data?.reviews || [];
      reviewsSlider.innerHTML = reviews.length
        ? reviews.map((r, i) => DoctorCard.renderReviewCard(r, i)).join('')
        : '<p style="padding:0 25px;color:#A89080;font-size:13px;">Отзывов пока нет</p>';
    } catch (e) {
      console.error('Ошибка загрузки отзывов:', e.message);
      reviewsSlider.innerHTML = '';
    }
  }

  // Статьи из БД
  const articlesSlider = document.getElementById('articles-preview-slider');
  if (articlesSlider) {
    try {
      const data = await api.getArticles({ limit: 3 });
      const articles = data?.articles || [];
      articlesSlider.innerHTML = articles.length
        ? articles.map(a => `
            <div class="article-card-small" onclick="location.href='article-detail.html?id=${a.id}'">
              <div class="article-card-small__img" style="background:linear-gradient(135deg,#C4A882,#8B6F5E);height:130px;"></div>
              <div class="article-card-small__body">
                <div class="article-card-small__tag">${a.tag || 'Статья'}</div>
                <div class="article-card-small__title">${a.title}</div>
                <span class="article-card-small__btn">Подробнее</span>
              </div>
            </div>
          `).join('')
        : '<p style="padding:0 25px;color:#A89080;font-size:13px;">Статьи появятся здесь</p>';
    } catch (e) {
      console.error('Ошибка загрузки статей:', e.message);
      articlesSlider.innerHTML = '';
    }
  }

  // Товары магазина из БД
  const shopSlider = document.getElementById('shop-slider');
  if (shopSlider) {
    try {
      const data = await api.get('/products');
      const products = data?.products || [];
      if (products.length) {
        shopSlider.innerHTML = products.map(p => `
          <div class="shop-card" ${p.shop_url ? `onclick="window.open('${p.shop_url}','_blank')"` : ''} style="${p.shop_url ? 'cursor:pointer;' : ''}">
            <div class="shop-card__img" style="background:linear-gradient(135deg,#C4A882,#8B6F5E);display:flex;align-items:center;justify-content:center;color:white;font-size:13px;">
              ${p.image_url ? `<img src="${p.image_url}" style="width:100%;height:100%;object-fit:cover;">` : p.name}
            </div>
            <div class="shop-card__body">
              <div class="shop-card__name">${p.name}</div>
              <div class="shop-card__price">${p.price}</div>
            </div>
          </div>
        `).join('');
      }
    } catch (e) {
      console.error('Ошибка загрузки товаров:', e.message);
    }
  }

  new FadeInObserver();
}

init();
````

## File: frontend/js/pages/QuizPage.js
````javascript
import { Quiz } from '../components/Quiz.js';
import { FadeInObserver } from '../components/FadeInObserver.js';

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('quiz-container');
  console.log('container:', container);  // ← добавь эту строку
  if (container) {
    new Quiz(container);
  }
  new FadeInObserver();
});
````

## File: frontend/js/pages/ResultsPage.js
````javascript
import { api } from '../core/Api.js';
import { DoctorCard } from '../components/DoctorCard.js';
import { FeaturedCarousel } from '../components/FeaturedCarousel.js';
import { FadeInObserver } from '../components/FadeInObserver.js';

let currentCategory = '';
let carousel = null;
let allDoctors = [];

const LABELS = {
  gynecology:    'Гинекологи',
  nutrition:     'Нутрициологи',
  psychology:    'Психологи',
  pediatrics:    'Педиатры',
  doula:         'Доулы',
  planning:      'Планирование / ЭКО',
  pregnancy:     'Беременность',
  recovery:      'Восстановление',
  breastfeeding: 'Грудное вскармливание',
  plastic:       'Пластика',
  reproductive_endocrinology: 'Репродуктологи',
  fertility_specialist:       'Специалисты по фертильности',
  andrology:     'Андрологи',
  genetics:      'Генетики',
  endocrinology: 'Эндокринологи',
  obstetrics:    'Акушеры',
  fetal_medicine:'Пренатальная диагностика',
  physiotherapy: 'Физиотерапевты',
  osteopathy:    'Остеопаты',
  pelvic_floor:  'Тазовое дно',
  lactation_consultant: 'Консультанты по лактации',
  child_sleep:   'Сон ребёнка',
  postpartum_support: 'Поддержка после родов',
  speech_therapy:'Логопеды',
  pediatric_neurology: 'Детские неврологи',
  sexology:      'Сексологи',
  hematology:    'Гематологи',
  functional_medicine: 'Функциональная медицина',
  ultrasound:    'УЗИ специалисты',
  lactation_prep:'Подготовка к ГВ',
  childbirth_education: 'Подготовка к родам',
};

function getDoctorCategories(d) {
  const fromArray = Array.isArray(d.category_slugs) ? d.category_slugs : [];
  const fromSlug  = d.category_slug ? [d.category_slug] : [];
  return [...new Set([...fromArray, ...fromSlug])];
}

function doctorMatchesCategory(d, cat) {
  return getDoctorCategories(d).includes(cat);
}

function renderFeatured(doctors) {
  const container = document.getElementById('featured-doctors');
  if (!container) return;

  const featuredAll = doctors.filter(d => d.tier === 'featured');
  const featuredFiltered = currentCategory
    ? featuredAll.filter(d => doctorMatchesCategory(d, currentCategory))
    : featuredAll;

  const list = featuredFiltered.length ? featuredFiltered : featuredAll;

  if (!list.length) {
    container.innerHTML = '<p style="text-align:center;color:#A89080;padding:24px;font-size:13px;">Нет рекомендованных специалистов</p>';
    return;
  }

  carousel = new FeaturedCarousel(
    container,
    list,
    (doctorId) => { location.href = `doctor.html?id=${doctorId}`; }
  );
}

function renderAll(doctors) {
  const container = document.getElementById('all-doctors-list');
  if (!container) return;

  const filtered = currentCategory
    ? doctors.filter(d => doctorMatchesCategory(d, currentCategory))
    : doctors;

  container.innerHTML = filtered.length
    ? filtered.map(d => DoctorCard.renderListItem(d)).join('')
    : '<p style="padding:16px;color:#A89080;font-size:13px;">Специалисты не найдены</p>';

  container.querySelectorAll('.doctor-list-item').forEach(item => {
    item.addEventListener('click', () => {
      location.href = `doctor.html?id=${item.dataset.doctorId}`;
    });
  });
}

function updateTabs(categories) {
  ['results-tabs', 'all-doctors-tabs'].forEach(containerId => {
    const el = document.getElementById(containerId);
    if (!el) return;
    const cls = containerId === 'results-tabs' ? 'results-tab' : 'all-doctors-tab';
    el.innerHTML = categories.map((c, i) =>
      `<button class="${cls}${i === 0 ? ' active' : ''}" data-category="${c}">${LABELS[c] || c}</button>`
    ).join('');
  });
}

function bindTabs() {
  document.querySelectorAll('.results-tab, .all-doctors-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      tab.closest('div').querySelectorAll('button').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentCategory = tab.dataset.category;
      renderFeatured(allDoctors);
      renderAll(allDoctors);
    });
  });
}

async function init() {
  const params   = new URLSearchParams(window.location.search);
  const stage    = params.get('stage');
  const cats     = params.get('cats');
  const category = params.get('category');

  try {
    let data;

    if (category) {
      data = await api.post('/quiz/match', { buttonCategory: category });
      currentCategory = category;
    } else if (stage && cats) {
      data = await api.post('/quiz/match', {
        stage,
        categories: cats.split(',').filter(Boolean),
      });
    } else {
      data = await api.getDoctors();
    }

    const featured = data?.featured || [];
    const standard = data?.standard || [];
    allDoctors = data?.all || data?.doctors || [...featured, ...standard];

  } catch (e) {
    console.error('Ошибка загрузки врачей:', e.message);
    document.getElementById('featured-doctors')?.insertAdjacentHTML(
      'beforebegin',
      '<p style="text-align:center;color:#A89080;padding:16px 25px;font-size:13px;">Не удалось загрузить специалистов.</p>'
    );
    new FadeInObserver();
    return;
  }

  // Вкладки только из реальных категорий врачей
  const categorySet = new Set();
  allDoctors.forEach(d => {
    getDoctorCategories(d).forEach(c => categorySet.add(c));
  });
  const categories = [...categorySet];

  if (!currentCategory && categories.length) {
    currentCategory = categories[0];
  }

  // Всегда обновляем вкладки — даже если одна категория
  updateTabs(categories);

  renderFeatured(allDoctors);
  renderAll(allDoctors);
  bindTabs();

  new FadeInObserver();
}

init();
````

## File: frontend/js/pages/SpecialistsPage.js
````javascript
import { api } from '../core/Api.js';
import { FadeInObserver } from '../components/FadeInObserver.js';

async function init() {
  // Статьи для блока "Специально для вас"
  const articlesSlider = document.getElementById('specialists-articles');
  if (articlesSlider) {
    try {
      const data = await api.getArticles({ limit: 3, featured: 'true' });
      const articles = data?.articles || data?.featured || [];
      articlesSlider.innerHTML = articles.length
        ? articles.map(a => `
            <div class="article-card-small" onclick="location.href='article-detail.html?id=${a.id}'">
              <div class="article-card-small__img" style="background:linear-gradient(135deg,#C4A882,#8B6F5E);height:130px;"></div>
              <div class="article-card-small__body">
                <div class="article-card-small__tag">${a.tag || 'Статья'}</div>
                <div class="article-card-small__title">${a.title}</div>
                <span class="article-card-small__btn">Подробнее</span>
              </div>
            </div>
          `).join('')
        : '<p style="padding:0 20px;color:#A89080;font-size:13px;">Скоро здесь появятся статьи</p>';
    } catch (e) {
      console.error('Ошибка загрузки статей:', e.message);
    }
  }

  new FadeInObserver();
}

init();
````

## File: frontend/agreement.html
````html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Пользовательское соглашение — ROMANSTORE ГИД</title>
  <link rel="stylesheet" href="css/reset.css" />
  <link rel="stylesheet" href="css/variables.css" />
  <link rel="stylesheet" href="css/main.css" />
</head>
<body>
<div class="page-wrapper"><div class="page-content">
  <header class="header"><a href="index.html" class="header__logo">← На главную</a></header>
  <div class="legal-page">
    <h1 class="legal-page__title">Пользовательское соглашение</h1>
    <p class="legal-page__date">Редакция от апреля 2026 г.</p>
    <div class="legal-content">
      <p>Используя платформу ROMANSTORE — ГИД, вы принимаете условия настоящего Пользовательского соглашения.</p>
      <h2>1. Общие положения</h2>
      <p>ROMANSTORE — ГИД является информационной платформой, которая помогает пользователям находить специалистов в сфере материнства. Платформа не является медицинской организацией и не оказывает медицинских услуг.</p>
      <h2>2. Ответственность</h2>
      <p>Вся информация на платформе носит исключительно ознакомительный характер. Решения, связанные со здоровьем, принимаются пользователем самостоятельно и в консультации с квалифицированным специалистом.</p>
      <h2>3. Специалисты</h2>
      <p>Специалисты, представленные на платформе, действуют самостоятельно. Платформа выступает посредником при организации первого контакта. Платформа не несёт ответственности за качество услуг, оказываемых специалистами.</p>
      <h2>4. Интеллектуальная собственность</h2>
      <p>Все материалы платформы защищены авторским правом. Копирование без согласия правообладателя запрещено.</p>
      <h2>5. Изменение условий</h2>
      <p>Мы оставляем за собой право изменять настоящее Соглашение. Актуальная версия всегда доступна на этой странице.</p>
    </div>
  </div>
</div></div>
<footer class="footer">
  <div class="footer__logo">ROMANSTORE — ГИД</div>
  <div class="footer__copy">© ROMANSTORE — ГИД, 2026. Все права защищены</div>
</footer>
</body>
</html>
````

## File: frontend/all-doctors.html
````html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Все специалисты — ROMANSTORE ГИД</title>
  <link rel="stylesheet" href="css/reset.css" />
  <link rel="stylesheet" href="css/variables.css" />
  <link rel="stylesheet" href="css/main.css" />
</head>
<body>

<div class="page-wrapper">
  <div class="page-content">

    <header class="header">
      <a href="specialists.html" class="header__logo">Назад</a>
      <a href="index.html" class="header__logo">ROMANSTORE — ГИД</a>
    </header>

    <section class="results-hero">
      <h1 class="results-hero__title">Все специалисты</h1>
      <p class="results-hero__sub">Выберите категорию или листайте всех</p>
    </section>

    <!-- Вкладки категорий -->
    <div class="results-tabs" id="all-doctors-category-tabs">
      <!-- JS render -->
    </div>

    <!-- Чаще всего обращаются (featured) -->
    <h2 class="results-section-title">Чаще всего обращаются</h2>
    <div class="featured-doctors" id="featured-doctors">
      <!-- JS render -->
    </div>

    <!-- Все остальные -->
    <div class="all-doctors-block fade-in">
      <h2 class="all-doctors-block__title">
        Все специалисты сервиса
      </h2>
      <div class="all-doctors-tabs" id="all-doctors-tabs">
        <!-- JS render -->
      </div>
      <div class="doctors-list" id="all-doctors-list">
        <!-- JS render -->
      </div>
    </div>

  </div>
</div>

<footer class="footer">
  <div class="footer__logo">ROMANSTORE — ГИД</div>
  <div class="footer__links">
    <a href="agreement.html" class="footer__link">Пользовательское соглашение</a>
    <a href="privacy.html" class="footer__link">Политика конфиденциальности</a>
    <a href="consent.html" class="footer__link">Согласие на обработку данных</a>
  </div>
  <a href="feedback.html" class="footer__link">Обратная связь</a>
  <div class="footer__disclaimer">
    ROMANSTORE — ГИД является информационной платформой и не оказывает медицинские услуги.
    Все материалы носят ознакомительный характер.
  </div>
  <div class="footer__copy">© ROMANSTORE — ГИД, 2026. Все права защищены</div>
</footer>

<script type="module" src="js/pages/AllDoctorsPage.js"></script>
</body>
</html>
````

## File: frontend/article-detail.html
````html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Статья — ROMANSTORE ГИД</title>
  <link rel="stylesheet" href="css/reset.css" />
  <link rel="stylesheet" href="css/variables.css" />
  <link rel="stylesheet" href="css/main.css" />
</head>
<body>

<div class="page-wrapper">
  <div class="page-content">

    <header class="header">
      <a href="articles.html" class="header__logo">Назад</a>
      <a href="index.html" class="header__logo">ROMANSTORE — ГИД</a>
    </header>

    <!-- Article Hero -->
    <div class="article-detail__hero">
      <img class="article-detail__img" id="article-img" src="" alt="" />
      <div class="article-detail__card">
        <span class="article-detail__tag" id="article-tag">Статья</span>
        <h1 class="article-detail__title" id="article-title">Загрузка...</h1>
        <p class="article-detail__subtitle" id="article-subtitle"></p>
      </div>
    </div>

    <!-- Article Body -->
    <div class="article-detail__body">
      <!-- Partner badge -->
      <div class="article-detail__partner" id="article-partner" style="display:none;">
        <div class="article-detail__partner-logo"></div>
        <div>
          <div class="article-detail__partner-name" id="article-partner-name"></div>
          <div class="article-detail__partner-label">Партнёрский материал</div>
        </div>
      </div>

      <!-- Content -->
      <div class="article-content" id="article-content">
        <!-- JS render -->
      </div>
    </div>

    <!-- Recommended doctors -->
    <section class="article-doctors fade-in">
      <h2 class="article-doctors__title">Специалисты, которые помогут</h2>
      <div class="doctors-list" id="article-doctors-list">
        <!-- JS render -->
      </div>
    </section>

    <!-- Bottom CTA -->
    <div style="padding: 0 20px 32px; display:flex; flex-direction:column; gap:12px;" class="fade-in">
      <a href="specialists.html" class="btn btn--primary btn--full">Подобрать специалиста</a>
      <a href="https://www.ozon.ru" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--full">Магазин ROMANSTORE</a>
      <a href="articles.html" class="btn btn--secondary btn--full">Смотреть все материалы</a>
    </div>

  </div>
</div>

<footer class="footer">
  <div class="footer__logo">ROMANSTORE — ГИД</div>
  <div class="footer__links">
    <a href="agreement.html" class="footer__link">Пользовательское соглашение</a>
    <a href="privacy.html" class="footer__link">Политика конфиденциальности</a>
    <a href="consent.html" class="footer__link">Согласие на обработку данных</a>
  </div>
  <a href="feedback.html" class="footer__link">Обратная связь</a>
  <div class="footer__disclaimer">
    ROMANSTORE — ГИД является информационной платформой и не оказывает медицинские услуги.
    Все материалы носят ознакомительный характер. Ответственность за медицинские решения несёт специалист.
  </div>
  <div class="footer__copy">© ROMANSTORE — ГИД, 2026. Все права защищены</div>
</footer>

<script type="module" src="js/pages/ArticleDetailPage.js"></script>
</body>
</html>
````

## File: frontend/articles.html
````html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Материалы и рекомендации — ROMANSTORE ГИД</title>
  <link rel="stylesheet" href="css/reset.css" />
  <link rel="stylesheet" href="css/variables.css" />
  <link rel="stylesheet" href="css/main.css" />
</head>
<body>

<div class="page-wrapper">
  <div class="page-content">

    <header class="header">
      <a href="articles.html" class="header__logo">Назад</a>
      <a href="index.html" class="header__logo">ROMANSTORE — ГИД</a>
    </header>

    <section class="articles-hero">
      <h1 class="articles-hero__title">Материалы и рекомендации</h1>
      <p class="articles-hero__sub">Собрали для вас всё, что помогает лучше понимать себя и своё состояние</p>
    </section>

    <!-- Articles Grid -->
    <div class="articles-grid" id="articles-grid">
      <!-- JS render -->
      <div class="article-card-full" style="opacity:0.4;">
        <div class="article-card-full__img"></div>
        <div class="article-card-full__body">
          <div style="height:12px;background:rgba(0,0,0,0.08);border-radius:6px;margin-bottom:8px;"></div>
          <div style="height:20px;background:rgba(0,0,0,0.08);border-radius:6px;margin-bottom:8px;"></div>
          <div style="height:40px;background:rgba(0,0,0,0.05);border-radius:6px;"></div>
        </div>
      </div>
    </div>

    <!-- CTA Block -->
    <div style="padding: 24px 20px; text-align:center;" class="fade-in">
      <div class="quiz-cta-block">
        <h3 class="quiz-cta-block__title">Подобрать специалиста</h3>
        <p class="quiz-cta-block__sub">Найдём подходящего врача под ваш запрос и этап</p>
        <a href="specialists.html" class="btn btn--outline btn--full">Подобрать специалиста</a>
      </div>
    </div>

    <!-- Shop CTA -->
    <div style="padding: 0 20px 24px; text-align:center;" class="fade-in">
      <a href="https://www.ozon.ru" target="_blank" rel="noopener noreferrer"
         class="btn btn--secondary btn--full">Магазин ROMANSTORE <img src="assets/icons/Arrowbrown.svg" alt=""></a>
    </div>

    <!-- Monthly recommendations -->
    <section class="articles-preview fade-in" style="margin-top:8px;">
      <div class="articles-preview__header">
        <h2 class="articles-preview__title">Рекомендации месяца</h2>
      </div>
      <div class="articles-preview__slider" id="monthly-articles">
        <!-- JS render -->
      </div>
    </section>

  </div>
</div>

<footer class="footer">
  <div class="footer__logo">ROMANSTORE — ГИД</div>
  <div class="footer__links">
    <a href="agreement.html" class="footer__link">Пользовательское соглашение</a>
    <a href="privacy.html" class="footer__link">Политика конфиденциальности</a>
    <a href="consent.html" class="footer__link">Согласие на обработку данных</a>
  </div>
  <div>
    <div class="footer__social-title">Мы в социальных сетях</div>
    <div class="footer__links">
      <a href="#" class="footer__link">Instagram</a>
      <a href="#" class="footer__link">Telegram</a>
    </div>
  </div>
  <a href="feedback.html" class="footer__link">Обратная связь</a>
  <div class="footer__disclaimer">
    ROMANSTORE — ГИД является информационной платформой и не оказывает медицинские услуги.
    Все материалы носят ознакомительный характер. Ответственность за медицинские решения несёт специалист.
  </div>
  <div class="footer__copy">© ROMANSTORE — ГИД, 2026. Все права защищены</div>
</footer>

<script type="module" src="js/pages/ArticlesPage.js"></script>
</body>
</html>
````

## File: frontend/consent.html
````html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Согласие на обработку данных — ROMANSTORE ГИД</title>
  <link rel="stylesheet" href="css/reset.css" /><link rel="stylesheet" href="css/variables.css" /><link rel="stylesheet" href="css/main.css" />
</head>
<body>
<div class="page-wrapper"><div class="page-content">
  <header class="header"><a href="index.html" class="header__logo">← На главную</a></header>
  <div class="legal-page">
    <h1 class="legal-page__title">Согласие на обработку персональных данных</h1>
    <p class="legal-page__date">Редакция от апреля 2026 г.</p>
    <div class="legal-content">
      <p>Заполняя форму заявки на платформе ROMANSTORE — ГИД, вы выражаете согласие на обработку ваших персональных данных на следующих условиях:</p>
      <h2>Состав данных</h2>
      <p>Имя, фамилия, способ связи, контактные данные (телефон или username мессенджера), а также текст вопроса или запроса (при наличии).</p>
      <h2>Цели обработки</h2>
      <p>Организация связи с выбранным специалистом, обработка заявки на консультацию.</p>
      <h2>Срок хранения</h2>
      <p>До достижения цели обработки или до отзыва согласия пользователем.</p>
      <h2>Права пользователя</h2>
      <p>Вы вправе в любой момент отозвать согласие, направив запрос через <a href="feedback.html" style="color:var(--color-primary);">обратную связь</a>. После отзыва согласия данные будут удалены в течение 10 рабочих дней.</p>
    </div>
  </div>
</div></div>
<footer class="footer">
  <div class="footer__logo">ROMANSTORE — ГИД</div>
  <div class="footer__copy">© ROMANSTORE — ГИД, 2026. Все права защищены</div>
</footer>
</body>
</html>
````

## File: frontend/doctor.html
````html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Специалист — ROMANSTORE ГИД</title>
  <link rel="stylesheet" href="css/reset.css" />
  <link rel="stylesheet" href="css/variables.css" />
  <link rel="stylesheet" href="css/main.css" />
</head>
<body>

<div class="page-wrapper">
  <div class="page-content">

    <header class="header">
      <a href="javascript:history.back()" class="header__logo">Назад</a>
      <a href="index.html" class="header__logo">ROMANSTORE — ГИД</a>
    </header>

    <!-- Doctor Hero — фото + инфо в одной карточке -->
    <div class="doctor-hero">
      <div class="doctor-hero__card">
        <img class="doctor-hero__photo" id="doctor-photo" src="" alt="Фото специалиста" />
        <div class="doctor-hero__info">
          <h1 class="doctor-hero__name" id="doctor-name">Загрузка...</h1>
          <div class="doctor-hero__spec" id="doctor-spec"></div>
          <div class="doctor-hero__desc" id="doctor-exp"></div>
        </div>
      </div>
    </div>

    <!-- Book button -->
    <div class="doctor-book-btn">
      <button class="btn btn--primary btn--full" id="btn-book-top">Записаться на приём</button>
    </div>

    <!-- Helps with -->
    <div class="doctor-helps fade-in">
      <div class="doctor-helps__title">С чем поможет?</div>
      <ul class="doctor-helps__list" id="doctor-helps-list"></ul>
    </div>

    <!-- About -->
    <div class="doctor-about fade-in">
      <div class="doctor-about__title">О специалисте</div>
      <p class="doctor-about__text" id="doctor-about-text"></p>

      <div class="accordion" id="doctor-accordion">
        <div class="accordion-item">
          <button class="accordion-toggle">
            Диагностика и лечение
            <span class="accordion-icon">∨</span>
          </button>
          <div class="accordion-content">
            <div class="accordion-content__inner" id="accordion-diagnostics"></div>
          </div>
        </div>
        <div class="accordion-item">
          <button class="accordion-toggle">
            Опыт работы
            <span class="accordion-icon">∨</span>
          </button>
          <div class="accordion-content">
            <div class="accordion-content__inner" id="accordion-experience"></div>
          </div>
        </div>
        <div class="accordion-item">
          <button class="accordion-toggle">
            Образование
            <span class="accordion-icon">∨</span>
          </button>
          <div class="accordion-content">
            <div class="accordion-content__inner" id="accordion-education"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Reviews -->
    <div class="doctor-reviews fade-in">
      <h2 class="doctor-reviews__title">Отзывы о специалисте</h2>
      <div class="doctor-reviews__slider" id="doctor-reviews-slider"></div>
    </div>

    <!-- Price -->
    <div class="doctor-price fade-in">
      <div class="doctor-price__title">Стоимость</div>
      <div class="doctor-price__row">
        <span>Консультация</span>
        <span class="doctor-price__value" id="doctor-price">—</span>
      </div>
    </div>

    <!-- Question hint -->
    <div class="doctor-question-hint fade-in">
      <p class="doctor-question-hint__text">
        Если вы не уверены, подходит ли вам специалист — вы можете сначала
        <strong>задать вопрос</strong>
      </p>
    </div>

    <!-- Actions -->
    <div class="doctor-actions fade-in">
      <button class="btn btn--primary btn--full" id="btn-book-bottom">Записаться на приём</button>
      <button class="btn btn--secondary btn--full" id="btn-question">Задать вопрос</button>
      <p class="doctor-actions__hint">Свяжемся с вами в течение 48 часов</p>
    </div>

    <div style="height:32px;"></div>

  </div>
</div>

<footer class="footer">
  <div class="footer__logo">ROMANSTORE — ГИД</div>
  <div class="footer__links">
    <a href="agreement.html" class="footer__link">Пользовательское соглашение</a>
    <a href="privacy.html" class="footer__link">Политика конфиденциальности</a>
    <a href="consent.html" class="footer__link">Согласие на обработку данных</a>
  </div>
  <a href="feedback.html" class="footer__link">Обратная связь</a>
  <div class="footer__disclaimer">
    ROMANSTORE — ГИД является информационной платформой и не оказывает медицинские услуги.
    Все материалы носят ознакомительный характер.
  </div>
  <div class="footer__copy">© ROMANSTORE — ГИД, 2026. Все права защищены</div>
</footer>

<script type="module" src="js/pages/DoctorPage.js"></script>
</body>
</html>
````

## File: frontend/feedback.html
````html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Обратная связь — ROMANSTORE ГИД</title>
  <link rel="stylesheet" href="css/reset.css" /><link rel="stylesheet" href="css/variables.css" /><link rel="stylesheet" href="css/main.css" />
</head>
<body>
<div class="page-wrapper"><div class="page-content">
  <header class="header"><a href="index.html" class="header__logo">← На главную</a></header>
  <div class="legal-page">
    <h1 class="legal-page__title">Обратная связь</h1>
    <p class="legal-page__date">Ответим в течение 48 часов</p>
    <div style="margin-top:24px;">
      <div class="form-group">
        <label class="form-label">Ваше имя</label>
        <input class="form-input" id="fb-name" type="text" placeholder="Имя" />
      </div>
      <div class="form-group">
        <label class="form-label">Контакт для ответа</label>
        <input class="form-input" id="fb-contact" type="text" placeholder="Email, Telegram или телефон" />
      </div>
      <div class="form-group">
        <label class="form-label">Сообщение</label>
        <textarea class="form-input" id="fb-message" rows="5" placeholder="Напишите ваш вопрос или пожелание..."></textarea>
      </div>
      <div class="form-checkbox">
        <input type="checkbox" id="fb-consent" />
        <label for="fb-consent">Согласен(а) на обработку персональных данных в соответствии с <a href="privacy.html">Политикой конфиденциальности</a></label>
      </div>
      <button class="btn btn--primary btn--full" id="fb-submit">Отправить</button>
      <div id="fb-success" style="display:none;text-align:center;padding:24px 0;">
        <div style="font-size:36px;margin-bottom:12px;">🌸</div>
        <div style="font-size:16px;font-weight:700;color:var(--color-text);">Сообщение отправлено!</div>
        <div style="font-size:13px;color:var(--color-text-light);margin-top:6px;">Ответим в течение 48 часов</div>
      </div>
    </div>
  </div>
</div></div>
<footer class="footer">
  <div class="footer__logo">ROMANSTORE — ГИД</div>
  <div class="footer__copy">© ROMANSTORE — ГИД, 2026. Все права защищены</div>
</footer>
<script type="module">
  import { api } from './js/core/Api.js';
  document.getElementById('fb-submit').addEventListener('click', async () => {
    const name = document.getElementById('fb-name').value;
    const contact = document.getElementById('fb-contact').value;
    const message = document.getElementById('fb-message').value;
    const consent = document.getElementById('fb-consent').checked;
    if (!message || !consent) { alert('Заполните сообщение и дайте согласие'); return; }
    try {
      await api.submitLead({ firstName: name, contact, question: message, type: 'feedback' });
      document.querySelector('.legal-page > div').style.display = 'none';
      document.getElementById('fb-success').style.display = 'block';
    } catch(e) { alert('Ошибка. Попробуйте позже.'); }
  });
</script>
</body>
</html>
````

## File: frontend/index.html
````html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ROMANSTORE — ГИД | Готовые решения для будущих мам</title>
  <meta name="description" content="Сервис по подбору специалистов в сфере материнства. От планирования до первых месяцев жизни ребёнка." />
 <link rel="stylesheet" href="css/reset.css" />
  <link rel="stylesheet" href="css/variables.css" />
  <link rel="stylesheet" href="css/main.css" />
</head>
<body>

<div class="page-wrapper">
  <div class="page-content">

    <!-- HEADER -->
    <section class="header-wrapper">
      <header class="header">
      <!-- <a href="index.html" class="header__logo">ROMANSTORE — ГИД</a> -->
      <a href="specialists.html" class="header__btn">Подобрать специалиста <img src="assets/icons/Arrowwhite.svg" alt=""></a>
    </header>

    <!-- HERO -->
    <section class="hero">
      <div class="hero__content">
        <div class="hero_logo">ROMANSTORE — ГИД</div>
        <h1 class="hero__title">
          Готовые решения в сфере материнства<br/>От планирования до первых месяцев жизни малыша
        </h1>
        <p class="hero__subtitle">
          Пространство, созданное женщинами для женщин. Сервис, который объединяет специалистов, бренды и практические рекомендации — всё, чтобы чувствовать себя комфортно на каждом этапе.
        </p>
        
      </div>
    </section>

    </section>
    <!-- TRUST -->
    <section class="trust fade-in">
      <h2 class="trust__title">Нам доверяют специалисты и бренды в сфере материнства</h2>
      <p class="trust__micro">
        Мы объединяем тех, кто ежедневно работает с будущими и молодыми мамами — чуткие специалисты и качественные бренды
      </p>
      <div class="marquee-wrapper" id="brands-marquee"></div>
    </section>

    <!-- CHOOSE -->
    <section class="choose fade-in">
      <h2 class="choose__title">Выберите, с чего сейчас начать</h2>
      <p class="choose_micro">Иногда достаточно одного маленького шага к себе</p>
      <div class="choose__cards">
        <a href="specialists.html" class="choose__card">
          <div>
            <div class="choose__card-text">Подобрать специалиста</div>
            <div class="choose__card-sub">Гинекологи, нутрициологи, психологи и другие</div>
          </div>
          <span class="choose__card-arrow"><img src="assets/icons/Arrowbrown.svg" alt="Arrow"></span>
        </a>
        <a href="articles.html" class="choose__card">
          <div>
            <div class="choose__card-text">Смотреть рекомендации</div>
            <div class="choose__card-sub">Статьи и материалы по материнству</div>
          </div>
          <span class="choose__card-arrow"><img src="assets/icons/Arrowbrown.svg" alt="Arrow"></span>
        </a>
      </div>
    </section>

    <!-- REVIEWS -->
    <section class="reviews fade-in">
      <div class="reviews__header">
        <h2 class="reviews__title">Отзывы о специалистах, представленных на платформе</h2>
        <p class="reviews__sub">Реальные истории наших клиентов</p>
      </div>
      <div class="reviews__slider" id="reviews-slider">
        <div class="spacer"></div>
        <!-- Рендерится JS -->
      </div>
      <div class="reviews__cta">
        <a href="specialists.html" class="btn btn--secondary">Все специалисты <img src="assets/icons/Arrowbrown.svg" alt=""></a>
      </div>
    </section>

    <!-- SHOP -->
    <section class="shop fade-in">
      <div class="shop__header">
        <h2 class="shop__title">ROMANSTORE — любовь к себе</h2>
        <p class="shop__sub">Товары для мам — с заботой о вас и малыше</p>
      </div>
      <div class="shop__slider" id="shop-slider">
        <div class="shop-card">
          <div class="shop-card__img" style="background: linear-gradient(135deg, #C4A882, #8B6F5E); display:flex; align-items:center; justify-content:center; color:white; font-size:13px;">Уходовый набор</div>
          <div class="shop-card__body">
            <div class="shop-card__name">Набор для ухода во время беременности</div>
            <div class="shop-card__price">от 1 490 ₽</div>
          </div>
        </div>
        <div class="shop-card">
          <div class="shop-card__img" style="background: linear-gradient(135deg, #D4B896, #A08070); display:flex; align-items:center; justify-content:center; color:white; font-size:13px;">Крем от растяжек</div>
          <div class="shop-card__body">
            <div class="shop-card__name">Крем от растяжек для будущих мам</div>
            <div class="shop-card__price">990 ₽</div>
          </div>
        </div>
        <div class="shop-card">
          <div class="shop-card__img" style="background: linear-gradient(135deg, #B89070, #906050); display:flex; align-items:center; justify-content:center; color:white; font-size:13px;">Подушка для кормления</div>
          <div class="shop-card__body">
            <div class="shop-card__name">Подушка для кормления</div>
            <div class="shop-card__price">2 290 ₽</div>
          </div>
        </div>
      </div>
      <div class="shop__cta">
        <a href="https://www.ozon.ru" target="_blank" rel="noopener noreferrer" class="btn btn--secondary">Перейти в магазин <img src="assets/icons/Arrowbrown.svg" alt=""></a>
      </div>
    </section>

    <!-- ARTICLES PREVIEW -->
    <section class="articles-preview fade-in">
      <div class="articles-preview__header">
        <h2 class="articles-preview__title">Материалы и рекомендации</h2>
        <p class="articles-preview_sub">Собрали для вас всё, что помогает лучше понимать себя и своё состояние</p>
      </div>
      <div class="articles-preview__slider" id="articles-preview-slider">
        <!-- Рендерится JS -->
      </div>
      <div style="padding: 16px 20px; text-align:center;">
        <a href="articles.html" class="btn btn--secondary">Все материалы <img src="assets/icons/Arrowbrown.svg" alt=""></a>
      </div>
    </section>

    <!-- STATS -->
    <section class="stats fade-in">
      <h2 class="stats__title">
          Платформа в цифрах
      </h2>
      <div class="stats__grid">
        <div class="stat-item">
          <img class="stat-item__icon" src="assets/icons/icon-hands.svg" alt="" />
          <div class="stat-item__number">50+</div>
          <div class="stat-item__label">Партнёров</div>
        </div>
        <div class="stat-item">
          <img class="stat-item__icon" src="assets/icons/icon-community.svg" alt="" />
          <div class="stat-item__number">80+</div>
          <div class="stat-item__label">Специалистов</div>
        </div>
        <div class="stat-item">
          <img class="stat-item__icon" src="assets/icons/icon-family.svg" alt="" />
          <div class="stat-item__number">1000+</div>
          <div class="stat-item__label">Пользователей</div>
        </div>
        <div class="stat-item">
          <img class="stat-item__icon" src="assets/icons/icon-reviews.svg" alt="" />
          <div class="stat-item__number">200+</div>
          <div class="stat-item__label">Отзывов</div>
        </div>
      </div>
    </section>

    <!-- TEAM -->
    <section class="team fade-in">
      <h2 class="team__title">Наша команда</h2>
      <div class="team__members">
        <div class="team-member">
          <img class="team-member__photo" src="assets/images/босс.jpg" alt="Вероника"></img>
          <div class="team-member__name">Вероника</div>
          <div class="team-member__role">Основатель ROMANSTORE</div>
        </div>
        <div class="team-member">
          <img class="team-member__photo" src="assets/images/ябосс.jpg" alt="Анастасия"></img>
          <div class="team-member__name">Анастасия</div>
          <div class="team-member__role">Основатель ROMANSTORE — ГИД</div>
        </div>
      </div>
    </section>

    <!-- CTA BOTTOM -->
    <section class="cta-bottom fade-in">
      <h2 class="cta-bottom__title">С чего начнём?</h2>
      <div class="cta-bottom__btns">
        <a href="specialists.html" class="btn btn--primary btn--full">Подобрать специалиста</a>
        <a href="https://www.ozon.ru" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--full">Магазин ROMANSTORE</a>
        <a href="articles.html" class="btn btn--secondary btn--full">Смотреть рекомендации</a>
      </div>
    </section>

  </div><!-- /page-content -->
</div><!-- /page-wrapper -->

<!-- FOOTER -->
<footer class="footer">
  <div class="footer__logo">ROMANSTORE — ГИД</div>
  <div class="footer__links">
    <a href="agreement.html" class="footer__link">Пользовательское соглашение</a>
    <a href="privacy.html" class="footer__link">Политика конфиденциальности</a>
    <a href="consent.html" class="footer__link">Согласие на обработку данных</a>
  </div>
  <div>
    <div class="footer__social-title">Мы в социальных сетях</div>
    <div class="footer__links">
      <a href="#" class="footer__link">Instagram</a>
      <a href="#" class="footer__link">Telegram</a>
      <a href="#" class="footer__link">ВКонтакте</a>
    </div>
  </div>
  <a href="feedback.html" class="footer__link">Обратная связь</a>
  <div class="footer__disclaimer">
    ROMANSTORE — ГИД является информационной платформой и не оказывает медицинские услуги.
    Все материалы носят ознакомительный характер. Ответственность за медицинские решения несёт специалист.
  </div>
  <div class="footer__copy">© ROMANSTORE — ГИД, 2026. Все права защищены</div>
</footer>

<script type="module" src="js/pages/HomePage.js"></script>
</body>
</html>
````

## File: frontend/privacy.html
````html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Политика конфиденциальности — ROMANSTORE ГИД</title>
  <link rel="stylesheet" href="css/reset.css" />
  <link rel="stylesheet" href="css/variables.css" />
  <link rel="stylesheet" href="css/main.css" />
</head>
<body>
<div class="page-wrapper">
  <div class="page-content">
    <header class="header">
      <a href="index.html" class="header__logo">На главную</a>
    </header>
    <div class="legal-page">
      <h1 class="legal-page__title">Политика конфиденциальности</h1>
      <p class="legal-page__date">Последнее обновление: апрель 2026 г.</p>
      <div class="legal-content">
        <p>Настоящая Политика конфиденциальности регулирует порядок обработки персональных данных пользователей платформы ROMANSTORE — ГИД.</p>
        <h2>1. Какие данные мы собираем</h2>
        <p>Мы собираем данные, которые вы предоставляете добровольно при заполнении формы заявки: имя, фамилию, способ связи и контактные данные (номер телефона или username в мессенджере).</p>
        <h2>2. Как мы используем данные</h2>
        <p>Данные используются исключительно для связи с вами с целью организации консультации со специалистом. Мы не продаём и не передаём ваши данные третьим лицам, за исключением специалиста, к которому вы записываетесь.</p>
        <h2>3. Хранение данных</h2>
        <p>Данные хранятся на защищённом сервере. Вы можете в любой момент запросить удаление ваших данных, написав нам через раздел «Обратная связь».</p>
        <h2>4. Файлы cookie</h2>
        <p>Сайт использует технические cookie для корректной работы. Данные cookie не содержат персональной информации.</p>
        <h2>5. Контакты</h2>
        <p>По всем вопросам, связанным с обработкой персональных данных, обращайтесь через раздел <a href="feedback.html" style="color:var(--color-primary);">Обратная связь</a>.</p>
      </div>
    </div>
  </div>
</div>
<footer class="footer">
  <div class="footer__logo">ROMANSTORE — ГИД</div>
  <div class="footer__copy">© ROMANSTORE — ГИД, 2026. Все права защищены</div>
</footer>
</body>
</html>
````

## File: frontend/quiz.html
````html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Подбор специалиста — ROMANSTORE ГИД</title>
  <link rel="stylesheet" href="css/reset.css" />
  <link rel="stylesheet" href="css/variables.css" />
  <link rel="stylesheet" href="css/main.css" />
</head>
<body>

<div class="page-wrapper">
  <div class="page-content">

    <header class="header">
      <a href="specialists.html" class="header__logo">Назад</a>
      <a href="index.html" class="header__logo">ROMANSTORE — ГИД</a>
    </header>

    <section class="quiz-page">
      <div class="quiz-page__header">
        <h1 class="quiz-page__title">Подберём специалиста под вашу ситуацию</h1>
        <p class="quiz-page__sub">Это займёт меньше минуты</p>
      </div>

      <!-- Progress -->
      <div class="quiz-progress">
        <div class="quiz-progress__dot active"></div>
        <div class="quiz-progress__dot"></div>
      </div>

      <!-- Quiz container -->
      <div id="quiz-container">

        <!-- Slide 1: Stage -->
        <div class="quiz-slide active" data-step="0" data-multi="false">
          <div class="quiz-card">
            <div class="quiz-card__question">На каком этапе вы сейчас?</div>
            <div class="quiz-options">
              <div class="quiz-option" data-value="planning">
                <div class="quiz-option__radio"></div>
                <span class="quiz-option__label">Я только планирую беременность</span>
              </div>
              <div class="quiz-option" data-value="pregnancy">
                <div class="quiz-option__radio"></div>
                <span class="quiz-option__label">Я уже беременна</span>
              </div>
              <div class="quiz-option" data-value="motherhood">
                <div class="quiz-option__radio"></div>
                <span class="quiz-option__label">Я уже Мама</span>
              </div>
            </div>
            <p class="quiz-card__hint">Это поможет точнее подобрать специалистов</p>
            <button class="btn btn--primary btn--full quiz-next-btn">Далее</button>
          </div>
        </div>

        <!-- Slide 2: Categories -->
        <div class="quiz-slide" data-step="1" data-multi="true">
          <div class="quiz-card">
            <div class="quiz-card__question">Что сейчас для вас более важно?</div>
            <div class="quiz-options">
              <div class="quiz-option" data-value="health">
                <div class="quiz-option__radio"></div>
                <span class="quiz-option__label">Проверить здоровье</span>
              </div>
              <div class="quiz-option" data-value="doctor">
                <div class="quiz-option__radio"></div>
                <span class="quiz-option__label">Найти врача</span>
              </div>
              <div class="quiz-option" data-value="nutrition">
                <div class="quiz-option__radio"></div>
                <span class="quiz-option__label">Питание и витамины</span>
              </div>
              <div class="quiz-option" data-value="psychology">
                <div class="quiz-option__radio"></div>
                <span class="quiz-option__label">Психологическое состояние</span>
              </div>
              <div class="quiz-option" data-value="recovery">
                <div class="quiz-option__radio"></div>
                <span class="quiz-option__label">Восстановление после родов</span>
              </div>
            </div>
            <p class="quiz-card__hint">Можно выбрать несколько вариантов</p>
            <button class="btn btn--primary btn--full quiz-next-btn">Далее</button>
          </div>
        </div>

      </div><!-- /quiz-container -->

      <!-- Thinking screen -->
      <div class="quiz-thinking" id="quiz-thinking">
        <div class="quiz-thinking__card">
          <h2 class="quiz-thinking__title">Думаем...</h2>
          <p class="quiz-thinking__sub">Подбираем специалистов под ваш запрос</p>
          <div class="quiz-thinking__dots">
            <div class="quiz-thinking__dot"></div>
            <div class="quiz-thinking__dot"></div>
            <div class="quiz-thinking__dot"></div>
          </div>
        </div>
      </div>

    </section>

  </div>
</div>

<footer class="footer">
  <div class="footer__logo">ROMANSTORE — ГИД</div>
  <div class="footer__links">
    <a href="agreement.html" class="footer__link">Пользовательское соглашение</a>
    <a href="privacy.html" class="footer__link">Политика конфиденциальности</a>
    <a href="consent.html" class="footer__link">Согласие на обработку данных</a>
  </div>
  <a href="feedback.html" class="footer__link">Обратная связь</a>
  <div class="footer__disclaimer">
    ROMANSTORE — ГИД является информационной платформой и не оказывает медицинские услуги.
    Все материалы носят ознакомительный характер. Ответственность за медицинские решения несёт специалист.
  </div>
  <div class="footer__copy">© ROMANSTORE — ГИД, 2026. Все права защищены</div>
</footer>

<script type="module" src="js/pages/QuizPage.js"></script>
</body>
</html>
````

## File: frontend/results.html
````html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Рекомендованные специалисты — ROMANSTORE ГИД</title>
  <link rel="stylesheet" href="css/reset.css" />
  <link rel="stylesheet" href="css/variables.css" />
  <link rel="stylesheet" href="css/main.css" />
</head>
<body>

<div class="page-wrapper">
  <div class="page-content">

    <header class="header">
      <a href="specialists.html" class="header__logo">Назад</a>
      <a href="index.html" class="header__logo">ROMANSTORE — ГИД</a>
    </header>

    <section class="results-hero">
      <h1 class="results-hero__title">С учётом вашего этапа и запроса</h1>
      <p class="results-hero__sub">подобрали специалистов и рекомендации</p>
    </section>

    <!-- Вкладки — JS заполняет сам -->
    <div class="results-tabs" id="results-tabs"></div>

    <h2 class="results-section-title">Чаще всего обращаются</h2>
    <div class="featured-doctors" id="featured-doctors"></div>

    <div class="all-doctors-block fade-in">
      <h2 class="all-doctors-block__title">
        Вы также можете посмотреть всех специалистов нашего сервиса и выбрать самостоятельно
      </h2>
      <div class="all-doctors-tabs" id="all-doctors-tabs"></div>
      <div class="doctors-list" id="all-doctors-list"></div>
    </div>

  </div>
</div>

<footer class="footer">
  <div class="footer__logo">ROMANSTORE — ГИД</div>
  <div class="footer__links">
    <a href="agreement.html" class="footer__link">Пользовательское соглашение</a>
    <a href="privacy.html" class="footer__link">Политика конфиденциальности</a>
    <a href="consent.html" class="footer__link">Согласие на обработку данных</a>
  </div>
  <a href="feedback.html" class="footer__link">Обратная связь</a>
  <div class="footer__disclaimer">
    ROMANSTORE — ГИД является информационной платформой и не оказывает медицинские услуги.
    Все материалы носят ознакомительный характер.
  </div>
  <div class="footer__copy">© ROMANSTORE — ГИД, 2026. Все права защищены</div>
</footer>

<script type="module" src="js/pages/ResultsPage.js"></script>
</body>
</html>
````

## File: frontend/review-detail.html
````html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Отзыв — ROMANSTORE ГИД</title>
  <link rel="stylesheet" href="css/reset.css" />
  <link rel="stylesheet" href="css/variables.css" />
  <link rel="stylesheet" href="css/main.css" />
</head>
<body>
<div class="page-wrapper">
  <div class="page-content">

    <header class="header header--light">
      <a href="javascript:history.back()" class="header__back">Назад</a>
      <a href="index.html" class="header__logo-link">ROMANSTORE — ГИД</a>
    </header>

    <div id="review-detail" style="min-height:60vh;"></div>

    <div style="padding:0 25px 48px;text-align:center;max-width:680px;margin:0 auto;">
      <a href="specialists.html" class="btn btn--primary btn--full">Найти специалиста</a>
    </div>

  </div>
</div>

<footer class="footer">
  <div class="footer__logo">ROMANSTORE — ГИД</div>
  <div class="footer__copy">© ROMANSTORE — ГИД, 2026. Все права защищены</div>
</footer>

<script type="module">
const MOCK_REVIEWS = [
  {
    id: 1,
    authorName: 'Алина Г.',
    rating: 5,
    title: 'Сопровождение нутрициолога во время беременности',
    text: [
      'Очень благодарна специалисту! Помогла разобраться с питанием, всё объяснила понятно и без лишнего стресса.',
      'Когда я впервые обратилась к Анне Петровне, я была на 10 неделе беременности и совершенно не понимала, как питаться правильно. Меня мучил токсикоз, я почти ничего не ела и очень переживала о том, хватает ли малышу питательных веществ.',
      'Анна Петровна составила индивидуальный план питания с учётом всех моих непереносимостей и симптомов. Объяснила, какие витамины действительно нужны, а какие — лишние траты. Рассказала, как справляться с тошнотой через правильный режим питания.',
      'Уже через две недели я почувствовала себя значительно лучше. К третьему триместру у меня были отличные показатели гемоглобина и всех витаминов. Я набрала ровно столько, сколько нужно.',
      'Очень рекомендую всем будущим мамам! Это одно из лучших вложений в своё здоровье и здоровье малыша.'
    ],
    doctorName: 'Иванова Анна Петровна',
    doctorSpec: 'Нутрициолог',
    doctorId: 2,
    date: '15 марта 2026',
  },
  {
    id: 2,
    authorName: 'Светлана М.',
    rating: 5,
    title: 'Наблюдение у гинеколога',
    text: [
      'Отличный специалист, очень внимательная и профессиональная. Чувствовала себя в надёжных руках на протяжении всей беременности.',
      'Я искала гинеколога, который будет вести беременность внимательно и без лишних назначений. Елена Сергеевна полностью оправдала ожидания.',
      'С первых недель она объясняла каждый анализ и каждое назначение. Никогда не торопилась, всегда отвечала на вопросы — даже на самые "глупые". После каждого приёма я уходила спокойной.',
      'Особенно ценю её подход к родам — она лично присутствовала и поддерживала меня. Роды прошли гладко, без осложнений.',
      'Буду наблюдаться только у неё при следующей беременности!'
    ],
    doctorName: 'Петрова Елена Сергеевна',
    doctorSpec: 'Гинеколог',
    doctorId: 1,
    date: '2 апреля 2026',
  },
  {
    id: 3,
    authorName: 'Мария Т.',
    rating: 5,
    title: 'Психологическая поддержка перед родами',
    text: [
      'Работа с психологом через платформу — это было лучшее решение. Справилась с тревогой перед родами. Спасибо!',
      'Я очень боялась родов. Страх нарастал с каждой неделей, я не могла нормально спать, постоянно читала страшные истории в интернете.',
      'Подруга посоветовала обратиться к психологу через ROMANSTORE ГИД. Честно говоря, я скептически отнеслась — казалось, что психолог не поможет с таким конкретным страхом.',
      'Но Юлия оказалась невероятным специалистом. Она дала конкретные техники работы с тревогой, помогла переосмыслить страх, научила дышать и расслабляться. Мы проработали мои установки о родах.',
      'К 38-й неделе я была спокойна и с нетерпением ждала встречи с малышом. Роды прошли хорошо — во многом благодаря нашей работе.'
    ],
    doctorName: 'Орлова Юлия',
    doctorSpec: 'Психолог',
    doctorId: 3,
    date: '10 апреля 2026',
  },
];

const params = new URLSearchParams(window.location.search);
const id = parseInt(params.get('id')) || 1;
const review = MOCK_REVIEWS.find(r => r.id === id) || MOCK_REVIEWS[0];

if (review) {
  document.title = review.title + ' — ROMANSTORE ГИД';
  const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
  const initials = review.authorName.charAt(0).toUpperCase();
  const textParagraphs = Array.isArray(review.text)
    ? review.text.map(p => `<p>${p}</p>`).join('')
    : review.text.split('\n\n').map(p => `<p>${p}</p>`).join('');

  document.getElementById('review-detail').innerHTML = `
    <div class="review-detail__card">
      <div class="review-detail__top">
        <div class="review-card__avatar review-card__avatar--lg">${initials}</div>
        <div>
          <div class="review-detail__author">${review.authorName}</div>
          <div class="review-detail__date">${review.date || ''}</div>
          <div class="review-detail__stars">${stars}</div>
        </div>
      </div>
      <h1 class="review-detail__title">${review.title}</h1>
      <div class="review-detail__text">${textParagraphs}</div>
      ${review.doctorName ? `
        <div class="review-detail__doctor">
          <div class="review-detail__doctor-label">Специалист</div>
          <a href="${review.doctorId ? `doctor.html?id=${review.doctorId}` : 'specialists.html'}"
             class="review-detail__doctor-card">
            <div class="review-card__doctor-avatar"></div>
            <div>
              <div class="review-card__doctor-name">${review.doctorName}</div>
              <div class="review-card__doctor-spec">${review.doctorSpec}</div>
            </div>
            <span class="review-detail__doctor-btn">Подробнее</span>
          </a>
        </div>
      ` : ''}
    </div>
  `;
}
</script>
</body>
</html>
````

## File: frontend/specialists.html
````html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Подбор специалиста — ROMANSTORE ГИД</title>
  <link rel="stylesheet" href="css/reset.css" />
  <link rel="stylesheet" href="css/variables.css" />
  <link rel="stylesheet" href="css/main.css" />
</head>
<body>

<div class="page-wrapper">
  <div class="page-content">

    <header class="header">
      <a href="index.html" class="header__logo">ROMANSTORE — ГИД</a>
    </header>

    <section class="specialists-hero">
      <h1 class="specialists-hero__title">Подбор специалиста — просто!</h1>
      <p class="specialists-hero__sub">
        Выберите категорию или пройдите подбор — мы поможем определить, что вам сейчас нужно
      </p>
    </section>

    <!-- Categories -->
    <div class="categories-list" id="categories-list">
      <a href="results.html?category=planning" class="category-item">Планирование беременности</a>
      <a href="results.html?category=pregnancy" class="category-item">Беременность и роды</a>
      <a href="results.html?category=recovery" class="category-item">Восстановление после родов</a>
      <a href="results.html?category=psychology" class="category-item">Психологическая поддержка</a>
      <a href="results.html?category=nutrition" class="category-item">Питание и витамины</a>
      <a href="results.html?category=breastfeeding" class="category-item">Грудное вскармливание и прикорм</a>
      <a href="results.html?category=child" class="category-item">Здоровье ребёнка</a>
      <a href="results.html?category=plastic" class="category-item">Пластическая хирургия</a>
      <a href="results.html?category=other" class="category-item">Одежда и товары</a>
    </div>

    <!-- Все специалисты -->
    <div class="all-specialists-btn fade-in">
      <a href="all-doctors.html" class="btn btn--primary btn--full">
        Все специалисты
      </a>
    </div>

    <!-- Quiz CTA -->
    <div class="quiz-cta-block fade-in">
      <h3 class="quiz-cta-block__title">Сделаем выбор вместе?</h3>
      <p class="quiz-cta-block__sub">
        Ответьте на несколько вопросов — мы подберём специалистов под вашу ситуацию
      </p>
      <a href="quiz.html" class="btn btn--outline btn--full">Пройти подбор</a>
    </div>

    <!-- Articles for this page -->
    <section class="articles-preview fade-in" style="margin-top:32px;">
      <div class="articles-preview__header">
        <h2 class="articles-preview__title">Специально для вас</h2>
      </div>
      <div class="articles-preview__slider" id="specialists-articles">
        <!-- JS render -->
      </div>
    </section>

  </div>
</div>

<footer class="footer">
  <div class="footer__logo">ROMANSTORE — ГИД</div>
  <div class="footer__links">
    <a href="agreement.html" class="footer__link">Пользовательское соглашение</a>
    <a href="privacy.html" class="footer__link">Политика конфиденциальности</a>
    <a href="consent.html" class="footer__link">Согласие на обработку данных</a>
  </div>
  <div>
    <div class="footer__social-title">Мы в социальных сетях</div>
    <div class="footer__links">
      <a href="#" class="footer__link">Instagram</a>
      <a href="#" class="footer__link">Telegram</a>
    </div>
  </div>
  <a href="feedback.html" class="footer__link">Обратная связь</a>
  <div class="footer__disclaimer">
    ROMANSTORE — ГИД является информационной платформой и не оказывает медицинские услуги.
    Все материалы носят ознакомительный характер. Ответственность за медицинские решения несёт специалист.
  </div>
  <div class="footer__copy">© ROMANSTORE — ГИД, 2026. Все права защищены</div>
</footer>

<script type="module" src="js/pages/SpecialistsPage.js"></script>
</body>
</html>
````

## File: .env.example
````
# ================================================================
# ROMANSTORE — ГИД: настройки окружения
# Скопируйте этот файл в .env и заполните значения
# Команда: cp .env.example .env
# ================================================================

# ── База данных PostgreSQL ──────────────────────────────────────
DB_HOST=localhost
DB_PORT=5432
DB_NAME=romanstore_gid
DB_USER=postgres
DB_PASSWORD=ваш_пароль_от_postgres

# ── Сервер ──────────────────────────────────────────────────────
PORT=3000

# ── Админка ─────────────────────────────────────────────────────
# Придумайте сложный пароль — им вы будете входить в /admin-panel
ADMIN_PASSWORD=придумайте_свой_пароль_минимум_12_символов

# Секретный ключ для JWT-токенов (любой случайный набор символов)
JWT_SECRET=какой-нибудь-длинный-секретный-ключ-минимум-32-символа

# ── Telegram-бот (уведомления о новых заявках) ──────────────────
# Как настроить:
# 1. Откройте Telegram → найдите @BotFather
# 2. Напишите /newbot → дайте боту имя → получите токен вида 7123456789:AAFxxx...
# 3. Напишите своему боту /start (один раз, иначе не сможет вам писать)
# 4. Узнайте ваш chat_id: откройте в браузере
#    https://api.telegram.org/bot<ВАШ_ТОКЕН>/getUpdates
#    Найдите "chat":{"id":123456789} — это и есть ваш chat_id
TELEGRAM_BOT_TOKEN=вставьте_токен_от_botfather
TELEGRAM_CHAT_ID=вставьте_ваш_chat_id
````

## File: .gitignore
````
.env
node_modules/
dist/
*.log
````

## File: package.json
````json
{
  "name": "romanstore-gid",
  "version": "1.0.0",
  "description": "ROMANSTORE — ГИД: платформа подбора специалистов в сфере материнства",
  "type": "module",
  "main": "backend/server.js",
  "scripts": {
    "start": "node backend/server.js",
    "dev": "nodemon backend/server.js",
    "db:init": "node backend/config/initDb.js"
  },
  "dependencies": {
    "bcryptjs": "^2.4.3",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1",
    "express": "^4.18.2",
    "express-rate-limit": "^8.3.2",
    "helmet": "^8.1.0",
    "jsonwebtoken": "^9.0.2",
    "node-telegram-bot-api": "^0.64.0",
    "pg": "^8.11.3",
    "winston": "^3.19.0"
  },
  "devDependencies": {
    "nodemon": "^3.0.2"
  }
}
````

## File: README.md
````markdown
# ROMANSTORE — ГИД: Полная инструкция по запуску

## Что вы получаете

- **Сайт** — подбор специалистов, опросник, статьи, магазин, отзывы
- **Бэкенд** — Node.js + Express + PostgreSQL
- **Админка** — управление врачами, статьями, отзывами, товарами магазина, заявками
- **Telegram-уведомления** — новая заявка → сообщение вам в телеграм

---

## Шаг 1: Установите PostgreSQL

### macOS
```bash
brew install postgresql@15
brew services start postgresql@15
```

### Ubuntu/Debian
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

### Windows
Скачайте установщик с https://www.postgresql.org/download/windows/

---

## Шаг 2: Создайте базу данных

```bash
# Войдите в PostgreSQL
psql -U postgres

# В консоли psql выполните:
CREATE DATABASE romanstore_gid;
\q
```

### Применить схему базы данных:
```bash
psql -U postgres -d romanstore_gid -f database/schema.sql
```

---

## Шаг 3: Настройте .env файл

```bash
# В корне проекта:
cp .env.example .env
```

Откройте `.env` и заполните:

```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=romanstore_gid
DB_USER=postgres
DB_PASSWORD=ваш_пароль

ADMIN_PASSWORD=придумайте_пароль_для_входа_в_админку
JWT_SECRET=любой-длинный-случайный-текст

# Telegram — заполните позже, без него тоже работает
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
```

---

## Шаг 4: Установите зависимости и запустите

```bash
# Установить зависимости (один раз)
npm install

# Запуск для разработки (с автоперезагрузкой)
npm run dev

# Запуск для продакшена
npm start
```

Сайт откроется на: **http://localhost:3000**
Админка: **http://localhost:3000/admin-panel**

---

## Как пользоваться админкой

Перейдите на http://localhost:3000/admin-panel и войдите с паролем из `.env` (ADMIN_PASSWORD).

### 👩‍⚕️ Врачи
- **Тариф Featured** — врач появляется в блоке «Чаще всего обращаются» на странице результатов
- **Тариф Standard** — врач появляется только в блоке «Все специалисты» внизу страницы
- **Активен до** — дата окончания подписки. Если дата прошла, врач автоматически скрывается с сайта
- **Категория** — определяет, при каком запросе/кнопке показывается врач:
  - `planning` = «Планирование беременности» → кнопка «Планирование» и опросник stage=planning
  - `recovery` = «Восстановление» → кнопка «Восстановление» + обязательно вместе с `plastic`
  - `gynecology` = «Гинекологи» — самая широкая категория, появляется везде
  - ... и т.д.

### 📄 Статьи
- **Рекомендованная (Featured)** — появляется в лентах «Рекомендуем» и «Специально для вас»
- **Обычная (Standard)** — видна только на вкладке «Все статьи», в ленту не попадает

### ⭐ Отзывы
- Создавайте отзывы и привязывайте их к врачам
- Видимость можно переключить одним кликом (Виден / Скрыт)

### 🛍️ Магазин
- Добавляйте товары с названием, ценой, фото и ссылкой на магазин
- Порядок сортировки: 1 = первый, 2 = второй и т.д.

### 📩 Заявки
- Все заявки с сайта попадают сюда
- Меняйте статус: Новая → Обработана → Закрыта

---

## Как настроить Telegram-бот

1. Откройте Telegram → найдите **@BotFather**
2. Напишите `/newbot`
3. Придумайте название бота (например «ROMANSTORE Заявки»)
4. Придумайте username бота (например `romanstore_leads_bot`)
5. Получите токен вида: `7123456789:AAFxxx...`
6. **Обязательно**: напишите своему боту любое сообщение (`/start`)
7. Узнайте ваш chat_id — откройте в браузере:
   ```
   https://api.telegram.org/bot<ВАШ_ТОКЕН>/getUpdates
   ```
   В ответе найдите: `"chat":{"id":123456789}` — это ваш chat_id
8. Заполните `.env`:
   ```
   TELEGRAM_BOT_TOKEN=7123456789:AAFxxx...
   TELEGRAM_CHAT_ID=123456789
   ```
9. Перезапустите сервер (`npm run dev`)

Теперь при каждой новой заявке с сайта вы будете получать сообщение в Telegram.

---

## Логика подбора врачей (опросник)

### Кнопки на странице «Подбор специалиста»:
| Кнопка | Какие категории врачей показываются |
|---|---|
| Планирование беременности | gynecology + planning (ЭКО-специалисты) |
| Беременность и роды | gynecology + pregnancy + doula |
| Восстановление после родов | recovery + plastic |
| Психологическая поддержка | psychology |
| Питание и витамины | nutrition |
| Грудное вскармливание | breastfeeding + pediatrics |
| Здоровье ребёнка | pediatrics |
| Пластическая хирургия | plastic + recovery |

### Опросник (2 шага):
**Шаг 1 — Этап:**
- «Планирую беременность» → gynecology, planning, nutrition, psychology
- «Уже беременна» → gynecology, pregnancy, doula, nutrition, psychology
- «Уже мама» → pediatrics, nutrition, psychology, recovery, breastfeeding

**Шаг 2 — Что важно:**
- «Проверить здоровье» → gynecology, pediatrics
- «Найти врача» → gynecology, doula
- «Питание и витамины» → nutrition
- «Психологическое состояние» → psychology
- «Восстановление после родов» → recovery, plastic
- «Грудное вскармливание» → breastfeeding, pediatrics
- «Планирование / ЭКО» → gynecology, planning

Итоговый список = объединение категорий из шага 1 и шага 2.

---

## Деплой на сервер

Для публикации в интернете нужен VPS-сервер. Рекомендуемые хостинги:
- **Timeweb Cloud** / **Selectel** — российские, от 350 ₽/мес
- **Hetzner** — европейский, от €4/мес

После покупки VPS:
```bash
# На сервере установите Node.js 18+ и PostgreSQL
# Скопируйте проект (git clone или через FTP)
# Заполните .env
# Установите PM2 для автозапуска:
npm install -g pm2
pm2 start backend/server.js --name romanstore
pm2 save
pm2 startup
```

Для HTTPS подключите Nginx + Certbot (Let's Encrypt).

---

## Структура проекта

```
romanstore-gid/
├── backend/
│   ├── server.js                  ← точка входа
│   ├── routes/index.js            ← все роуты API
│   ├── controllers/
│   │   ├── doctorsController.js
│   │   ├── articlesController.js
│   │   ├── reviewsController.js   ← НОВЫЙ
│   │   ├── productsController.js  ← НОВЫЙ
│   │   ├── leadsController.js
│   │   ├── quizController.js
│   │   └── adminController.js
│   ├── middleware/adminAuth.js
│   ├── services/telegram.js
│   └── config/db.js
├── frontend/                      ← сайт
├── admin/                         ← панель управления
│   ├── doctors.html
│   ├── articles.html
│   ├── reviews.html               ← НОВЫЙ
│   ├── products.html              ← НОВЫЙ
│   ├── leads.html
│   └── js/adminApi.js
├── database/schema.sql
├── .env.example
└── package.json
```
````
