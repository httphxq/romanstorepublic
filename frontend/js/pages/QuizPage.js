import { Quiz } from '../components/Quiz.js';
import { FadeInObserver } from '../components/FadeInObserver.js';

document.addEventListener('DOMContentLoaded', async () => {
  const container = document.getElementById('quiz-container');
  const stagesOptionsContainer = document.getElementById('quiz-options-stages');
  const concernsOptionsContainer = document.getElementById('quiz-options-concerns');

  if (!container) return;

  try {
    // 1. Загружаем список врачей, чтобы вытащить из них живые варианты ответов
    const response = await fetch('/api/doctors');
    if (!response.ok) throw new Error('Не удалось загрузить врачей');
    const data = await response.json();
    const doctors = data.doctors || [];

    // --- РЕНДЕР 1-ГО ВОПРОСА (ЭТАПЫ + "ДРУГОЕ") ---
    if (stagesOptionsContainer) {
      // Собираем все ID этапов из базы, чтобы знать точные ID для "Планирую", "Беременна", "Мама"
      const stageMap = new Map(); // имя -> id
      doctors.forEach(d => {
        if (d.life_stage_ids && d.life_stage_names) {
          d.life_stage_ids.forEach((id, idx) => {
            stageMap.set(d.life_stage_names[idx].toLowerCase().trim(), id);
          });
        }
      });

      // Наши 4 неизменных этапа
      const hardcodedStages = [
        { label: 'Я только планирую беременность', searchName: 'планирую', fallbackValue: 'planning' },
        { label: 'Я уже беременна', searchName: 'беременна', fallbackValue: 'pregnancy' },
        { label: 'Я уже Мама', searchName: 'мама', fallbackValue: 'motherhood' },
        { label: 'Другое', searchName: 'другое', fallbackValue: 'other' }
      ];

      stagesOptionsContainer.innerHTML = hardcodedStages.map(stage => {
        // Ищем реальный ID этапа из базы данных по ключевому слову
        let actualValue = stage.fallbackValue;
        for (let [name, id] of stageMap.entries()) {
          if (name.includes(stage.searchName)) {
            actualValue = id;
            break;
          }
        }

        return `
          <div class="quiz-option" data-value="${actualValue}">
            <div class="quiz-option__radio"></div>
            <span class="quiz-option__label">${stage.label}</span>
          </div>
        `;
      }).join('');
    }

    // --- РЕНДЕР 2-ГО ВОПРОСА (ВАРИАНТЫ ОТВЕТОВ КВИЗА) ---
    if (concernsOptionsContainer) {
      const activeConcerns = new Map(); // id -> name

      // Вытаскиваем только те варианты ответов, которые проставлены у реальных врачей
      doctors.forEach(doctor => {
        if (doctor.quiz_concern_ids && doctor.quiz_concern_names) {
          doctor.quiz_concern_ids.forEach((id, index) => {
            const name = doctor.quiz_concern_names[index];
            if (id && name) {
              activeConcerns.set(id, name); // Map гарантирует уникальность
            }
          });
        }
      });

      if (activeConcerns.size > 0) {
        concernsOptionsContainer.innerHTML = Array.from(activeConcerns.entries()).map(([id, name]) => `
          <div class="quiz-option" data-value="${id}">
            <div class="quiz-option__radio"></div>
            <span class="quiz-option__label">${name}</span>
          </div>
        `).join('');
      } else {
        concernsOptionsContainer.innerHTML = '<p style="color:#A89080; font-size:14px; padding:10px 0;">Нет доступных вариантов вопросов. Добавьте их врачам в админке.</p>';
      }
    }

    // 2. Инициализируем сам Квиз только ПОСЛЕ того, как варианты вставились в HTML
    console.log('Инициализация квиза с динамическими данными');
    new Quiz(container);

  } catch (error) {
    console.error('Ошибка подготовки динамического квиза:', error);
    if (concernsOptionsContainer) {
      concernsOptionsContainer.innerHTML = '<p style="color:red;">Ошибка загрузки вопросов квиза</p>';
    }
    new Quiz(container);
  }

  new FadeInObserver();
});
