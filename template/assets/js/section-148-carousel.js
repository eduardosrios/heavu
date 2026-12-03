(() => {
    const gallery = document.querySelector('.body-section-148__gallery');
    if (!gallery) return;

    const track = gallery.querySelector('.body-section-148__rail');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let drag;

    gallery.addEventListener('keydown', (event) => {
        if (event.target !== gallery) return;

        const step = track.children[1].offsetLeft - track.children[0].offsetLeft;
        const positions = {
            ArrowLeft: gallery.scrollLeft - step,
            ArrowRight: gallery.scrollLeft + step,
            Home: 0,
            End: gallery.scrollWidth,
        };
        if (!Object.hasOwn(positions, event.key)) return;

        event.preventDefault();
        gallery.scrollTo({ left: positions[event.key], behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    });

    gallery.addEventListener('dragstart', (event) => event.preventDefault());
    gallery.addEventListener('pointerdown', (event) => {
        if (event.pointerType !== 'mouse' || event.button !== 0) return;
        drag = { id: event.pointerId, x: event.clientX, scrollLeft: gallery.scrollLeft };
    });

    gallery.addEventListener('pointermove', (event) => {
        if (drag?.id !== event.pointerId) return;
        const delta = event.clientX - drag.x;
        if (!gallery.hasPointerCapture(drag.id)) {
            if (Math.abs(delta) < 6) return;
            gallery.setPointerCapture(drag.id);
            gallery.classList.add('is-dragging');
        }
        gallery.scrollLeft = drag.scrollLeft - delta;
    });

    const finishDrag = (event) => {
        if (drag?.id !== event.pointerId) return;
        drag = undefined;
        gallery.classList.remove('is-dragging');
    };
    gallery.addEventListener('pointerup', finishDrag);
    gallery.addEventListener('pointercancel', finishDrag);
    gallery.addEventListener('pointerleave', (event) => {
        if (!gallery.hasPointerCapture(event.pointerId)) finishDrag(event);
    });
})();
