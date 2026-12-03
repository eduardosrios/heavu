(function ($) {
  "use strict";

  $(document).on("click", "a[href^='#']", function (event) {
    const targetId = $(this).attr("href");

    if (!targetId || targetId === "#") {
      return;
    }

    const $target = $(targetId);

    if (!$target.length) {
      return;
    }

    event.preventDefault();
    $("html, body").stop(true).animate({ scrollTop: $target.offset().top }, 500);
  });

  $(document).on("click", ".body-section-7__arrow", function () {
    const $cards = $(this).siblings(".body-section-7__cards");

    if ($(this).hasClass("body-section-7__arrow--next")) {
      $cards.append($cards.children().first());
    } else {
      $cards.prepend($cards.children().last());
    }
  });

  $(document).on("submit", ".body-section-10__form", function (event) {
    event.preventDefault();

    if (!this.checkValidity()) {
      this.reportValidity();
      return;
    }

    $(this).find(".body-section-10__status").text("Thank you. Your project brief is ready for the Heavu team.");
    this.reset();
  });

  $(document).on("change", ".body-section-13__drop input", function () {
    const fileName = this.files && this.files[0] ? this.files[0].name : "No file selected";
    $(this).siblings("small").text(fileName);
  });

  $(document).on("dragenter dragover", ".body-section-13__drop", function (event) {
    event.preventDefault();
    $(this).addClass("is-dragging");
  });

  $(document).on("dragleave drop", ".body-section-13__drop", function (event) {
    event.preventDefault();
    $(this).removeClass("is-dragging");

    if (event.type === "drop" && event.originalEvent.dataTransfer.files.length) {
      const input = $(this).find("input").get(0);
      input.files = event.originalEvent.dataTransfer.files;
      $(input).trigger("change");
    }
  });

  $(document).on("submit", ".body-section-13__quote", function (event) {
    event.preventDefault();

    if (!this.checkValidity()) {
      this.reportValidity();
      return;
    }

    $(this).find(".body-section-13__status").text("Model received. Your quote configuration is ready for review.");
  });

  $(document).on("submit", ".footer-section-2__form", function (event) {
    event.preventDefault();
    if (!this.checkValidity()) {
      this.reportValidity();
      return;
    }

    const $form = $(this);
    $form.find(".footer-section-2__status").remove();
    $("<p class=\"footer-section-2__status\" role=\"status\">Subscribed. Industrial updates will arrive at your work email.</p>").insertAfter($form.find("div").first());
    this.reset();
  });

  $(document).on("click", ".body-section-18__tabs button", function () {
    const $button = $(this);
    const $feature = $button.closest(".body-section-18__feature");

    $feature.find(".body-section-18__tabs button").removeClass("is-active").attr("aria-selected", "false");
    $button.addClass("is-active").attr("aria-selected", "true");
    $feature.find(".body-section-18__panel h3").text($button.data("title"));
    $feature.find(".body-section-18__panel p").text($button.data("copy"));
  });

  $(document).on("click", ".body-section-20__activate", function () {
    const $button = $(this);
    const isActive = $button.attr("aria-pressed") === "true";

    $button.attr("aria-pressed", String(!isActive)).toggleClass("is-active", !isActive);
    $button.find("span").text(isActive ? "Activate unit" : "Unit active");
    $button.find("i").toggleClass("fa-toggle-off", isActive).toggleClass("fa-toggle-on", !isActive);
    $button.siblings(".body-section-20__status").text(isActive ? "Commissioning sequence is standing by." : "Unit activated. Heavu monitoring is online.");
  });

  function selectShowcaseProduct($button) {
    const $section = $button.closest(".body-section-27");
    const title = String($button.data("title"));

    $button.addClass("is-active").siblings().removeClass("is-active");
    $section.find(".body-section-27__copy p").text($button.data("label"));
    $section.find(".body-section-27__copy small").text($button.data("range"));
    $section.find(".body-section-27__copy h3").html(title.split(" ").join("<br>"));
    $section.find(".body-section-27__visual").attr("class", "body-section-27__visual fa-solid " + $button.data("icon"));
  }

  $(document).on("click", ".body-section-27__thumbs button", function () {
    selectShowcaseProduct($(this));
  });

  $(document).on("click", ".body-section-27__arrow", function () {
    const $section = $(this).closest(".body-section-27");
    const $active = $section.find(".body-section-27__thumbs .is-active");
    const $target = $(this).hasClass("body-section-27__arrow--next") ? ($active.next().length ? $active.next() : $active.siblings().first()) : ($active.prev().length ? $active.prev() : $active.siblings().last());

    selectShowcaseProduct($target);
  });

  $(document).on("click", ".body-section-29__prev, .body-section-29__next", function () {
    const $products = $(this).closest(".body-section-29").find(".body-section-29__products");

    if ($(this).hasClass("body-section-29__next")) {
      $products.append($products.children().first());
    } else {
      $products.prepend($products.children().last());
    }
  });

  $(document).on("click", ".body-section-29__products article > button", function () {
    const isAdded = $(this).toggleClass("is-added").hasClass("is-added");
    $(this).attr("aria-pressed", String(isAdded)).find("i").toggleClass("fa-cart-shopping", !isAdded).toggleClass("fa-check", isAdded);
  });

  $(document).on("click", ".body-section-36__video button", function () {
    const $button = $(this);
    const isPlaying = $button.attr("aria-pressed") === "true";

    $button.attr({
      "aria-label": isPlaying ? "Play future mining overview" : "Pause future mining overview",
      "aria-pressed": String(!isPlaying)
    });
    $button.closest(".body-section-36__video").toggleClass("is-playing", !isPlaying).find("> p").text(isPlaying ? "Future-ready mining systems" : "Overview playing");
    $button.find("i").toggleClass("fa-play", isPlaying).toggleClass("fa-pause", !isPlaying);
  });

  $(document).on("click", ".body-section-47__market-list button", function () {
    $(this).attr("aria-selected", "true").siblings().attr("aria-selected", "false");
  });

  $(document).on("click", ".body-section-48__arrow", function () {
    const $cards = $(this).siblings(".body-section-48__cards");

    if ($(this).hasClass("body-section-48__arrow--next")) {
      $cards.append($cards.children().first());
    } else {
      $cards.prepend($cards.children().last());
    }
  });

  $(document).on("click", ".body-section-49__accordion button", function () {
    const $entry = $(this).closest("article");
    const isOpen = $entry.hasClass("is-open");
    const $accordion = $entry.closest(".body-section-49__accordion");

    $accordion.children().removeClass("is-open").find("button").attr("aria-expanded", "false").find("i").attr("class", "fa-solid fa-arrow-down");
    if (!isOpen) {
      $entry.addClass("is-open").find("button").attr("aria-expanded", "true").find("i").attr("class", "fa-solid fa-arrow-up");
    }
  });

  const referenceBaseUrl = "http://localhost/templates/industrial/";
  let referenceMultiCopy = false;
  let referenceSelections = [];

  function referenceUrl(path) {
    return referenceBaseUrl + path.replace(/\\/g, "/").split("/").map(encodeURIComponent).join("/");
  }

  function getReference(id) {
    const reference = window.heavuReferenceMap[id];
    if (!reference) {
      throw new Error("Missing reference mapping for section " + id + ".");
    }
    return {
      cropped: referenceUrl(reference.cropped),
      original: reference.original ? referenceUrl(reference.original) : null
    };
  }

  function copyReferenceValue(value) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(value);
    }

    return new Promise(function (resolve, reject) {
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand("copy");
      textarea.remove();
      if (copied) {
        resolve();
      } else {
        reject(new Error("Section number could not be copied."));
      }
    });
  }

  function showReferenceCheck($button) {
    const value = $button.data("reference-number");
    $button.find(".reference-controls__number-value").text("✓");
    $button.addClass("is-copied");
    window.setTimeout(function () {
      $button.find(".reference-controls__number-value").text(value);
      $button.removeClass("is-copied");
    }, 1200);
  }

  function syncReferenceMultiCopy(isActive) {
    referenceMultiCopy = isActive;
    if (!isActive) {
      referenceSelections = [];
    }
    $(".reference-controls__multi").toggleClass("is-active", isActive).attr("aria-pressed", String(isActive));
  }

  function createReferenceControls(number, reference) {
    const originalControl = reference.original
      ? '<a class="reference-controls__link" href="' + reference.original + '" target="_blank" rel="noopener" aria-label="Open original reference">O</a>'
      : "";

    return $(
      '<div class="reference-controls" aria-label="Section reference controls">' +
        '<a class="reference-controls__link" href="' + reference.cropped + '" target="_blank" rel="noopener" aria-label="Open cropped reference">C</a>' +
        originalControl +
        '<button class="reference-controls__number" type="button" data-reference-number="' + number + '" aria-label="Copy section ' + number + '"><span class="reference-controls__number-value">' + number + '</span></button>' +
        '<button class="reference-controls__multi" type="button" aria-pressed="false" aria-label="Toggle multiple section-number copying">C+</button>' +
      '</div>'
    );
  }

  function addReferenceControls() {
    $("main > section[data-reference-id], body > footer[data-reference-id]").each(function () {
      if ($(this).children(".reference-controls").length) return;
      const id = $(this).attr("data-reference-id");
      $(this).append(createReferenceControls(id, getReference(id)));
    });
  }

  $(document).on("click", ".reference-controls__number", function () {
    const $button = $(this);
    const number = String($button.data("reference-number"));

    if (referenceMultiCopy && !referenceSelections.includes(number)) {
      referenceSelections.push(number);
    }

    copyReferenceValue(referenceMultiCopy ? referenceSelections.join(",") : number)
      .then(function () { showReferenceCheck($button); })
      .catch(function () { $button.attr("aria-label", "Copy failed. Try section " + number + " again."); });
  });

  $(document).on("click", ".reference-controls__multi", function () {
    syncReferenceMultiCopy(!referenceMultiCopy);
  });

  $(document).on("click", ".hero-reference__submenu-toggle", function () {
    const $button = $(this);
    const $item = $button.closest(".hero-reference__menu-item");
    const isOpen = $item.hasClass("is-open");

    $item.siblings(".hero-reference__menu-item").removeClass("is-open").find(".hero-reference__submenu-toggle").attr("aria-expanded", "false").find("i").attr("class", "fa-solid fa-chevron-down");
    $item.toggleClass("is-open", !isOpen);
    $button.attr("aria-expanded", String(!isOpen)).find("i").attr("class", "fa-solid " + (isOpen ? "fa-chevron-down" : "fa-chevron-up"));
  });

  $(document).on("mouseleave", ".hero-reference__menu-item", function () {
    if (window.matchMedia("(min-width: 801px)").matches) {
      $(this).removeClass("is-open").find(".hero-reference__submenu-toggle").attr("aria-expanded", "false").find("i").attr("class", "fa-solid fa-chevron-down");
    }
  });

  function addFixedTopbar() {
    const $header = $(".hero-reference__header").first();
    if (!$header.length) {
      return;
    }

    const $topbar = $header.clone(false, false).removeClass("hero-reference__header").addClass("fixed-sitebar").attr("aria-label", "Fixed primary navigation");
    $topbar.find(".hero-reference__submenu").attr("role", "menu");
    $("body").append($topbar);

    let lastScrollY = window.scrollY;
    let ticking = false;
    $(window).on("scroll", function () {
      if (ticking) {
        return;
      }
      ticking = true;
      window.requestAnimationFrame(function () {
        const currentScrollY = window.scrollY;
        const visible = currentScrollY > 160 && currentScrollY < lastScrollY;
        $topbar.toggleClass("is-visible", visible);
        lastScrollY = currentScrollY;
        ticking = false;
      });
    });
  }

  function initStageFiveMotion() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const targets = Array.from(document.querySelectorAll("main > section, .footer-section, .footer-section-2"));
    if (!("IntersectionObserver" in window)) {
      targets.forEach(function (target) {
        target.classList.add("stage-five-reveal", "is-revealed");
      });
      return;
    }

    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -10%", threshold: 0.03 });

    targets.forEach(function (target) {
      target.classList.add("stage-five-reveal");
      revealObserver.observe(target);
    });
  }

  function animateCounter(element) {
    const match = element.textContent.trim().match(/^(\d+)([+%])$/);
    if (!match || element.dataset.counterReady === "true") {
      return;
    }

    const total = Number(match[1]);
    const suffix = match[2];
    const duration = 750;
    const start = performance.now();
    element.dataset.counterReady = "true";

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = Math.round(total * eased) + suffix;
      if (progress < 1) {
        window.requestAnimationFrame(tick);
      }
    }

    window.requestAnimationFrame(tick);
  }

  function initStageFiveCounters() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const counters = Array.from(document.querySelectorAll(".hero-section-2__metric strong, .body-section-1__stats strong")).filter(function (element) {
      return /^\d+[+%]$/.test(element.textContent.trim());
    });
    if (!("IntersectionObserver" in window)) {
      counters.forEach(animateCounter);
      return;
    }

    const counterObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(function (counter) {
      counterObserver.observe(counter);
    });
  }

  $(document).on("keydown", function (event) {
    if (event.key !== "Escape") {
      return;
    }

    $(".hero-reference__menu-item").removeClass("is-open").find(".hero-reference__submenu-toggle").attr("aria-expanded", "false").find("i").attr("class", "fa-solid fa-chevron-down");
  });

  function initPartnerCarousel() {
    const section = document.querySelector(".body-section-76");
    const viewport = section && section.querySelector(".body-section-76__carousel");
    if (!viewport) {
      return;
    }

    const slides = Array.from(viewport.querySelectorAll(".body-section-76__slide"));
    const buttons = Array.from(section.querySelectorAll(".body-section-76__carousel-nav button"));
    let current = 0;
    let busy = false;

    buttons.forEach(function (button) {
      button.addEventListener("click", async function () {
        if (busy || slides.length < 2) {
          return;
        }

        busy = true;
        viewport.setAttribute("aria-busy", "true");
        buttons.forEach(function (control) { control.disabled = true; });
        const direction = button.classList.contains("body-section-76__carousel-next") ? 1 : -1;
        const next = (current + direction + slides.length) % slides.length;
        const outgoing = slides[current];
        const incoming = slides[next];
        outgoing.inert = true;
        outgoing.setAttribute("aria-hidden", "true");
        incoming.inert = false;
        incoming.removeAttribute("aria-hidden");
        incoming.classList.add("is-active");

        const options = {
          duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 550,
          easing: "cubic-bezier(.22,.61,.36,1)"
        };
        const animations = [
          outgoing.animate([
            { transform: "translateX(0)" },
            { transform: "translateX(" + (-direction * 100) + "%)" }
          ], options),
          incoming.animate([
            { transform: "translateX(" + (direction * 100) + "%)" },
            { transform: "translateX(0)" }
          ], options)
        ];

        try {
          await Promise.all(animations.map(function (animation) { return animation.finished; }));
        } finally {
          outgoing.classList.remove("is-active");
          animations.forEach(function (animation) { animation.cancel(); });
          current = next;
          viewport.setAttribute("aria-busy", "false");
          buttons.forEach(function (control) { control.disabled = false; });
          busy = false;
        }
      });
    });
  }

  function initPanelPathText() {
    document.querySelectorAll(".body-section-126b").forEach(function (section) {
      const content = section.querySelector(".section-content");
      const panel = content.querySelector("article");
      const svg = content.querySelector(".body-section-126b__path-text");
      if (!svg) { return; }
      const path = svg.querySelector("path");
      const text = svg.querySelector("textPath");

      function positionPath() {
        const card = panel.getBoundingClientRect();
        const origin = content.getBoundingClientRect();
        const fontSize = parseFloat(getComputedStyle(svg).fontSize);
        const padding = fontSize;
        const inset = fontSize * .3;
        const width = card.width + padding * 2;
        const height = card.height + padding * 2;
        svg.style.left = (card.left - origin.left - padding) + "px";
        svg.style.top = (card.top - origin.top - padding) + "px";
        svg.setAttribute("width", width);
        svg.setAttribute("height", height);
        svg.setAttribute("viewBox", "0 0 " + width + " " + height);
        path.setAttribute("d", "M " + (padding + 16) + " " + (padding + inset) +
          " H " + (padding + card.width - inset) +
          " V " + (padding + card.height - inset) +
          " H " + (padding + 16));
        text.setAttribute("textLength", path.getTotalLength());
        svg.classList.add("is-positioned");
      }

      const observer = new ResizeObserver(positionPath);
      observer.observe(content);
      observer.observe(panel);
      document.fonts.ready.then(positionPath);
      positionPath();
    });
  }

  function initCapabilityHoverIcons() {
    const cards = Array.from(document.querySelectorAll(".body-section-114b article"));
    if (!cards.length) {
      return;
    }

    function positionIcons() {
      const positions = cards.map(function (card) {
        const image = card.querySelector("img");
        const imageFirst = card.firstElementChild === image;
        const upper = imageFirst ? image : card.querySelector("p");
        const lower = imageFirst ? card.querySelector("h3") : image;
        return (upper.getBoundingClientRect().bottom + lower.getBoundingClientRect().top) / 2 - card.getBoundingClientRect().top;
      });
      cards.forEach(function (card, index) {
        card.style.setProperty("--capability-icon-y", positions[index] + "px");
      });
    }

    const observer = new ResizeObserver(positionIcons);
    cards.forEach(function (card) { observer.observe(card); });
    document.fonts.ready.then(positionIcons);
    positionIcons();
  }

  function initCareerSlideshows() {
    document.querySelectorAll(".body-section-82__mosaic").forEach(function (mosaic) {

    const buttons = Array.from(mosaic.querySelectorAll(".body-section-82__slide-control"));
    const states = Array.from(mosaic.querySelectorAll(".body-section-82__slider")).map(function (slider) {
      const track = slider.querySelector(".body-section-82__slide-track");
      const original = track.firstElementChild;
      const clone = original.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      clone.querySelectorAll("img").forEach(function (image) { image.alt = ""; });
      track.prepend(clone);
      track.querySelectorAll('[aria-hidden="true"] a').forEach(function (link) { link.tabIndex = -1; });
      slider.dataset.currentIndex = "1";
      return { slider: slider, track: track, count: original.children.length, index: 1,
        direction: slider.classList.contains("body-section-82__slider--down") ? -1 : 1,
        animation: null, period: 0, rate: 0, ramp: 0 };
    });
    let visible = false;
    let manual = false;
    let generation = 0;

    function paused(state) {
      return !visible || document.hidden ||
        state.slider.matches(":hover") || Boolean(state.slider.querySelector(":focus-visible"));
    }

    function offset(state) {
      return new DOMMatrixReadOnly(getComputedStyle(state.track).transform).m42;
    }

    function translate(state, value) {
      state.track.style.transform = "translateY(" + value + "px)";
    }

    function position(state, index) {
      const image = state.track.querySelectorAll("img")[index];
      const imageBounds = (mosaic.closest(".body-section-82b") ? image.closest(".body-section-82__image-card") : image).getBoundingClientRect();
      const trackBounds = state.track.getBoundingClientRect();
      return state.slider.getBoundingClientRect().height / 2 - (imageBounds.top - trackBounds.top) - imageBounds.height / 2;
    }

    function phase(state, value) {
      const distance = state.direction === -1 ? value + state.period : -value - state.period;
      return ((distance % state.period) + state.period) % state.period / state.period;
    }

    function startContinuous(state, value) {
      state.period = state.track.children[1].getBoundingClientRect().height;
      const duration = state.period / 32 * 1000;
      state.animation = state.track.animate([
        { transform: "translateY(" + -state.period + "px)" },
        { transform: "translateY(" + (-state.period - state.direction * state.period) + "px)" }
      ], { duration: duration, iterations: Infinity, easing: "linear" });
      state.animation.currentTime = phase(state, value) * duration;
      state.animation.playbackRate = state.rate;
      if (state.rate === 0) {
        state.animation.pause();
      }
    }

    function setRate(state, value) {
      state.rate = value;
      if (!state.animation) {
        return;
      }
      state.animation.playbackRate = value;
      if (value === 0) {
        state.animation.pause();
      } else if (state.animation.playState === "paused") {
        state.animation.play();
      }
    }

    function cancelMotion() {
      generation += 1;
      states.forEach(function (state) {
        cancelAnimationFrame(state.ramp);
        state.ramp = 0;
        const value = offset(state);
        if (state.animation) {
          state.animation.cancel();
          state.animation = null;
        }
        translate(state, value);
      });
    }

    function updatePlayback() {
      mosaic.dataset.paused = states.every(paused);
      states.forEach(function (state) {
        state.slider.dataset.paused = paused(state);
        cancelAnimationFrame(state.ramp);
        state.ramp = 0;
        if (manual) {
          return;
        }
        const target = paused(state) ? 0 : 1;
        if (!visible || document.hidden) {
          setRate(state, 0);
          return;
        }
        if (state.rate === target) {
          return;
        }
        const from = state.rate;
        const start = performance.now();
        function easeSpeed(now) {
          const progress = Math.max(0, Math.min((now - start) / 220, 1));
          setRate(state, progress === 1 ? target : from + (target - from) * (1 - Math.pow(1 - progress, 2)));
          state.ramp = progress < 1 ? requestAnimationFrame(easeSpeed) : 0;
        }
        state.ramp = requestAnimationFrame(easeSpeed);
      });
    }

    function move(step) {
      if (manual) {
        return;
      }
      cancelMotion();
      states.forEach(function (state) { state.rate = 0; });
      manual = true;
      const token = generation;
      buttons.forEach(function (button) { button.disabled = true; });
      mosaic.setAttribute("aria-busy", "true");
      states.forEach(function (state) {
        const from = offset(state);
        const direction = -state.direction * step;
        const candidates = Array.from(state.track.querySelectorAll("img")).map(function (image, index) {
          return { index: index, value: position(state, index) };
        }).filter(function (candidate) {
          return (candidate.value - from) * direction > 0.5;
        }).sort(function (a, b) {
          return Math.abs(a.value - from) - Math.abs(b.value - from);
        });
        const next = candidates[0];
        state.index = next.index % state.count;
        const to = position(state, state.count + state.index);
        const start = from + to - next.value;
        translate(state, start);
        state.animation = state.track.animate([
          { transform: "translateY(" + start + "px)" },
          { transform: "translateY(" + to + "px)" }
        ], { duration: 650,
          easing: "cubic-bezier(.22,.61,.36,1)", fill: "forwards" });
      });
      Promise.all(states.map(function (state) { return state.animation.finished; })).then(function () {
        if (token !== generation) {
          return;
        }
        states.forEach(function (state) {
          const value = position(state, state.count + state.index);
          state.animation.cancel();
          translate(state, value);
          state.slider.dataset.currentIndex = state.index;
          startContinuous(state, value);
        });
        manual = false;
        mosaic.setAttribute("aria-busy", "false");
        buttons.forEach(function (button) { button.disabled = false; });
        updatePlayback();
      }).catch(function () { /* A resize superseded manual navigation. */ });
    }

    function layout() {
      const phases = states.map(function (state) {
        return state.period ? phase(state, offset(state)) : 0;
      });
      cancelMotion();
      manual = false;
      states.forEach(function (state, index) {
        const period = state.track.children[1].getBoundingClientRect().height;
        startContinuous(state, -period - state.direction * period * phases[index]);
      });
      mosaic.setAttribute("aria-busy", "false");
      buttons.forEach(function (button) { button.disabled = false; });
      updatePlayback();
    }

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        move(button.classList.contains("body-section-82__slide-control--prev") ? -1 : 1);
      });
    });
    states.forEach(function (state) {
      state.slider.addEventListener("pointerenter", updatePlayback);
      state.slider.addEventListener("pointerleave", updatePlayback);
    });
    mosaic.addEventListener("focusin", updatePlayback);
    mosaic.addEventListener("focusout", function () { queueMicrotask(updatePlayback); });
    document.addEventListener("visibilitychange", updatePlayback);
    new ResizeObserver(layout).observe(mosaic);
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      updatePlayback();
    }).observe(mosaic);
    layout();
    });
  }

  document.querySelectorAll(".body-section-152__track").forEach(function (track) {
    const duplicate = track.firstElementChild.cloneNode(true);
    duplicate.setAttribute("aria-hidden", "true");
    duplicate.querySelectorAll("[id]").forEach(function (element) { element.removeAttribute("id"); });
    duplicate.querySelectorAll("a").forEach(function (link) { link.tabIndex = -1; });
    track.appendChild(duplicate);
  });

  const hero = document.querySelector(".hero-reference");
  if (hero) {
    const slides = Array.from(hero.querySelectorAll(".hero-reference__slide"));
    Promise.all(slides.map(function (slide) {
      const image = new Image();
      image.src = slide.style.backgroundImage.slice(5, -2);
      return image.decode().then(function () { return slide; }, function () { return null; });
    })).then(function (loaded) {
      const ready = loaded.filter(Boolean);
      if (!ready.length) { return; }
      slides.forEach(function (slide) { slide.classList.remove("is-active"); });
      let current = 0;
      let timer;
      ready[current].classList.add("is-active");
      if (ready.length < 2) { return; }
      function startSlideshow() {
        clearInterval(timer);
        if (document.hidden) { return; }
        timer = setInterval(function () {
          slides.forEach(function (slide) { slide.classList.remove("is-previous"); });
          const outgoing = ready[current];
          outgoing.classList.replace("is-active", "is-previous");
          current = (current + 1) % ready.length;
          ready[current].classList.add("is-active");
          // Reset the outgoing layer before it becomes incoming again in a two-slide loop.
          setTimeout(function () { outgoing.classList.remove("is-previous"); }, 1400);
        }, 3000);
      }
      document.addEventListener("visibilitychange", startSlideshow);
      startSlideshow();
    });
    const content = hero.querySelector(".section-content");
    const headerContent = hero.querySelector(".hero-reference__header > .container-fluid > .row");
    const footer = hero.querySelector(".hero-reference__footer");
    const positionHeroTitle = function () {
      const center = (headerContent.getBoundingClientRect().bottom + footer.getBoundingClientRect().top) / 2;
      content.style.setProperty("--hero-title-center", (center - content.getBoundingClientRect().top) + "px");
    };
    const heroLayoutObserver = new ResizeObserver(positionHeroTitle);
    [content, headerContent, footer].forEach(function (element) { heroLayoutObserver.observe(element); });
    positionHeroTitle();
  }

  initPanelPathText();
  initCapabilityHoverIcons();
  initCareerSlideshows();
  initPartnerCarousel();
  addReferenceControls();
  $(".footer-section-2__brand i").replaceWith('<img src="assets/images/heavu-factory-symbol.png" alt="">');
  addFixedTopbar();
  initStageFiveMotion();
  initStageFiveCounters();
})(jQuery);
