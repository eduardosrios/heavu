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

    $button.addClass("is-active").attr("aria-selected", "true").siblings().removeClass("is-active").attr("aria-selected", "false");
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
  const bodyReferenceExtensions = [
    "jpg", "webp", "jpg", "png", "webp", "jpg", "jpg", "webp", "jpg", "png", "webp", "jpg",
    "jpg", "png", "jpg", "png", "png", "webp", "png", "webp", "png", "jpg", "webp", "png",
    "png", "webp", "jpg", "jpg", "webp", "png", "png", "webp", "jpg", "png", "webp", "jpg",
    "png", "webp", "jpg", "png", "webp", "jpg", "png", "webp", "jpg", "png", "webp", "jpg",
    "png", "webp", "png", "png", "png", "png", "jpg", "webp", "jpg", "png", "webp", "png",
    "jpg", "webp", "jpg", "png", "webp", "jpg", "jpg", "webp", "jpg", "png", "webp", "jpg"
  ];
  const laterReferenceCuts = {
    122: 51,
    123: 52,
    124: 53,
    125: 54,
    126: 55,
    127: 56,
    128: 57,
    129: 58,
    130: 59,
    131: 60,
    132: 61,
    133: 62,
    134: 64,
    135: 65
  };
  let referenceMultiCopy = false;
  let referenceSelections = [];

  function referenceUrl(path) {
    return referenceBaseUrl + path.split("\\").map(encodeURIComponent).join("/");
  }

  function getBodyReference(number) {
    if (number <= 72) {
      const extension = bodyReferenceExtensions[number - 1];
      return {
        cropped: referenceUrl("referencias\\references-used\\body-content\\section " + number + "\\cutted-section\\section." + extension),
        original: referenceUrl("referencias\\references-used\\body-content\\section " + number + "\\original\\source." + extension)
      };
    }

    const cutNumber = laterReferenceCuts[number] || number - 72;
    const cropped = referenceUrl("referencias\\references-used\\body-content\\section " + number + "\\cutted-section\\cutted-" + String(cutNumber).padStart(2, "0") + ".jpg");
    return { cropped: cropped, original: null };
  }

  function copyReferenceValue(value) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).catch(function () {});
      return;
    }

    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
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
    $("main > section.body-section").each(function (index) {
      const number = index + 1;
      $(this).append(createReferenceControls(number, getBodyReference(number)));
    });

    const heroReference = {
      cropped: referenceUrl("referencias\\references-used\\hero\\cutted-section\\cutted-01.jpg"),
      original: null
    };
    const footerReference = {
      cropped: referenceUrl("referencias\\references-used\\footer\\cutted-section\\cutted-01.jpg"),
      original: null
    };

    $("#hero-reference").append(createReferenceControls(136, heroReference));
    $("#hero-option-2").append(createReferenceControls(137, heroReference));
    $(".footer-section").append(createReferenceControls(138, footerReference));
    $(".footer-section-2").append(createReferenceControls(139, footerReference));
  }

  $(document).on("click", ".reference-controls__number", function () {
    const $button = $(this);
    const number = String($button.data("reference-number"));

    if (referenceMultiCopy && !referenceSelections.includes(number)) {
      referenceSelections.push(number);
    }

    copyReferenceValue(referenceMultiCopy ? referenceSelections.join(",") : number);
    showReferenceCheck($button);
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

  addReferenceControls();
  $(".footer-section-2__brand i").replaceWith('<img src="assets/images/heavu-factory-symbol.png" alt="">');
  addFixedTopbar();
  initStageFiveMotion();
  initStageFiveCounters();
})(jQuery);
