import { Component } from '../core/Component.js';
import { api } from '../core/Api.js';
import { toast } from './Toast.js';
import { LEAD_TYPES, TIMEOUTS } from '../core/constants.js';

export class Modal extends Component {
  constructor() {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = Modal._template();
    document.body.appendChild(overlay);

    super(overlay);
    this._form       = this.el.querySelector('#lead-form');
    this._success    = this.el.querySelector('.modal__success');
    this._submitBtn  = this.el.querySelector('#modal-submit-btn');
    this._doctorName = '';
    this._doctorId   = null;
    this._mode       = LEAD_TYPES.BOOK;
    this._quizStage      = null;
    this._quizCategories = null;

    this._bindEvents();
  }

  static _template() {
    return `
      <div class="modal">
        <div class="modal__handle"></div>

        <div class="modal__form-content">
          <h2 class="modal__title">Записаться на приём</h2>
          <p class="modal__sub">Мы свяжемся с вами в течение 48 часов и организуем всё</p>

          <form id="lead-form" novalidate>
            <div class="form-group">
              <label class="form-label">Имя *</label>
              <input class="form-input" name="firstName" type="text"
                     placeholder="Ваше имя" autocomplete="given-name" />
            </div>
            <div class="form-group">
              <label class="form-label">Фамилия</label>
              <input class="form-input" name="lastName" type="text"
                     placeholder="Ваша фамилия" autocomplete="family-name" />
            </div>
            <div class="form-group">
              <label class="form-label">Как с вами связаться? *</label>
              <select class="form-select" name="contactMethod">
                <option value="">Выберите способ</option>
                <option value="phone">Телефон</option>
                <option value="telegram">Telegram</option>
                <option value="whatsapp">WhatsApp</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Контакт *</label>
              <input class="form-input" name="contact" type="text"
                     placeholder="+7 999 000 00 00 или @username" />
            </div>
            <div class="form-group" id="question-group" style="display:none">
              <label class="form-label">Ваш вопрос</label>
              <textarea class="form-input" name="question" rows="3"
                        placeholder="Напишите ваш вопрос..." maxlength="500"></textarea>
            </div>
            <div class="form-checkbox">
              <input type="checkbox" id="consent" name="consent" />
              <label for="consent">
                Я согласен(на) на обработку персональных данных в соответствии с
                <a href="privacy.html">Политикой конфиденциальности</a>
              </label>
            </div>
            <button type="submit" id="modal-submit-btn"
                    class="btn btn--primary btn--full" disabled>
              Отправить заявку
            </button>
          </form>
        </div>

        <div class="modal__success" style="display:none">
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

    // Галочка разблокирует кнопку
    this._form.querySelector('#consent').addEventListener('change', (e) => {
      this._submitBtn.disabled = !e.target.checked;
    });

    // Отправка
    this._form.addEventListener('submit', async (e) => {
      e.preventDefault();
      await this._handleSubmit();
    });
  }

  open(doctorId = null, doctorName = '', mode = LEAD_TYPES.BOOK, quizStage = null, quizCategories = null) {
    this._doctorId       = doctorId;
    this._doctorName     = doctorName;
    this._mode           = mode;
    this._quizStage      = quizStage;
    this._quizCategories = quizCategories;

    const title         = this.el.querySelector('.modal__title');
    const sub           = this.el.querySelector('.modal__sub');
    const questionGroup = this.el.querySelector('#question-group');

    if (mode === LEAD_TYPES.QUESTION) {
      title.textContent = 'Задать вопрос';
      sub.textContent   = 'Задайте вопрос специалисту — мы передадим и свяжемся с вами';
      questionGroup.style.display = 'block';
    } else {
      title.textContent = doctorName ? `Записаться к ${doctorName}` : 'Записаться на приём';
      sub.textContent   = 'Мы свяжемся с вами в течение 48 часов и организуем всё';
      questionGroup.style.display = 'none';
    }

    // Сброс формы
    this._form.reset();
    this._submitBtn.disabled    = true;
    this._submitBtn.textContent = 'Отправить заявку';
    this._success.style.display = 'none';
    this.el.querySelector('.modal__form-content').style.display = 'block';

    this.el.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  close() {
    this.el.classList.remove('open');
    document.body.style.overflow = '';
  }

  _validate(data) {
    if (!data.firstName?.trim()) {
      toast.error('Укажите ваше имя');
      return false;
    }
    if (!data.contactMethod) {
      toast.error('Выберите способ связи');
      return false;
    }
    if (!data.contact?.trim()) {
      toast.error('Укажите контакт для связи');
      return false;
    }
    if (!data.consent) {
      toast.warn('Необходимо согласие с политикой конфиденциальности');
      return false;
    }
    return true;
  }

  async _handleSubmit() {
    const data = Object.fromEntries(new FormData(this._form));

    if (!this._validate(data)) return;

    this._submitBtn.textContent = 'Отправляем...';
    this._submitBtn.disabled    = true;

    try {
      await api.submitLead({
        firstName:       data.firstName.trim(),
        lastName:        data.lastName?.trim() || null,
        contactMethod:   data.contactMethod,
        contact:         data.contact.trim(),
        question:        data.question?.trim() || null,
        doctorId:        this._doctorId,
        doctorName:      this._doctorName || null,
        type:            this._mode,
        quizStage:       this._quizStage,
        quizCategories:  this._quizCategories,
      });

      this.el.querySelector('.modal__form-content').style.display = 'none';
      this._success.style.display = 'block';
      setTimeout(() => this.close(), TIMEOUTS.MODAL_CLOSE_AFTER_SUCCESS);

    } catch (err) {
      toast.error('Произошла ошибка. Попробуйте ещё раз.');
      this._submitBtn.textContent = 'Отправить заявку';
      this._submitBtn.disabled    = false;
    }
  }
}

export const modal = new Modal();
