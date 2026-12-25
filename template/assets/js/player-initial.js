(() => {
  'use strict';

  document.querySelectorAll('.body-section-126').forEach(section => {
    const initial = section.querySelector('.body-section-126__iso');
    const links = [...section.querySelectorAll('.body-section-126__media a')];
    if (!initial || !links.length) return;

    let letterAnimation = null;
    let letterPhase = 'idle';
    let requestedLetter = '';
    const updateInitial = async (link, animate = true) => {
      if (!initial) return;
      const letter = link.querySelector('span').textContent.trim().charAt(0).toLocaleUpperCase();
      if (letter === requestedLetter) return;
      requestedLetter = letter;
      if (!animate || !initial.animate) {
        initial.textContent = letter;
        return;
      }
      // Retarget the pending letter without restarting an exit already in progress.
      if (letterPhase === 'exiting') return;
      const style = getComputedStyle(initial);
      const from = { opacity: style.opacity, transform: style.transform };
      // Keep a barely visible entrance running so rapid input cannot hold it at zero.
      if (letterPhase === 'entering' && Number(from.opacity) < .25) {
        initial.textContent = letter;
        return;
      }
      letterAnimation?.cancel();
      letterPhase = 'exiting';
      initial.style.willChange = 'transform, opacity';
      const exit = initial.animate([
        from,
        { opacity: 0, transform: 'translateX(-110px)' }
      ], { duration: Math.max(45, 180 * Number(from.opacity)), easing: 'ease-out', fill: 'both' });
      letterAnimation = exit;
      try {
        await exit.finished;
        initial.textContent = requestedLetter;
        exit.cancel();
        letterPhase = 'entering';
        const entrance = initial.animate([
          { opacity: 0, transform: 'translateX(0)' },
          { opacity: 1, transform: 'translateX(0)' }
        ], { duration: 220, easing: 'ease-out', fill: 'both' });
        letterAnimation = entrance;
        await entrance.finished;
        entrance.cancel();
        letterAnimation = null;
        letterPhase = 'idle';
        initial.style.removeProperty('will-change');
      } catch (_) {
        // A new selection can interrupt entry; its exit owns the next update.
      }
    };
    updateInitial(links.find(link => link.classList.contains('is-active')) || links[0], false);

    links.forEach(link => {
      ['mouseenter', 'focus', 'click'].forEach(event => {
        link.addEventListener(event, () => updateInitial(link));
      });
    });
  });
})();
