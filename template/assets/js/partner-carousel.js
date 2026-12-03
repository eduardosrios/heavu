/* Section 76 uses the neighboring-card expansion from Barber 76y. */
(() => {
    'use strict';
    const section = document.querySelector('.body-section-76');
    const viewport = section && section.querySelector('.body-section-76__partner-grid');
    const originalCarousel = viewport && viewport.querySelector('.body-section-76__carousel');
    const photo = viewport && viewport.querySelector('img');
    if (!originalCarousel || !photo) return;

    const slides = [...originalCarousel.querySelectorAll('.body-section-76__slide')];
    const genericCopy = slides[1]?.querySelector('blockquote p');
    const templates = [];
    const track = document.createElement('div');
    track.className = 'body-section-76__partner-track';
    const desktop = matchMedia('(min-width: 992px)');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let current = 0;
    let busy = false;
    let queued = 0;

    // Retain existing typography, links, colors and supplied copy. Preview-only
    // partners use the existing general introduction, without a false attribution.
    slides.forEach(slide => {
        const detail = slide.querySelector('blockquote');
        const heading = detail.querySelector('b');
        const preview = slide.querySelector('.column-shell');
        [detail, ...slide.querySelectorAll('.column-shell')].forEach((source, index) => {
            const card = document.createElement('div');
            card.className = 'body-section-76__slide is-active body-section-76__brand';
            const sourceHeading = index === 0 ? heading : source.querySelector('b');
            const name = [...sourceHeading.childNodes].filter(node => node.nodeType === Node.TEXT_NODE).map(node => node.textContent).join('').trim();
            card.dataset.brand = name;
            card.setAttribute('role', 'group');
            card.setAttribute('aria-roledescription', 'slide');
            card.setAttribute('aria-label', name);
            const image = photo.cloneNode(true);
            image.className = 'body-section-76__brand-photo';
            const details = detail.cloneNode(true);
            details.classList.add('body-section-76__brand-details');
            if (index !== 0) {
                const title = details.querySelector('b');
                const link = title.querySelector('a');
                link.setAttribute('aria-label', `Read the ${name} partner story`);
                title.replaceChildren(link, document.createTextNode(name));
                if (genericCopy) details.querySelector('p').textContent = genericCopy.textContent;
                details.querySelector('cite')?.remove();
            }
            const compact = (index === 0 ? preview : source).cloneNode(true);
            compact.classList.add('body-section-76__brand-compact');
            if (index === 0) {
                const title = compact.querySelector('b');
                const link = title.querySelector('a');
                link.setAttribute('aria-label', `Read the ${name} partner story`);
                title.replaceChildren(link, document.createTextNode(name));
            }
            card.append(image, details, compact);
            templates.push(card);
        });
    });

    const initialHeight = viewport.getBoundingClientRect().height;
    const indexAt = offset => (current + offset + templates.length) % templates.length;
    const status = document.createElement('p');
    status.className = 'visually-hidden';
    status.setAttribute('aria-live', 'polite');
    viewport.id = originalCarousel.id;
    viewport.setAttribute('role', 'region');
    viewport.setAttribute('aria-roledescription', 'carousel');
    viewport.setAttribute('aria-label', 'Company cards');
    viewport.setAttribute('aria-busy', 'false');
    viewport.classList.remove('row', 'g-4', 'bootstrap-grid', 'section-grid-76-2');
    viewport.classList.add('body-section-76__partner-motion');
    viewport.replaceChildren(track);
    viewport.after(status);

    function render() {
        track.replaceChildren(...Array.from({ length: Math.max(5, templates.length) }, (_, index) => index - 1).map(offset => {
            const card = templates[indexAt(offset)].cloneNode(true);
            const active = offset === 0;
            const hidden = offset < 0 || offset > (desktop.matches ? 2 : 0);
            card.classList.toggle('is-current', active);
            card.setAttribute('aria-hidden', String(hidden));
            card.inert = hidden;
            for (const panel of card.children) {
                const compact = panel.classList.contains('body-section-76__brand-compact');
                panel.setAttribute('aria-hidden', String(compact ? active : !active));
                panel.inert = compact ? active : !active;
            }
            if (!desktop.matches) {
                const previews = document.createElement('div');
                previews.className = 'body-section-76__slide is-active body-section-76__brand-previews';
                for (const next of [1, 2]) {
                    const preview = templates[indexAt(offset + next)].querySelector('.body-section-76__brand-compact').cloneNode(true);
                    preview.classList.remove('body-section-76__brand-compact');
                    previews.append(preview);
                }
                card.append(previews);
            }
            return card;
        }));
        section.dataset.currentBrand = templates[current].dataset.brand;
        status.textContent = `${templates[current].dataset.brand}: company ${current + 1} of ${templates.length}`;
    }

    function measure() {
        viewport.style.setProperty('--partner-column', `${viewport.clientWidth / 4}px`);
        const contentHeight = Math.max(...[...track.querySelectorAll('.body-section-76__brand-details > .column-content')].map(content => content.getBoundingClientRect().height));
        const photoHeight = desktop.matches ? 0 : viewport.clientWidth * .75;
        viewport.style.setProperty('--partner-photo-height', `${photoHeight}px`);
        viewport.style.setProperty('--partner-detail-height', `${contentHeight + 48}px`);
        const height = desktop.matches ? Math.max(initialHeight, contentHeight + 48) : photoHeight + contentHeight + 48 + 180;
        viewport.style.setProperty('--partner-height', `${height}px`);
    }

    async function move(direction) {
        if (busy) { queued = direction; return; }
        busy = true;
        viewport.setAttribute('aria-busy', 'true');
        const outgoing = track.children[1];
        const incoming = track.children[1 + direction];
        const wide = desktop.matches;
        const timing = { duration: reduced.matches ? 600 : 1100, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'both' };
        const background = getComputedStyle(outgoing.querySelector('blockquote')).backgroundColor;
        const compactBackground = getComputedStyle(outgoing.querySelector('.body-section-76__partner-brand')).backgroundColor;
        const border = getComputedStyle(outgoing.querySelector('blockquote')).borderLeftColor;
        outgoing.classList.remove('is-current');
        incoming.classList.add('is-current');
        const animations = [track.animate([
            { transform: `translateX(${wide ? -25 : -100}%)` },
            { transform: `translateX(${wide ? (direction > 0 ? -50 : 0) : (direction > 0 ? -200 : 0)}%)` }
        ], timing)];
        if (wide) {
            animations.push(outgoing.animate([{ width: '50%' }, { width: '25%' }], timing));
            animations.push(incoming.animate([{ width: '25%' }, { width: '50%' }], timing));
        }
        for (const [card, entering] of [[outgoing, false], [incoming, true]]) {
            animations.push(card.querySelector('.body-section-76__brand-photo').animate([{ opacity: 1 }, { opacity: 1 }], timing));
            animations.push(card.querySelector('blockquote').animate([
                { opacity: 1, backgroundColor: entering && wide ? compactBackground : background, borderLeftColor: entering && wide ? 'transparent' : border },
                { opacity: 1, backgroundColor: !entering && wide ? compactBackground : background, borderLeftColor: !entering && wide ? 'transparent' : border }
            ], timing));
            const content = card.querySelector('blockquote > .column-content');
            animations.push(content.animate(entering ? [
                { opacity: 0, transform: `translateX(${direction * 16}px)`, offset: 0 },
                { opacity: 0, transform: `translateX(${direction * 16}px)`, offset: .25 },
                { opacity: 1, transform: 'translateX(0)', offset: 1 }
            ] : [
                { opacity: 1, transform: 'translateX(0)', offset: 0 },
                { opacity: direction > 0 ? 1 : 0, transform: 'translateX(0)', offset: direction > 0 ? .7 : .5 },
                { opacity: 0, transform: `translateX(${-direction * 16}px)`, offset: 1 }
            ], timing));
            animations.push(card.querySelector('.body-section-76__brand-compact').animate([
                { opacity: entering ? 1 : 0, transform: `translateY(${entering ? 0 : 12}px)`, offset: 0 },
                { opacity: 0, transform: `translateY(${entering ? -12 : 12}px)`, offset: entering ? .2 : .6 },
                { opacity: entering || direction > 0 ? 0 : 1, transform: `translateY(${entering ? -12 : 0}px)`, offset: 1 }
            ], timing));
        }
        await Promise.all(animations.map(animation => animation.finished.catch(() => {})));
        current = indexAt(direction);
        render();
        animations.forEach(animation => animation.cancel());
        measure();
        viewport.setAttribute('aria-busy', 'false');
        busy = false;
        if (queued) { const next = queued; queued = 0; move(next); }
    }

    render();
    measure();
    new ResizeObserver(measure).observe(viewport);
    document.fonts.ready.then(measure);
    desktop.addEventListener('change', () => { render(); measure(); });
    for (const [selector, direction, label] of [
        ['.body-section-76__carousel-prev', -1, 'Previous company card'],
        ['.body-section-76__carousel-next', 1, 'Next company card']
    ]) {
        const button = section.querySelector(selector);
        button.setAttribute('aria-label', label);
        button.addEventListener('click', () => move(direction));
    }
})();
