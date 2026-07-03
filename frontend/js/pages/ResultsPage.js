import { api } from '../core/Api.js';
import { DoctorCard } from '../components/DoctorCard.js';
import { FeaturedCarousel } from '../components/FeaturedCarousel.js';
import { FadeInObserver } from '../components/FadeInObserver.js';

let currentSpecs = [];
let allDoctors = [];
let carousel = null;

const specializationNamesMap = new Map();

function doctorMatchesSpecs(d) {
  if (currentSpecs.length === 0) return true;
  const docSpecs = Array.isArray(d.specialization_ids) ? d.specialization_ids.map(Number) : [];
  return currentSpecs.every(id => docSpecs.includes(Number(id)));
}

function renderFeatured(doctors) {
  const container = document.getElementById('featured-doctors');
  if (!container) return;
  const featuredAll = doctors.filter(d => d.tier === 'featured');
  const featuredFiltered = featuredAll.filter(doctorMatchesSpecs);
  const list = featuredFiltered.length ? featuredFiltered : featuredAll;
  
  container.innerHTML = '';
  if (!list.length) {
    container.innerHTML = '<p style="text-align:center;color:#A89080;padding:24px;font-size:13px;">Нет рекомендованных специалистов</p>';
    return;
  }
  carousel = new FeaturedCarousel(container, list, (doctorId) => { location.href = `doctor.html?id=${doctorId}`; });
}

function renderAll(doctors) {
  const container = document.getElementById('all-doctors-list');
  if (!container) return;
  const filtered = doctors.filter(doctorMatchesSpecs);
  container.innerHTML = filtered.length
    ? filtered.map(d => DoctorCard.renderListItem(d)).join('')
    : '<p style="padding:16px;color:#A89080;font-size:13px;">Специалисты не найдены</p>';
  container.querySelectorAll('.doctor-list-item').forEach(item => {
    item.addEventListener('click', () => { location.href = `doctor.html?id=${item.dataset.doctorId}`; });
  });
}

function updateTabs(specifications) {
  ['results-tabs', 'all-doctors-tabs'].forEach(containerId => {
    const el = document.getElementById(containerId);
    if (!el) return;
    const cls = containerId === 'results-tabs' ? 'results-tab' : 'all-doctors-tab';
    const isAllActive = currentSpecs.length === 0;
    
    let html = `<button class="${cls}${isAllActive ? ' active' : ''}" data-spec="all">Все</button>`;
    html += specifications.map(id => {
      const displayName = specializationNamesMap.get(id) || 'Специалист';
      const isActive = currentSpecs.includes(Number(id));
      return `<button class="${cls}${isActive ? ' active' : ''}" data-spec="${id}">${displayName}</button>`;
    }).join('');
    el.innerHTML = html;
  });
}

function bindTabs() {
  document.addEventListener('click', (e) => {
    const tab = e.target.closest('.results-tab, .all-doctors-tab');
    if (!tab) return;
    const specId = tab.dataset.spec;
    currentSpecs = (specId === 'all') ? [] : [Number(specId)];
    
    document.querySelectorAll('.results-tab, .all-doctors-tab').forEach(t => {
      t.classList.toggle('active', t.dataset.spec === specId);
    });
    
    renderFeatured(allDoctors);
    renderAll(allDoctors);
  });
}

async function init() {
  const params = new URLSearchParams(window.location.search);
  
  try {
    const stage = params.get('stage');
    const cats = params.get('cats');
    const category = params.get('category');
    
    let data;
    if (category) {
      data = await api.post('/quiz/match', { buttonCategory: category });
    } else if (stage && cats) {
      data = await api.post('/quiz/match', { stage, categories: cats.split(',') });
    } else {
      data = typeof api.getDoctors === 'function' ? await api.getDoctors() : await (await fetch('/api/doctors')).json();
    }
    
    allDoctors = data?.all || data?.doctors || [];
    console.log("Врачи получены:", allDoctors); // ОТЛАДКА
  } catch (e) {
    console.error('Ошибка загрузки:', e);
    return;
  }

  // СОБИРАЕМ ВСЕ СПЕЦИАЛИЗАЦИИ ИЗ ПОЛУЧЕННЫХ ВРАЧЕЙ
  const specSet = new Set();
  allDoctors.forEach(d => {
    if (Array.isArray(d.specialization_ids) && Array.isArray(d.specialization_names)) {
      d.specialization_ids.forEach((id, idx) => {
        if (id) {
          specSet.add(Number(id));
          specializationNamesMap.set(Number(id), d.specialization_names[idx]);
        }
      });
    }
  });

  const specifications = Array.from(specSet).sort((a, b) => 
    (specializationNamesMap.get(a) || '').localeCompare(specializationNamesMap.get(b) || '')
  );

  updateTabs(specifications);
  bindTabs();
  renderFeatured(allDoctors);
  renderAll(allDoctors);
  new FadeInObserver();
}

init();
