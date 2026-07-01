import { Component } from '../core/Component.js';
import { api } from '../core/Api.js';
import { toast } from './Toast.js';

export class Quiz extends Component {
  constructor(selector) {
    super(selector);
    this.currentStep = 0;
    this.answers = { stage: null, categories: [] };
  }

  init() {
    this._slides       = Array.from(this.el.querySelectorAll('.quiz-slide'));
    this._progressDots = Array.from(document.querySelectorAll('.quiz-progress__dot'));
    this._thinking     = document.getElementById('quiz-thinking');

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
    this._slides.forEach((s, i) => s.classList.toggle('active', i === index));
    this._progressDots.forEach((d, i) => d.classList.toggle('active', i <= index));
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
      // Лёгкое встряхивание слайда
      currentSlide.style.animation = 'none';
      currentSlide.offsetHeight;
      currentSlide.style.animation = '';
      toast.warn('Пожалуйста, выберите хотя бы один вариант');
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
      if (this._thinking) this._thinking.classList.add('active');

      try {
        await api.post('/quiz/match', {
          stage:      this.answers.stage,
          categories: this.answers.categories,
        });

        const params = new URLSearchParams({
          stage: this.answers.stage,
          cats:  this.answers.categories.join(','),
        });
        window.location.href = `results.html?${params}`;
      } catch (e) {
        if (this._thinking) this._thinking.classList.remove('active');
        toast.error('Не удалось загрузить результаты. Попробуйте ещё раз.');
      }
    }
  }
}
