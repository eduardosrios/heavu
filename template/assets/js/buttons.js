/* Delegation also supports buttons copied into other template sections. */
document.addEventListener('click', function (event) {
  const button = event.target.closest('button[data-button-href]');
  if (!button || button.disabled) return;
  const destination = button.dataset.buttonHref;
  if (!destination || destination === '#') return;
  if (destination.startsWith('#')) {
    const target = document.getElementById(destination.slice(1));
    if (target) {
      target.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        block: 'start'
      });
      return;
    }
  }
  window.location.assign(destination);
});
