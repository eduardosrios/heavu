/* Fill two tag rows without shrinking text or clipping partial tags. */
(function () {
    "use strict";

    const groups = Array.from(document.querySelectorAll(".body-section-63__tags")).map(function (container) {
        return {
            container: container,
            rows: Array.from(container.children),
            tags: Array.from(container.querySelectorAll(".body-section-63__tag")),
            width: -1
        };
    });
    const pending = new Set();
    let frame = 0;

    function fit(group) {
        const available = group.rows[0].clientWidth;
        const gap = parseFloat(getComputedStyle(group.rows[0]).columnGap) || 0;
        if (!available) return;

        group.tags.forEach(function (tag) { tag.hidden = false; });
        const widths = group.tags.map(function (tag) { return tag.getBoundingClientRect().width; });
        const used = [0, 0];
        const rows = [[], []];
        const hidden = [];

        group.tags.forEach(function (tag, index) {
            const candidates = [0, 1].filter(function (row) {
                return used[row] + (rows[row].length ? gap : 0) + widths[index] <= available;
            }).sort(function (a, b) { return used[a] - used[b]; });

            if (!candidates.length) {
                tag.hidden = true;
                hidden.push(tag);
                return;
            }

            const row = candidates[0];
            used[row] += (rows[row].length ? gap : 0) + widths[index];
            rows[row].push(tag);
        });

        rows.forEach(function (tags, index) {
            tags.forEach(function (tag) { group.rows[index].appendChild(tag); });
        });
        hidden.forEach(function (tag) { group.rows[1].appendChild(tag); });
    }

    function schedule(group) {
        pending.add(group);
        if (frame) return;
        frame = requestAnimationFrame(function () {
            pending.forEach(fit);
            pending.clear();
            frame = 0;
        });
    }

    const byContainer = new Map(groups.map(function (group) { return [group.container, group]; }));
    const observer = new ResizeObserver(function (entries) {
        entries.forEach(function (entry) {
            const group = byContainer.get(entry.target);
            if (group.width === entry.contentRect.width) return;
            group.width = entry.contentRect.width;
            schedule(group);
        });
    });

    groups.forEach(function (group) {
        fit(group);
        observer.observe(group.container);
    });
    document.fonts.ready.then(function () { groups.forEach(schedule); });
    document.fonts.addEventListener("loadingdone", function () { groups.forEach(schedule); });
}());
