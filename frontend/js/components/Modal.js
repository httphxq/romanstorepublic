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

    // if (!data.firstName || !data.contactMethod || !data.contact || !data.consent) {
    //   alert('Пожалуйста, заполните обязательные поля');
    //   return;
    // }
    if (!data.firstName) { alert('Укажите ваше имя'); return; }
    if (!data.contactMethod) { alert('Выберите способ связи'); return; }
    if (!data.contact) { alert('Укажите контакт'); return; }
    if (!data.consent) { alert('Необходимо согласие с политикой конфиденциальности'); return; }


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
