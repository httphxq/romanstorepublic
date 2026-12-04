import { Component } from '../core/Component.js';
import { escapeHtml as esc } from '../core/utils.js';

const PLACEHOLDER = 'assets/images/doctor-placeholder.svg';

export class DoctorCard extends Component {

  static renderListItem(doctor) {
    return `
      <div class="doctor-list-item" data-doctor-id="${esc(doctor.id)}">
        <img
          class="doctor-list-item__photo"
          src="${esc(doctor.photo_url || doctor.photo || PLACEHOLDER)}"
          alt="${esc(doctor.name)}"
          onerror="this.onerror=null;this.src='${PLACEHOLDER}'"
        />
        <div class="doctor-list-item__info">
          <div class="doctor-list-item__name">${esc(doctor.name)}</div>
          <div class="doctor-list-item__spec">${esc(doctor.specialization)}</div>
          <div class="doctor-list-item__degree">${esc(doctor.degree || '')}</div>
        </div>
        <button class="doctor-list-item__btn"><img src="assets/icons/Arrowbrown.svg" alt="Подробнее"></button>
      </div>
    `;
  }

  static renderFeatured(doctor) {
    return `
      <div class="featured-doctor-card" data-doctor-id="${esc(doctor.id)}" data-pos="hidden">
        <img
          class="featured-doctor-card__photo"
          src="${esc(doctor.photo_url || doctor.photo || PLACEHOLDER)}"
          alt="${esc(doctor.name)}"
          onerror="this.onerror=null;this.style.background='linear-gradient(135deg,#C4A882,#8B6F5E)';this.style.display='none'"
        />
        <div class="featured-doctor-card__name">${esc(doctor.name)}</div>
        <div class="featured-doctor-card__spec">${esc(doctor.specialization)}</div>
        <div class="featured-doctor-card__degree">${esc(doctor.degree || '')}</div>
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
      <div class="review-card" data-review-index="${esc(idx)}">
        <div class="review-card__top">
          <div class="review-card__avatar">${esc(initials)}</div>
          <div>
            <div class="review-card__author">${esc(author)}</div>
            <div class="review-card__rating">
              <span class="review-card__stars">${stars}</span>
              ${esc(rating)}
            </div>
          </div>
        </div>
        ${title ? `<div class="review-card__title">${esc(title)}</div>` : ''}
        <div class="review-card__text">${esc(text)}</div>
        ${doctorName ? `
          <div class="review-card__doctor">
            <div class="review-card__doctor-avatar" style="overflow: hidden; display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 50%;">
              <img
                src="${esc(doctorPhoto || PLACEHOLDER)}"
                alt="${esc(doctorName)}"
                style="width: 100%; height: 100%; object-fit: cover;"
                onerror="this.onerror=null;this.src='${PLACEHOLDER}'"
              />
            </div>
            <div>
              <div class="review-card__doctor-name">${esc(doctorName)}</div>
              <div class="review-card__doctor-spec">${esc(doctorSpec)}</div>
            </div>
          </div>
        ` : ''}
        <a href="review-detail.html?id=${esc(reviewId)}" class="review-card__read-more" onclick="event.stopPropagation()">Читать далее</a>

      </div>
    `;
  }
}
