document.addEventListener('DOMContentLoaded', () => {
  const banner    = document.getElementById('cookie-banner');
  const acceptBtn = document.getElementById('cookie-accept');

  if (!banner || !acceptBtn) return;

  if (!localStorage.getItem('cookieAccepted')) {
    setTimeout(() => {
      banner.classList.add('cookie-banner--visible');
    }, 2000);
  }

  acceptBtn.addEventListener('click', () => {
    localStorage.setItem('cookieAccepted', 'true');
    banner.classList.remove('cookie-banner--visible');
  });
});
