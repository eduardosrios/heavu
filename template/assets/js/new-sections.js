(function ($) {
  "use strict";

  $(document).on("click", ".body-section-138 .new-service-toggle", function () {
    const expanded = this.getAttribute("aria-expanded") !== "true";
    const details = document.getElementById(this.getAttribute("aria-controls"));
    this.setAttribute("aria-expanded", String(expanded));
    details.hidden = !expanded;
    $(this).closest("article").toggleClass("is-expanded", expanded);
    $(this).find("i").toggleClass("fa-chevron-down", !expanded).toggleClass("fa-chevron-up", expanded);
  });
  $(document).on("submit", ".body-section-139__form", function (event) {
    event.preventDefault();
    const trackingNumber = this.elements["tracking-number"].value.trim();
    const result = this.parentElement.querySelector(".body-section-139__result");
    result.textContent = trackingNumber ? "Demo lookup for " + trackingNumber + ": shipment tracking is not connected in this template." : "Enter a tracking number.";
    result.hidden = false;
  });
  $(document).on("submit", ".body-section-143__form", function (event) {
    event.preventDefault();
    const location = this.elements.location.value;
    const size = this.elements["unit-size"].value;
    const period = this.elements["rental-period"].value;
    const result = this.querySelector(".body-section-143__result");
    result.textContent = "Demo selection: " + size + " storage in " + location + " for " + period + ". Contact Heavu to confirm availability.";
    result.hidden = false;
  });
  $(document).on("click", ".body-section-151 [data-estimate-step]", function () {
    const price = this.closest(".body-section-151__input").querySelector("input");
    price.value = String(Math.max(0, Number(price.value || 0) + Number(this.dataset.estimateStep)));
    price.dispatchEvent(new Event("input", { bubbles: true }));
  });
  $(document).on("submit", ".body-section-151__form", function (event) {
    event.preventDefault();
    const result = this.querySelector(".body-section-151__result");
    const budget = Number(this.elements.price.value).toLocaleString("en-US", { style: "currency", currency: "USD" });
    result.textContent = "Demo quote request: " + this.elements.from.value.trim() + " to " + this.elements.to.value.trim() + ", " + this.elements.date.value + ", budget " + budget + ". Contact Heavu to confirm pricing.";
    result.hidden = false;
  });
  $(".body-section-150__player").each(function () {
    const player = this;
    const poster = player.querySelector(".body-section-150__poster");
    const slider = player.querySelector("input[type=range]");
    const time = player.querySelector(".body-section-150__time");
    const playButtons = player.querySelectorAll("[data-preview-play]");
    const frames = ["factory-floor.webp", "hero-port.webp", "architectural-tower.webp", "architectural-night.webp"];
    let position = 80;
    let playing = false;
    let speed = 1;
    let lastTime = 0;
    let animation = 0;

    function update() {
      slider.value = String(Math.round(position));
      slider.style.setProperty("--buffer", Math.max(64, position / 190 * 100) + "%");
      const seconds = Math.floor(position);
      time.textContent = String(Math.floor(seconds / 60)).padStart(2, "0") + ":" + String(seconds % 60).padStart(2, "0") + " / 03.10";
      const frame = frames[Math.min(frames.length - 1, Math.floor(position / 50))];
      if (!poster.src.endsWith(frame)) poster.src = "assets/images/" + frame;
      player.classList.toggle("is-playing", playing);
      playButtons.forEach(function (button) {
        button.setAttribute("aria-pressed", String(playing));
        button.setAttribute("aria-label", (playing ? "Pause" : "Play") + " freight photo preview");
        button.querySelector("i").className = "fa-solid " + (button.classList.contains("body-section-150__central-play") ? (playing ? "fa-pause" : "fa-play") : (playing ? "fa-circle-pause" : "fa-circle-play"));
      });
    }

    function tick(timestamp) {
      if (!playing) return;
      if (lastTime) position = Math.min(190, position + (timestamp - lastTime) / 1000 * speed);
      lastTime = timestamp;
      if (position >= 190) playing = false;
      update();
      if (playing) animation = requestAnimationFrame(tick);
    }

    playButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        playing = !playing;
        if (playing && position >= 190) position = 0;
        lastTime = 0;
        cancelAnimationFrame(animation);
        update();
        if (playing) animation = requestAnimationFrame(tick);
      });
    });
    slider.addEventListener("input", function () { position = Number(slider.value); update(); });
    player.querySelectorAll("[data-preview-skip]").forEach(function (button) {
      button.addEventListener("click", function () { position = Math.min(190, Math.max(0, position + Number(button.dataset.previewSkip))); update(); });
    });
    player.querySelector("[data-preview-speed]").addEventListener("click", function () {
      speed = speed === 1 ? 1.5 : speed === 1.5 ? 2 : 1;
      this.setAttribute("aria-label", "Change preview speed; current speed " + speed + " times");
      this.title = "Preview speed: " + speed + "×";
    });
    player.querySelector("[data-preview-fullscreen]").addEventListener("click", async function () {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else if (player.requestFullscreen) await player.requestFullscreen();
      } catch (error) {
        this.title = "Fullscreen preview is unavailable in this browser.";
      }
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && playing) { playing = false; cancelAnimationFrame(animation); update(); }
    });
  });
  $(".body-section-161__form").on("submit", function (event) {
    event.preventDefault();
    if (!this.reportValidity()) return;
    var result = this.closest(".body-section-161").querySelector(".body-section-161__result");
    result.textContent = "Thanks, " + this.elements.name.value.trim() + ". This demo does not send subscriptions.";
    result.hidden = false;
  });
  $(".body-section-165").each(function () {
    const section = this;
    const gallery = section.querySelector(".body-section-165__gallery");
    const instance = SimpleBar.instances.get(gallery) || new SimpleBar(gallery);
    const scroller = instance.getScrollElement();
    const previous = section.querySelector('[data-logistics-direction="-1"]');
    const next = section.querySelector('[data-logistics-direction="1"]');
    function update() {
      previous.disabled = scroller.scrollLeft < 2;
      next.disabled = scroller.scrollLeft >= scroller.scrollWidth - scroller.clientWidth - 2;
    }
    scroller.addEventListener("scroll", update, { passive: true });
    section.querySelectorAll("[data-logistics-direction]").forEach(function (button) {
      button.addEventListener("click", function () {
        const rail = section.querySelector(".body-section-165__rail");
        const step = rail.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).gap);
        scroller.scrollBy({ left: step * Number(button.dataset.logisticsDirection), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      });
    });
    const observer = new ResizeObserver(update);
    observer.observe(gallery);
    update();
  });

  if (window.gsap && window.IntersectionObserver) {
    const counters = document.querySelectorAll(".body-section-141__metrics strong, .body-section-144__metrics strong, .body-section-164__metrics strong");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const active = new Map();
    function finishCounters() {
      if (!motion.matches) return;
      active.forEach(function (animation, element) {
        animation.progress(1).kill();
        element.textContent = element.dataset.counterFinal;
      });
      active.clear();
    }
    motion.addEventListener("change", finishCounters);
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const element = entry.target;
        observer.unobserve(element);
        if (motion.matches) return;
        const final = element.textContent.trim();
        const suffix = final.replace(/[\d,]/g, "");
        const target = Number(final.replace(/[^\d]/g, ""));
        const value = { count: 0 };
        element.dataset.counterFinal = final;
        element.setAttribute("aria-label", final);
        const animation = gsap.to(value, {
          count: target, duration: 1.1, ease: "power2.out",
          onUpdate: function () { element.textContent = Math.round(value.count).toLocaleString("en-US") + suffix; },
          onComplete: function () { element.textContent = final; active.delete(element); }
        });
        active.set(element, animation);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (element) { observer.observe(element); });
  }

  $(".body-section-168").each(function () {
    const section = this;
    const images = [...section.querySelectorAll(".body-section-168__gallery img")].map(function (image) {
      return { src: image.getAttribute("src"), alt: image.alt };
    });
    const dialog = document.createElement("div");
    dialog.className = "modal new-project-dialog";
    dialog.id = "new-moving-project-gallery";
    dialog.tabIndex = -1;
    dialog.setAttribute("aria-labelledby", "new-project-gallery-title");
    dialog.setAttribute("aria-hidden", "true");
    dialog.innerHTML = '<div class="modal-dialog modal-dialog-centered modal-xl"><div class="modal-content"><div class="new-project-dialog__header"><h2 id="new-project-gallery-title">Moving project gallery</h2><button type="button" class="new-project-dialog__close" data-bs-dismiss="modal" aria-label="Close project gallery"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></div><figure><img class="new-project-dialog__image" alt=""><figcaption class="new-project-dialog__caption"></figcaption></figure><div class="new-project-dialog__navigation"><button type="button" data-project-direction="-1" aria-label="Previous project image"><i class="fa-solid fa-arrow-left" aria-hidden="true"></i></button><span class="new-project-dialog__position" aria-live="polite" aria-atomic="true"></span><button type="button" data-project-direction="1" aria-label="Next project image"><i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button></div></div></div>';
    document.body.append(dialog);
    const modal = new bootstrap.Modal(dialog);
    const image = dialog.querySelector(".new-project-dialog__image");
    const caption = dialog.querySelector("figcaption");
    const position = dialog.querySelector(".new-project-dialog__position");
    const content = dialog.querySelector(".modal-content");
    new SimpleBar(content, { autoHide: true });
    let current = 0;
    let opener = null;
    function update() {
      image.src = images[current].src;
      image.alt = images[current].alt;
      caption.textContent = images[current].alt;
      position.textContent = (current + 1) + " of " + images.length;
    }
    function move(direction) { current = (current + direction + images.length) % images.length; update(); }
    section.querySelectorAll('.body-section-168__all, .body-section-168__gallery > a').forEach(function (link) {
      link.setAttribute("aria-haspopup", "dialog");
      link.setAttribute("aria-controls", dialog.id);
      link.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();
        opener = link;
        const thumbnail = link.querySelector("img");
        current = thumbnail ? images.findIndex(function (item) { return item.src === thumbnail.getAttribute("src"); }) : 0;
        update();
        modal.show();
      });
    });
    dialog.querySelectorAll("[data-project-direction]").forEach(function (button) {
      button.addEventListener("click", function () { move(Number(button.dataset.projectDirection)); });
    });
    dialog.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault(); move(event.key === "ArrowLeft" ? -1 : 1);
      }
    });
    dialog.addEventListener("shown.bs.modal", function () {
      const backdrops = document.querySelectorAll(".modal-backdrop");
      if (backdrops.length) backdrops[backdrops.length - 1].classList.add("new-project-backdrop");
      dialog.querySelector(".new-project-dialog__close").focus();
      if (window.gsap && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.fromTo(content, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.24, clearProps: "opacity,transform" });
      }
    });
    dialog.addEventListener("hidden.bs.modal", function () { if (opener) opener.focus({ preventScroll: true }); });
  });
})(jQuery);
