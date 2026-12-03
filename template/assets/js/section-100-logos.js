(() => {
    const track = document.querySelector('.body-section-100__logo-track');
    if (!track) return;

    // A hidden second set keeps the eight-logo loop seamless.
    Array.from(track.children).forEach((logo) => {
        const copy = logo.cloneNode(true);
        copy.setAttribute('aria-hidden', 'true');
        copy.removeAttribute('role');
        copy.querySelector('img').alt = '';
        track.append(copy);
    });
})();
