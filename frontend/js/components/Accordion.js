import { Component } from '../core/Component.js';

export class Accordion extends Component {
  init() {
    this.delegate('click', '.accordion-toggle', (e, toggle) => {
      const item = toggle.closest('.accordion-item');
      item.classList.toggle('open');
    });
  }
}