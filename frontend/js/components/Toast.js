/**
 * Toast — лёгкие уведомления вместо alert()
 * Использование:
 *   import { toast } from './Toast.js';
 *   toast.error('Укажите ваше имя');
 *   toast.success('Заявка отправлена!');
 *   toast.warn('Выберите хотя бы один вариант');
 */

class Toast {
  constructor() {
    this._container = null;
    this._init();
  }

  _init() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this._createContainer());
    } else {
      this._createContainer();
    }
  }

  _createContainer() {
    if (this._container) return;
    this._container = document.createElement('div');
    this._container.className = 'toast-container';
    document.body.appendChild(this._container);
  }

  _show(message, type = 'info', duration = 3500) {
    if (!this._container) this._createContainer();

    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;

    const icons = { success: '✓', error: '✕', warn: '!', info: 'i' };
    toast.innerHTML = `
      <span class="toast__icon">${icons[type] || 'i'}</span>
      <span class="toast__msg">${message}</span>
      <button class="toast__close" aria-label="Закрыть">✕</button>
    `;

    toast.querySelector('.toast__close').addEventListener('click', () => this._remove(toast));
    this._container.appendChild(toast);

    // Анимация появления
    requestAnimationFrame(() => toast.classList.add('toast--visible'));

    // Автоудаление
    const timer = setTimeout(() => this._remove(toast), duration);
    toast._timer = timer;

    return toast;
  }

  _remove(toast) {
    clearTimeout(toast._timer);
    toast.classList.remove('toast--visible');
    toast.addEventListener('transitionend', () => toast.remove(), { once: true });
  }

  success(message, duration)  { return this._show(message, 'success', duration); }
  error(message, duration)    { return this._show(message, 'error', duration || 4500); }
  warn(message, duration)     { return this._show(message, 'warn', duration); }
  info(message, duration)     { return this._show(message, 'info', duration); }
}

export const toast = new Toast();
