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
