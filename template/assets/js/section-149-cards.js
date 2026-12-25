(() => {
    const grid = document.querySelector('.body-section-149__grid');
    if (!grid) return;

    const cards = [...grid.querySelectorAll('.body-section-149__card')];
    const defaultCard = grid.querySelector('[data-strategy-default]');

    function activate(card) {
        cards.forEach((item) => item.classList.toggle('is-active', item === card));
    }

    function restoreSelection() {
        const focused = cards.find((card) => card.contains(document.activeElement));
        const hovered = cards.find((card) => card.matches(':hover'));
        activate(focused || hovered || defaultCard);
    }

    cards.forEach((card) => {
        card.addEventListener('pointerenter', (event) => {
            if (event.pointerType === 'mouse' || event.pointerType === 'pen') activate(card);
        });
        card.addEventListener('pointerleave', restoreSelection);
    });

    grid.addEventListener('focusin', (event) => {
        const card = event.target.closest('.body-section-149__card');
        if (card) activate(card);
    });
    grid.addEventListener('focusout', () => requestAnimationFrame(restoreSelection));
    grid.addEventListener('pointerleave', restoreSelection);

    activate(defaultCard);
})();
