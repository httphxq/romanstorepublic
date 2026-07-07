import { api } from '../core/Api.js';
import { DoctorCard } from '../components/DoctorCard.js';
import { FeaturedCarousel } from '../components/FeaturedCarousel.js';
import { FadeInObserver } from '../components/FadeInObserver.js';

let currentProfessionIds = []; // список выбранных specialization_id (обычно 0 или 1)
let allDoctors   = [];
const professionNamesMap = new Map();

function getDoctorProfessionIds(d) {
  return Array.isArray(d.specialization_ids)
    ? d.specialization_ids.filter(Boolean).map(String)
    : [];
}

function doctorMatchesProfession(d) {
  if (currentProfessionIds.length === 0) return true;
  const docIds = getDoctorProfessionIds(d);
  return currentProfessionIds.some(id => docIds.includes(id));
}

function renderFeatured(doctors) {
  const container = document.getElementById('featured-doctors');
  if (!container) return;
  const list = doctors.filter(d => d.tier === 'featured').filter(doctorMatchesProfession);
  container.innerHTML = '';
  if (!list.length) {
    container.innerHTML = '<p style="text-align:center;color:#A89080;padding:24px;font-size:13px;">Нет рекомендованных специалистов</p>';
    return;
  }
  new FeaturedCarousel(container, list, (id) => { location.href = `doctor.html?id=${id}`; });
}

function renderAll(doctors) {
  const container = document.getElementById('all-doctors-list');
  if (!container) return;
  const filtered = doctors.filter(doctorMatchesProfession);
  container.innerHTML = filtered.length
    ? filtered.map(d => DoctorCard.renderListItem(d)).join('')
    : '<p style="padding:16px;color:#A89080;font-size:13px;">Специалисты не найдены</p>';
  container.querySelectorAll('.doctor-list-item').forEach(item => {
    item.addEventListener('click', () => { location.href = `doctor.html?id=${item.dataset.doctorId}`; });
  });
}

function updateTabs(professionIds) {
  ['results-tabs', 'all-doctors-tabs'].forEach(containerId => {
    const el = document.getElementById(containerId);
    if (!el) return;
    const cls = containerId === 'results-tabs' ? 'results-tab' : 'all-doctors-tab';
    let html = `<button class="${cls} active" data-profession="all">Все</button>`;
    html += professionIds.map(id => {
      const name = professionNamesMap.get(id) || id;
      return `<button class="${cls}" data-profession="${id}">${name}</button>`;
    }).join('');
    el.innerHTML = html;
  });
}

function bindTabs() {
  document.addEventListener('click', (e) => {
    const tab = e.target.closest('.results-tab, .all-doctors-tab');
    if (!tab) return;
    const id = tab.dataset.profession;
    currentProfessionIds = id === 'all' ? [] : [id];
    document.querySelectorAll('.results-tab, .all-doctors-tab').forEach(t => {
      t.classList.toggle('active', t.dataset.profession === id);
    });
    renderFeatured(allDoctors);
    renderAll(allDoctors);
  });
}

async function init() {
  const params         = new URLSearchParams(window.location.search);
  const quizConcernIds = params.get('quizConcernIds')?.split(',').filter(Boolean) || [];
  const buttonCategory = params.get('category');

  try {
    let data;
    if (buttonCategory) {
      data = await api.post('/quiz/match', { buttonCategory });
    } else if (quizConcernIds.length) {
      data = await api.post('/quiz/match', { quizConcernIds });
    } else {
      data = await api.getDoctors();
    }
    allDoctors = data?.all || data?.doctors || [...(data?.featured||[]), ...(data?.standard||[])];
  } catch (e) {
    console.error('Ошибка загрузки врачей:', e);
    return;
  }

  // Собираем уникальные профессии из всех найденных врачей для вкладок
  const professionSet = new Set();
  allDoctors.forEach(d => {
    getDoctorProfessionIds(d).forEach((id, index) => {
      professionSet.add(id);
      if (!professionNamesMap.has(id) && Array.isArray(d.specialization_names)) {
        const name = d.specialization_names[index];
        if (name) professionNamesMap.set(id, name);
      }
    });
  });

  const professionIds = Array.from(professionSet).sort((a, b) =>
    (professionNamesMap.get(a)||a).localeCompare(professionNamesMap.get(b)||b, 'ru')
  );

  updateTabs(professionIds);
  bindTabs();
  renderFeatured(allDoctors);
  renderAll(allDoctors);
  new FadeInObserver();
}

init();
