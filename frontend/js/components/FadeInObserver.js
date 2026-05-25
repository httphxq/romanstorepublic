/**
 * FadeInObserver — плавное появление элементов при скролле
 */
export class FadeInObserver {
  constructor(selector = '.fade-in') {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            this.observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );

    document.querySelectorAll(selector).forEach(el => {
      this.observer.observe(el);
    });
  }
}
