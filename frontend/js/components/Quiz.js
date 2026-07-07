import { Component } from '../core/Component.js';
import { toast } from './Toast.js';

export class Quiz extends Component {
  constructor(selector) {
    super(selector);
    this.currentStep = 0;
    this.answers = { lifeStageId: null, quizConcernIds: [] };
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
      const slide   = option.closest('.quiz-slide');
      const isMulti = slide.dataset.multi === 'true';
      if (isMulti) {
        option.classList.toggle('selected');
      } else {
        slide.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
        option.classList.add('selected');
      }
    });

    this.el.addEventListener('click', (e) => {
      if (e.target.closest('.quiz-next-btn')) this._handleNext();
    });
  }

  _showSlide(index) {
    this._slides.forEach((s, i) => s.classList.toggle('active', i === index));
    this._progressDots.forEach((d, i) => d.classList.toggle('active', i <= index));
    this.currentStep = index;
  }

  async _handleNext() {
    const currentSlide = this._slides[this.currentStep];
    if (!currentSlide) return;

    const selected = currentSlide.querySelectorAll('.quiz-option.selected');
    if (selected.length === 0) {
      toast.warn('Пожалуйста, выберите хотя бы один вариант');
      return;
    }

    if (this.currentStep === 0) {
      // Вопрос 1: этап — берём ID (data-value = ID из life_stages)
      this.answers.lifeStageId = selected[0].dataset.value;
    } else if (this.currentStep === 1) {
      // Вопрос 2: что важно — берём IDs
      this.answers.quizConcernIds = Array.from(selected).map(o => o.dataset.value);
    }

    const nextStep = this.currentStep + 1;

    if (nextStep < this._slides.length) {
      this._showSlide(nextStep);
    } else {
      this._slides.forEach(s => s.classList.remove('active'));
      if (this._thinking) this._thinking.classList.add('active');

      const params = new URLSearchParams({
        lifeStageId:    this.answers.lifeStageId,
        quizConcernIds: this.answers.quizConcernIds.join(','),
      });
      window.location.href = `results.html?${params}`;
    }
  }
}
