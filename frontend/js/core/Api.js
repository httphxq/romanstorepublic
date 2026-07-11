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

  // ---- Events ----
  async getEvents(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.get(`/events${query ? '?' + query : ''}`);
  }

  async getEventById(id) {
    return this.get(`/events/${id}`);
  }

  async submitEventSignup(eventId, data) {
    return this.post(`/events/${eventId}/signup`, data);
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

export const api = new Api();
