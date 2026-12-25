(() => {
    const gallery = document.querySelector('.body-section-148__gallery');
    if (!gallery) return;

    const track = gallery.querySelector('.body-section-148__rail');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const descriptionText = [...gallery.querySelectorAll('.body-section-148__description small')];

    // Animate exact heights so wrapped descriptions open and close at the same pace.
    function measureDescriptions() {
        descriptionText.forEach((text) => {
            text.parentElement.style.setProperty('--description-height', `${Math.ceil(text.getBoundingClientRect().height)}px`);
        });
    }

    measureDescriptions();
    if ('ResizeObserver' in window) {
        const descriptionObserver = new ResizeObserver(measureDescriptions);
        descriptionText.forEach((text) => descriptionObserver.observe(text));
    } else {
        window.addEventListener('resize', measureDescriptions, { passive: true });
    }
    if (document.fonts) document.fonts.ready.then(measureDescriptions);

    let drag;
    let visible = false;
    let pointerX;
    let frame = 0;
    let previousTime = 0;
    let position = 0;
    let velocity = 0;

    function stopMotion() {
        cancelAnimationFrame(frame);
        frame = 0;
        previousTime = 0;
        velocity = 0;
    }

    function stopFollowingPointer() {
        pointerX = undefined;
        stopMotion();
    }

    function enableManualScroll() {
        stopFollowingPointer();
        gallery.style.removeProperty('scroll-snap-type');
    }

    function animate(time) {
        frame = 0;
        if (!visible || document.hidden || pointerX === undefined || drag) {
            stopMotion();
            return;
        }

        const width = document.documentElement.clientWidth;
        const progress = Math.max(0, Math.min(1, pointerX / Math.max(1, width - 1)));
        const limit = gallery.scrollWidth - gallery.clientWidth;
        const target = limit * progress;
        const offset = position - target;

        if (Math.abs(offset) <= 0.05 && Math.abs(velocity) <= 0.05) {
            gallery.scrollLeft = target;
            stopMotion();
            return;
        }

        const elapsed = previousTime ? Math.min(64, time - previousTime) / 1000 : 0;
        previousTime = time;
        // Match the damped motion of the Barber hero's category rail.
        const response = reducedMotion.matches ? 12 : 7.5;
        const decay = Math.exp(-response * elapsed);
        const momentum = (velocity + response * offset) * elapsed;
        const next = target + (offset + momentum) * decay;
        position = Math.max(0, Math.min(limit, next));
        velocity = position === next ? (velocity - response * momentum) * decay : 0;
        gallery.scrollLeft = position;
        frame = requestAnimationFrame(animate);
    }

    function startMotion() {
        if (!visible || document.hidden || pointerX === undefined || frame || drag) return;
        if (gallery.scrollWidth <= gallery.clientWidth) return;

        // Free the rail from card snap points while it follows the mouse.
        gallery.style.scrollSnapType = 'none';
        position = gallery.scrollLeft;
        frame = requestAnimationFrame(animate);
    }

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting && entry.intersectionRect.height > 0;
            if (visible) startMotion();
            else stopMotion();
        });
        observer.observe(gallery);

        window.addEventListener('pointermove', (event) => {
            if (event.pointerType !== 'mouse' || event.buttons) return;
            pointerX = event.clientX;
            startMotion();
        }, { passive: true });
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) stopMotion();
            else startMotion();
        });
        reducedMotion.addEventListener('change', () => {
            stopMotion();
            startMotion();
        });
        window.addEventListener('resize', () => {
            stopMotion();
            startMotion();
        }, { passive: true });
    }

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
        enableManualScroll();
        gallery.scrollTo({ left: positions[event.key], behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    });

    gallery.addEventListener('dragstart', (event) => event.preventDefault());
    gallery.addEventListener('pointerdown', (event) => {
        if (event.pointerType === 'mouse') stopFollowingPointer();
        else enableManualScroll();
        if (event.pointerType !== 'mouse' || event.button !== 0) return;
        drag = { id: event.pointerId, x: event.clientX, scrollLeft: gallery.scrollLeft };
    });
    gallery.addEventListener('wheel', (event) => {
        if (event.deltaX || event.shiftKey) enableManualScroll();
    }, { passive: true });
    gallery.addEventListener('focusin', stopFollowingPointer);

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
