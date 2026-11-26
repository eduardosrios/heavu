(() => {
  'use strict';

  document.querySelectorAll('.body-section-126').forEach(section => {
    const initial = section.querySelector('.body-section-126__iso');
    const links = [...section.querySelectorAll('.body-section-126__media a')];
    if (!initial || !links.length) return;

    const updateInitial = link => {
      initial.textContent = link.querySelector('span').textContent.trim().charAt(0).toLocaleUpperCase();
    };
    updateInitial(links.find(link => link.classList.contains('is-active')) || links[0]);

    links.forEach(link => {
      ['mouseenter', 'focus', 'click'].forEach(event => {
        link.addEventListener(event, () => updateInitial(link));
      });
    });
  });
})();
