import { Component } from '../core/Component.js';

export class DoctorCard extends Component {

  static renderListItem(doctor) {
    return `
      <div class="doctor-list-item" data-doctor-id="${doctor.id}">
        <img
          class="doctor-list-item__photo"
          src="${doctor.photo_url || doctor.photo || 'assets/images/doctor-placeholder.jpg'}"
          alt="${doctor.name}"
          onerror="this.src='assets/images/doctor-placeholder.jpg'"
        />
        <div class="doctor-list-item__info">
          <div class="doctor-list-item__name">${doctor.name}</div>
          <div class="doctor-list-item__spec">${doctor.specialization}</div>
          <div class="doctor-list-item__degree">${doctor.degree || ''}</div>
        </div>
        <button class="doctor-list-item__btn"><img src="assets/icons/ArrowBrown.svg" alt="Подробнее"></button>
      </div>
    `;
  }

  static renderFeatured(doctor) {
    return `
      <div class="featured-doctor-card" data-doctor-id="${doctor.id}" data-pos="hidden">
        <img
          class="featured-doctor-card__photo"
          src="${doctor.photo_url || doctor.photo || 'assets/images/doctor-placeholder.jpg'}"
          alt="${doctor.name}"
          onerror="this.style.background='linear-gradient(135deg,#C4A882,#8B6F5E)';this.style.display='none'"
        />
        <div class="featured-doctor-card__name">${doctor.name}</div>
        <div class="featured-doctor-card__spec">${doctor.specialization}</div>
        <div class="featured-doctor-card__degree">${doctor.degree || ''}</div>
      </div>
    `;
  }

  static renderReviewCard(review, index) {
    const idx = (index !== undefined) ? index : 0;
    const initials = (review.authorName || review.author_name || '?').charAt(0).toUpperCase();
    const author   = review.authorName || review.author_name || 'Анонимно';
    const rating   = review.rating || 5;
    const stars    = '★'.repeat(Math.round(rating));
    const title    = review.title || '';
    const text     = review.text || '';
    const doctorName = review.doctorName || review.doctor_name || '';
    const doctorSpec = review.doctorSpec || review.doctor_spec || '';
    const reviewId   = review.id || (idx + 1);
    const doctorPhoto = review.doctorPhoto || review.doctor_photo || review.doctor_photo_url || (review.doctor && (review.doctor.photo_url || review.doctor.photo)) || '';

    return `
      <div class="review-card" data-review-index="${idx}">
        <div class="review-card__top">
          <div class="review-card__avatar">${initials}</div>
          <div>
            <div class="review-card__author">${author}</div>
            <div class="review-card__rating">
              <span class="review-card__stars">${stars}</span>
              ${rating}
            </div>
          </div>
        </div>
        ${title ? `<div class="review-card__title">${title}</div>` : ''}
        <div class="review-card__text">${text}</div>
        ${doctorName ? `
          <div class="review-card__doctor">
            <div class="review-card__doctor-avatar style="overflow: hidden; display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 50%;"">
            <img 
                src="${doctorPhoto || 'assets/images/doctor-placeholder.jpg'}" 
                alt="${doctorName}" 
                style="width: 100%; height: 100%; object-fit: cover;"
                onerror="this.src='assets/images/doctor-placeholder.jpg'"
              />
            </div>
            <div>
              <div class="review-card__doctor-name">${doctorName}</div>
              <div class="review-card__doctor-spec">${doctorSpec}</div>
            </div>
          </div>
        ` : ''}
            <a href="review-detail.html?id=${reviewId}" class="review-card__read-more" onclick="event.stopPropagation()">Читать далее</a>

      </div>
    `;
  }
}
