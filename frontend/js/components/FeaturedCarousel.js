export class FeaturedCarousel {
  constructor(containerSelector, doctors = [], onBookClick) {
    this.container = typeof containerSelector === 'string'
      ? document.querySelector(containerSelector)
      : containerSelector;
    if (!this.container) return;

    this.doctors     = doctors;
    this.onBookClick = onBookClick || (() => {});
    this.current     = 0;
    this._dragStartX = 0;
    this._dragDelta  = 0;
    this._isDragging = false;
    this._wheelAcc   = 0;
    this._wheelTimer = null;

    this._render();
    this._bindEvents();
  }

  _render() {
    const { doctors } = this;
    if (!doctors.length) {
      this.container.innerHTML =
        '<p style="text-align:center;color:#A89080;padding:32px 25px;">Специалисты появятся здесь</p>';
      return;
    }

    const track = document.createElement('div');
    track.className = 'featured-doctors__track';

    doctors.forEach(d => {
      const card = document.createElement('div');
      card.className        = 'featured-doctor-card';
      card.dataset.doctorId = d.id;
      card.dataset.pos      = 'hidden';

      const src = d.photo_url || d.photo || '';
      card.innerHTML = `
        <img class="featured-doctor-card__photo"
             src="${src}" alt="${d.name}"
             onerror="this.style.opacity='0'">
        <div class="featured-doctor-card__name">${d.name}</div>
        <div class="featured-doctor-card__spec">${d.specialization}</div>
        <div class="featured-doctor-card__degree">${d.degree || ''}</div>
        <button class="featured-doctor-card__btn" data-action="book">Записаться</button>
      `;
      track.appendChild(card);
    });

    const nav = document.createElement('div');
    nav.className = 'featured-doctors__nav';
    doctors.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className     = 'featured-doctors__dot' + (i === 0 ? ' active' : '');
      dot.dataset.index = i;
      nav.appendChild(dot);
    });

    this.container.innerHTML = '';
    this.container.appendChild(track);
    this.container.appendChild(nav);

    this.track = track;
    this.nav   = nav;
    this.cards = Array.from(track.querySelectorAll('.featured-doctor-card'));
    this._updatePositions();
  }

  _updatePositions() {
    const { cards, current } = this;
    const n = cards.length;
    cards.forEach((card, i) => {
      const diff    = ((i - current) % n + n) % n;
      const revDiff = n - diff;
      let pos;
      if      (diff === 0)             pos = 'center';
      else if (diff === 1)             pos = 'right';
      else if (diff === 2 && n > 3)    pos = 'far-right';
      else if (revDiff === 1)          pos = 'left';
      else if (revDiff === 2 && n > 3) pos = 'far-left';
      else                             pos = 'hidden';
      card.dataset.pos = pos;
    });
    this.nav.querySelectorAll('.featured-doctors__dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
    });
  }

  next() { this.current = (this.current + 1) % this.doctors.length; this._updatePositions(); }
  prev() { this.current = (this.current - 1 + this.doctors.length) % this.doctors.length; this._updatePositions(); }
  goTo(i) { this.current = ((i % this.doctors.length) + this.doctors.length) % this.doctors.length; this._updatePositions(); }

  _bindEvents() {
    const el = this.container;

    // Клик по карточке или кнопке
    el.addEventListener('click', e => {
      if (Math.abs(this._dragDelta) > 8) return;

      if (e.target.closest('[data-action="book"]')) {
        const card = e.target.closest('.featured-doctor-card');
        if (card) { e.stopPropagation(); this.onBookClick(card.dataset.doctorId); }
        return;
      }

      const card = e.target.closest('.featured-doctor-card');
      if (!card) return;
      const pos = card.dataset.pos;
      if (pos === 'right' || pos === 'far-right') this.next();
      else if (pos === 'left' || pos === 'far-left') this.prev();
    });

    // Dots
    el.addEventListener('click', e => {
      const dot = e.target.closest('.featured-doctors__dot');
      if (dot) this.goTo(parseInt(dot.dataset.index));
    });

    // Touch swipe
    el.addEventListener('touchstart', e => {
      this._dragStartX = e.touches[0].clientX;
      this._dragDelta  = 0;
    }, { passive: true });
    el.addEventListener('touchmove', e => {
      this._dragDelta = e.touches[0].clientX - this._dragStartX;
    }, { passive: true });
    el.addEventListener('touchend', () => {
      if (this._dragDelta < -50) this.next();
      else if (this._dragDelta > 50) this.prev();
    });

    // Тачпад (wheel) — накапливаем deltaX, переключаем по порогу
    let cooldown = false;
    el.addEventListener('wheel', e => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX) * 1.5) return;
      e.preventDefault();
      if (cooldown) return;
      this._wheelAcc += e.deltaX;
      clearTimeout(this._wheelTimer);
      this._wheelTimer = setTimeout(() => { this._wheelAcc = 0; }, 200);
      if (this._wheelAcc > 60) {
        this.next(); this._wheelAcc = 0;
        cooldown = true; setTimeout(() => { cooldown = false; }, 500);
      } else if (this._wheelAcc < -60) {
        this.prev(); this._wheelAcc = 0;
        cooldown = true; setTimeout(() => { cooldown = false; }, 500);
      }
    }, { passive: false });

    // Mouse drag
    el.addEventListener('mousedown', e => {
      this._isDragging = true;
      this._dragStartX = e.clientX;
      this._dragDelta  = 0;
      el.style.cursor  = 'grabbing';
    });
    window.addEventListener('mousemove', e => {
      if (!this._isDragging) return;
      this._dragDelta = e.clientX - this._dragStartX;
    });
    window.addEventListener('mouseup', () => {
      if (!this._isDragging) return;
      this._isDragging = false;
      el.style.cursor  = '';
      if (this._dragDelta < -50) this.next();
      else if (this._dragDelta > 50) this.prev();
    });
  }
}
