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
