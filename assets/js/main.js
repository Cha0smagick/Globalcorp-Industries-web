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
  var NUMBERS = {
    en: WORDS,
    es: "cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce".split(" "),
    pt: "zero um dois três quatro cinco seis sete oito nove dez onze doze".split(" ")
  };
  var LANG = (document.documentElement.lang || "en").slice(0, 2);
  var word = function (n) { return (NUMBERS[LANG] || NUMBERS.en)[n] || String(n); };

  /* Interface strings the script writes itself. Pages at /es/ and /pt/ carry
     lang="es" and "pt", so the counter words and the consent banner follow. */
  var STRINGS = {
    en: {
      menuOpen: "Open menu",
      menuClose: "Close menu",
      consentNote: "Google Analytics counts visits: pages read, country, device. Nothing is sold and no advertising profile is built.",
      consentLink: "What Google stores",
      decline: "Decline",
      accept: "Accept",
      cookieSettings: "Cookie settings",
      leadSending: "Sending\u2026",
      leadOk: "You are on the list.",
      leadError: "That did not go through. Write to globalcorpindustrieslimited@gmail.com."
    },
    es: {
      menuOpen: "Abrir menú",
      menuClose: "Cerrar menú",
      consentNote: "Google Analytics cuenta las visitas: páginas leídas, país, dispositivo. No se vende nada y no se construye un perfil publicitario.",
      consentLink: "Qué guarda Google",
      decline: "Rechazar",
      accept: "Aceptar",
      cookieSettings: "Configuración de cookies",
      leadSending: "Enviando…",
      leadOk: "Estás en la lista.",
      leadError: "No se envió. Escribe a globalcorpindustrieslimited@gmail.com."
    },
    pt: {
      menuOpen: "Abrir menu",
      menuClose: "Fechar menu",
      consentNote: "O Google Analytics conta as visitas: páginas lidas, país, dispositivo. Nada é vendido e nenhum perfil publicitário é criado.",
      consentLink: "O que o Google guarda",
      decline: "Recusar",
      accept: "Aceitar",
      cookieSettings: "Configuração de cookies",
      leadSending: "Enviando…",
      leadOk: "Você está na lista.",
      leadError: "Não foi enviado. Escreva para globalcorpindustrieslimited@gmail.com."
    }
  };
  var t = STRINGS[LANG] || STRINGS.en;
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
    freeToolsNum: String(CATALOG.freeTools),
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
      toggle.setAttribute("aria-label", t.menuOpen);
      document.body.classList.remove("nav-open");
    };
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? t.menuClose : t.menuOpen);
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

  /* Analytics: GA4, loaded only after the visitor accepts. An empty ID disables
     the tag and the banner alike — paste the real G-XXXXXXXXXX to switch it on. */
  var GA_ID = "G-N83XVXKK7G";
  var CONSENT_KEY = "gc-consent";
  var choice;
  try { choice = localStorage.getItem(CONSENT_KEY); } catch (e) { choice = null; }

  var startAnalytics = function () {
    if (document.getElementById("ga4")) return;
    var tag = document.createElement("script");
    tag.id = "ga4";
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(tag);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
  };

  if (GA_ID && choice === "yes") {
    startAnalytics();
  } else if (GA_ID && !choice) {
    var bar = document.createElement("div");
    bar.className = "consent";
    bar.setAttribute("role", "dialog");
    bar.setAttribute("aria-label", t.consentLink);
    bar.innerHTML =
      '<div class="wrap"><p>' + t.consentNote + " " +
      '<a href="https://policies.google.com/privacy" rel="noopener">' + t.consentLink + "</a>.</p>" +
      '<div class="consent-actions">' +
      '<button type="button" class="btn" data-consent="no">' + t.decline + "</button>" +
      '<button type="button" class="btn btn--acid" data-consent="yes">' + t.accept + "</button>" +
      "</div></div>";
    document.body.appendChild(bar);
    bar.addEventListener("click", function (e) {
      var picked = e.target.closest("[data-consent]");
      if (!picked) return;
      try { localStorage.setItem(CONSENT_KEY, picked.dataset.consent); } catch (err) {}
      bar.remove();
      if (picked.dataset.consent === "yes") startAnalytics();
    });
  }

  /* let a visitor change their mind; the control only exists where the consent does */
  var footerLine = document.querySelector(".footer-bottom > span");
  if (GA_ID && footerLine) {
    var reset = document.createElement("a");
    reset.href = "#";
    reset.textContent = " · " + t.cookieSettings;
    reset.addEventListener("click", function (e) {
      e.preventDefault();
      try { localStorage.removeItem(CONSENT_KEY); } catch (err) {}
      location.reload();
    });
    footerLine.appendChild(reset);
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

  /* Newsletter. A static host cannot receive a POST, so the form relays through a
     form service that forwards each address to the inbox. Nothing is stored here.
     shortcut: forwards to an inbox, not a list manager — move to a real ESP past
     ~100 subscribers, or the list dies in a mail thread. */
  var LEAD_ENDPOINT = "https://formsubmit.co/ajax/" + ["globalcorpindustrieslimited", "gmail.com"].join("@");
  var leadForm = document.querySelector("[data-lead-form]");
  if (leadForm && LEAD_ENDPOINT) {
    var leadStatus = leadForm.querySelector("[data-lead-status]");
    var leadButton = leadForm.querySelector("button[type=submit]");
    var say = function (msg) { if (leadStatus) leadStatus.textContent = msg; };
    leadForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!leadForm.reportValidity()) return;
      var address = new FormData(leadForm).get("email");
      say(t.leadSending);
      if (leadButton) leadButton.disabled = true;
      fetch(LEAD_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          email: address,
          _subject: "Newsletter — " + location.host + location.pathname,
          page: location.pathname
        })
      }).then(function (res) {
        if (!res.ok) throw new Error("http " + res.status);
        leadForm.reset();
        say(t.leadOk);
      }).catch(function () {
        say(t.leadError);
      }).then(function () {
        if (leadButton) leadButton.disabled = false;
      });
    });
  }
})();
