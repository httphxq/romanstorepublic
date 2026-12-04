/**
 * Экранирует строку для безопасной вставки в HTML (innerHTML / атрибуты).
 * ВСЕ данные из БД, которые попадают в шаблон, надо оборачивать в escapeHtml —
 * особенно заявки: их поля вводят анонимные посетители сайта.
 */
export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[ch]));
}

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
  getDoctors()            { return this.req('GET', '/admin/doctors'); }
  createDoctor(data)      { return this.req('POST', '/admin/doctors', data); }
  updateDoctor(id, data)  { return this.req('PUT', `/admin/doctors/${id}`, data); }
  deleteDoctor(id)        { return this.req('DELETE', `/admin/doctors/${id}`); }

  // Профессии
  getProfessions()             { return this.req('GET', '/dictionary/professions'); }
  createProfession(data)       { return this.req('POST', '/admin/professions', data); }
  setProfessionMappings(id, d) { return this.req('PUT', `/admin/professions/${id}/mappings`, d); }
  deleteProfession(id)         { return this.req('DELETE', `/admin/professions/${id}`); }

  // Справочники (категории / квиз-варианты) — используются на странице "Профессии"
  getCategories()          { return this.req('GET', '/dictionary/categories'); }
  createCategory(data)     { return this.req('POST', '/admin/dictionary/categories', data); }
  getQuizConcerns()        { return this.req('GET', '/dictionary/quiz-concerns'); }
  createQuizConcern(data)  { return this.req('POST', '/admin/dictionary/quiz-concerns', data); }

  // Статьи
  getArticles()                { return this.req('GET', '/articles?limit=200'); }
  getArticleDoctors(articleId) { return this.req('GET', `/admin/articles/${articleId}/doctors`); }
  createArticle(data)          { return this.req('POST', '/admin/articles', data); }
  updateArticle(id, data)      { return this.req('PUT', `/admin/articles/${id}`, data); }
  deleteArticle(id)            { return this.req('DELETE', `/admin/articles/${id}`); }

  // Мероприятия
  getEvents()              { return this.req('GET', '/admin/events'); }
  createEvent(data)        { return this.req('POST', '/admin/events', data); }
  updateEvent(id, data)    { return this.req('PUT', `/admin/events/${id}`, data); }
  deleteEvent(id)          { return this.req('DELETE', `/admin/events/${id}`); }

  // Заявки на мероприятия
  getEventSignups(params = {}) {
    const q = new URLSearchParams(params).toString();
    return this.req('GET', `/admin/event-signups${q ? '?' + q : ''}`);
  }
  updateEventSignupStatus(id, status) {
    return this.req('PATCH', `/admin/event-signups/${id}/status`, { status });
  }

  // Отзывы
  getReviews()                  { return this.req('GET', '/admin/reviews'); }
  createReview(data)            { return this.req('POST', '/admin/reviews', data); }
  updateReview(id, data)        { return this.req('PUT', `/admin/reviews/${id}`, data); }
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
      <a class="sidebar__link ${active === 'professions' ? 'active' : ''}" href="professions.html">
        <span class="sidebar__link-icon">🩺</span> Профессии
      </a>
      <a class="sidebar__link ${active === 'articles' ? 'active' : ''}" href="articles.html">
        <span class="sidebar__link-icon">📄</span> Статьи
      </a>
      <a class="sidebar__link ${active === 'events' ? 'active' : ''}" href="events.html">
        <span class="sidebar__link-icon">🎉</span> Мероприятия
      </a>
      <a class="sidebar__link ${active === 'event-signups' ? 'active' : ''}" href="event-signups.html">
        <span class="sidebar__link-icon">📝</span> Заявки на мероприятия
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