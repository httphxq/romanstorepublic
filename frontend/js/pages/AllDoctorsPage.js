import { api } from '../core/Api.js';
import { DoctorCard } from '../components/DoctorCard.js';
import { FeaturedCarousel } from '../components/FeaturedCarousel.js';
import { FadeInObserver } from '../components/FadeInObserver.js';

let allDoctors = [];
let currentProfessionId = '';
let carousel = null;
const professionNamesMap = new Map();

// Все профессии врача (id как строки, чтобы сравнивать было проще)
function getDoctorProfessionIds(d) {
  return Array.isArray(d.specialization_ids)
    ? d.specialization_ids.filter(Boolean).map(String)
    : [];
}

function doctorMatchesProfession(d, profId) {
  return getDoctorProfessionIds(d).includes(profId);
}

function renderFeatured(doctors) {
  const container = document.getElementById('featured-doctors');
  if (!container) return;

  // Featured врачи текущей профессии (или все featured если профессия не выбрана)
  const featured = currentProfessionId
    ? doctors.filter(d => d.tier === 'featured' && doctorMatchesProfession(d, currentProfessionId))
    : doctors.filter(d => d.tier === 'featured');

  const list = featured.length ? featured : [];

  if (!list.length) {
    container.innerHTML = '<p style="text-align:center;color:#A89080;padding:16px 25px;font-size:13px;">Нет рекомендованных специалистов</p>';
    return;
  }

  carousel = new FeaturedCarousel(
    container,
    list,
    (doctorId) => { location.href = `doctor.html?id=${doctorId}`; }
  );
}

function renderAll(doctors) {
  const container = document.getElementById('all-doctors-list');
  if (!container) return;

  // Стандартные врачи (не featured) текущей профессии
  const filtered = currentProfessionId
    ? doctors.filter(d => d.tier !== 'featured' && doctorMatchesProfession(d, currentProfessionId))
    : doctors.filter(d => d.tier !== 'featured');

  container.innerHTML = filtered.length
    ? filtered.map(d => DoctorCard.renderListItem(d)).join('')
    : '<p style="padding:16px;color:#A89080;font-size:13px;">Специалисты не найдены</p>';

  container.querySelectorAll('.doctor-list-item').forEach(item => {
    item.addEventListener('click', () => {
      location.href = `doctor.html?id=${item.dataset.doctorId}`;
    });
  });
}

function renderTabs(professionIds) {
  // Верхние вкладки (над featured)
  const topTabs = document.getElementById('all-doctors-category-tabs');
  if (topTabs) {
    topTabs.innerHTML = [
      `<button class="results-tab active" data-profession="">Все</button>`,
      ...professionIds.map(id =>
        `<button class="results-tab" data-profession="${id}">${professionNamesMap.get(id) || id}</button>`
      )
    ].join('');
  }

  // Нижние вкладки (над списком стандартных)
  const bottomTabs = document.getElementById('all-doctors-tabs');
  if (bottomTabs) {
    bottomTabs.innerHTML = [
      `<button class="all-doctors-tab active" data-profession="">Все</button>`,
      ...professionIds.map(id =>
        `<button class="all-doctors-tab" data-profession="${id}">${professionNamesMap.get(id) || id}</button>`
      )
    ].join('');
  }
}

function bindTabs() {
  document.querySelectorAll('.results-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.results-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentProfessionId = tab.dataset.profession;
      // Синхронизируем нижние вкладки
      document.querySelectorAll('.all-doctors-tab').forEach(t => {
        t.classList.toggle('active', t.dataset.profession === currentProfessionId);
      });
      renderFeatured(allDoctors);
      renderAll(allDoctors);
    });
  });

  document.querySelectorAll('.all-doctors-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.all-doctors-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentProfessionId = tab.dataset.profession;
      // Синхронизируем верхние вкладки
      document.querySelectorAll('.results-tab').forEach(t => {
        t.classList.toggle('active', t.dataset.profession === currentProfessionId);
      });
      renderFeatured(allDoctors);
      renderAll(allDoctors);
    });
  });
}

async function init() {
  try {
    const data = await api.getDoctors();
    allDoctors = data?.doctors || [];
  } catch (e) {
    console.error('Ошибка загрузки врачей:', e.message);
    document.getElementById('featured-doctors')?.insertAdjacentHTML(
      'beforebegin',
      '<p style="text-align:center;color:#A89080;padding:16px 25px;font-size:13px;">Не удалось загрузить специалистов</p>'
    );
    new FadeInObserver();
    return;
  }

  // Собираем только те профессии, у которых реально есть врачи, вместе с их названиями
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

  renderTabs(professionIds);
  renderFeatured(allDoctors);
  renderAll(allDoctors);
  bindTabs();

  new FadeInObserver();
}

init();
