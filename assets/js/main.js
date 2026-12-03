/* Globalcorp Company — minimal interaction. No dependencies, no network. */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  /* Catalogue: the single place counts and prices live. Add a title or an
     instrument here and every figure on the site follows — headline words,
     chips, and the bundle arithmetic. Never re-type a count into a page.
     The markup keeps its last good value as a static fallback for no-JS. */
  var CATALOG = {
    instruments: 2,
    freeTools: 12,
    bundle: 59,
    books: [
      { id: "poker52", price: 24.99 },
      { id: "the-response-gap", price: 9.99 },
      { id: "the-tribe", price: 19 },
      { id: "hundred-a-month", price: 9.99 },
      { id: "dark-anthropology", price: 19.9 }
    ]
  };

  var WORDS = "zero one two three four five six seven eight nine ten eleven twelve".split(" ");
  var word = function (n) { return WORDS[n] || String(n); };
  var cap = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };
  var money = function (n) { return "$" + (n % 1 ? n.toFixed(2) : String(n)); };
  var usd = function (n) { return "$" + n.toFixed(2) + " USD"; };

  var total = Math.round(CATALOG.books.reduce(function (sum, b) { return sum + b.price; }, 0) * 100) / 100;
  var figures = {
    instruments: cap(word(CATALOG.instruments)),
    instrumentsLower: word(CATALOG.instruments),
    books: word(CATALOG.books.length),
    booksCap: cap(word(CATALOG.books.length)),
    titles: String(CATALOG.books.length),
    freeTools: cap(word(CATALOG.freeTools)),
    listTotal: money(total),
    bundle: money(CATALOG.bundle),
    bundleUsd: usd(CATALOG.bundle),
    saving: money(total - CATALOG.bundle)
  };
  CATALOG.books.forEach(function (b) { figures["price:" + b.id] = usd(b.price); });

  document.querySelectorAll("[data-figure]").forEach(function (el) {
    var value = figures[el.dataset.figure];
    if (value) el.textContent = value;
  });

  /* header border on scroll */
  var header = document.querySelector("[data-header]");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* mobile navigation */
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav]");
  if (toggle && nav) {
    var close = function () {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
      document.body.classList.remove("nav-open");
    };
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.classList.toggle("nav-open", open);
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) close();
    });
  }

  /* current year */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* reveal on enter */
  var items = document.querySelectorAll("[data-reveal]");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  /* reference number: GRC-YYYYMMDD-HHMM, generated locally */
  var refOut = document.querySelector("#ref");
  var ref = "";
  if (refOut) {
    var d = new Date();
    var p = function (n) { return String(n).padStart(2, "0"); };
    ref = "GRC-" + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + "-" + p(d.getHours()) + p(d.getMinutes());
    refOut.textContent = ref;
  }

  /* form: no backend, no storage — compose a mail on the visitor's own client */
  var form = document.querySelector("[data-contact-form]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var data = new FormData(form);
      var subject = "[" + ref + "] " + (data.get("topic") || "Contact");
      var body =
        "Reference: " + ref + "\n" +
        "Name: " + (data.get("name") || "") + "\n" +
        "Email: " + (data.get("email") || "") + "\n" +
        "Topic: " + (data.get("topic") || "") + "\n\n" +
        (data.get("message") || "");
      window.location.href =
        "mailto:" + form.dataset.mailto +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
    });
  }
})();
