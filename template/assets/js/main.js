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
})(jQuery);
