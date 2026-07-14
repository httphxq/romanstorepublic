import { api } from '../core/Api.js';
import { FadeInObserver } from '../components/FadeInObserver.js';

function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('ru', { day: 'numeric', month: 'long', year: 'numeric' });
}

async function init() {
  const upcomingGrid    = document.getElementById('events-upcoming-grid');
  const pastGrid        = document.getElementById('events-past-grid');
  const upcomingSection = document.getElementById('events-upcoming-section');
  const pastSection     = document.getElementById('events-past-section');
  const tabs            = document.querySelectorAll('.events-tab');

  let upcoming = [];
  let past     = [];

  try {
    const data = await api.getEvents();
    upcoming = data?.upcoming || [];
    past     = data?.past || [];
  } catch (e) {
    console.error('Ошибка загрузки мероприятий:', e.message);
  }

  const renderCard = (ev, isPast) => `
    <div class="article-card-full fade-in" onclick="location.href='event-detail.html?id=${ev.id}'" style="cursor:pointer;">
      ${ev.image_url
        ? `<img class="article-card-full__img" src="${ev.image_url}" alt="${ev.title}">`
        : `<div class="article-card-full__img" style="background:linear-gradient(135deg,#C4A882,#8B6F5E);"></div>`
      }
      <div class="article-card-full__body">
        <div class="article-card-full__meta">
          <span class="article-card-full__tag">${isPast ? 'Репортаж' : (ev.tag || 'Мероприятие')}</span>
          ${ev.event_date ? `<span class="article-card-full__date">${formatDate(ev.event_date)}</span>` : ''}
        </div>
        <h3 class="article-card-full__title">${ev.title}</h3>
        <p class="article-card-full__excerpt">${ev.excerpt || ''}</p>
        ${ev.location ? `<div style="font-size:12px;color:#A89080;margin-top:4px; text-align: center;">📍 ${ev.location}</div>` : ''}
      </div>
    </div>
  `;

  if (upcomingGrid) {
    upcomingGrid.innerHTML = upcoming.length
      ? upcoming.map(ev => renderCard(ev, false)).join('')
      : '<p style="padding:32px 25px;color:#A89080;font-size:13px;text-align:center;">Пока нет предстоящих мероприятий — загляните позже</p>';
  }

  if (pastGrid) {
    pastGrid.innerHTML = past.length
      ? past.map(ev => renderCard(ev, true)).join('')
      : '<p style="padding:32px 25px;color:#A89080;font-size:13px;text-align:center;">Прошедших мероприятий пока нет</p>';
  }

  // Переключение вкладок
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const isUpcoming = tab.dataset.tab === 'upcoming';
      if (upcomingSection) upcomingSection.style.display = isUpcoming ? 'block' : 'none';
      if (pastSection)     pastSection.style.display = isUpcoming ? 'none' : 'block';
    });
  });

  new FadeInObserver();
}

init();

