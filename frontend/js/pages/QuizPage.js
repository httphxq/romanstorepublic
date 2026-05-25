import { Quiz } from '../components/Quiz.js';
import { FadeInObserver } from '../components/FadeInObserver.js';

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('quiz-container');
  console.log('container:', container);  // ← добавь эту строку
  if (container) {
    new Quiz(container);
  }
  new FadeInObserver();
});
