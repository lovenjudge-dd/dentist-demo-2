/* Archway Dental Studio — interactions
   Each block checks that its section exists, so this one file can be
   enqueued site-wide in WordPress and only runs where sections are used. */
(function () {
  "use strict";

  /* Hide broken/missing images so the styled frame shows instead */
  document.querySelectorAll(".aw-header img, .aw-hero img, .aw-section img").forEach(function (img) {
    function miss() { img.classList.add("aw-img-missing"); }
    if (img.complete && img.naturalWidth === 0) miss();
    img.addEventListener("error", miss);
  });

  /* Header: border on scroll + mobile menu */
  var header = document.querySelector(".aw-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    var toggle = header.querySelector(".aw-nav__toggle");
    var menu = header.querySelector(".aw-nav__menu");
    if (toggle && menu) {
      var setOpen = function (open) {
        toggle.setAttribute("aria-expanded", String(open));
        toggle.querySelector(".aw-sr").textContent = open ? "Close menu" : "Open menu";
        menu.classList.toggle("is-open", open);
      };
      toggle.addEventListener("click", function () { setOpen(toggle.getAttribute("aria-expanded") !== "true"); });
      menu.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
    }
  }

  /* Hero: live open / closed status from opening hours (visitor's local time) */
  var status = document.querySelector("[data-aw-status]");
  if (status) {
    // [open, close] in 24h, index 0 = Sunday
    var hours = [null, [8, 19], [8, 19], [8, 19], [8, 19], [8, 19], [9, 17]];
    var fmt = function (h) { var s = h >= 12 ? "pm" : "am"; var x = h % 12 || 12; return x + " " + s; };
    var names = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    var now = new Date();
    var d = now.getDay();
    var h = now.getHours() + now.getMinutes() / 60;
    var today = hours[d];
    var text;
    if (today && h >= today[0] && h < today[1]) {
      status.classList.add("is-open");
      text = "Open now, until " + fmt(today[1]);
    } else {
      var next = d, label;
      if (today && h < today[0]) { label = "today"; }
      else {
        for (var i = 1; i <= 7; i++) { next = (d + i) % 7; if (hours[next]) break; }
        label = next === (d + 1) % 7 ? "tomorrow" : names[next];
      }
      text = "Closed, opens " + label + " at " + fmt(hours[next][0]);
    }
    status.querySelector(".aw-status__text").textContent = text;
  }

  /* Treatments: accessible tabs */
  document.querySelectorAll("[data-aw-tabs]").forEach(function (root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    var select = function (tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
      if (window.matchMedia("(max-width: 960px)").matches) tab.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    };
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(tab); });
      tab.addEventListener("keydown", function (e) {
        var k = e.key, n = null;
        if (k === "ArrowDown" || k === "ArrowRight") n = tabs[(i + 1) % tabs.length];
        if (k === "ArrowUp" || k === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (k === "Home") n = tabs[0];
        if (k === "End") n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
  });

  /* Before / after slider */
  document.querySelectorAll("[data-aw-compare]").forEach(function (root) {
    var range = root.querySelector(".aw-compare__range");
    if (!range) return;
    var update = function () { root.style.setProperty("--aw-pos", range.value + "%"); };
    range.addEventListener("input", update);
    update();
  });

  /* Booking form (demo: validates and shows confirmation; swap for a WP form plugin) */
  document.querySelectorAll("[data-aw-form]").forEach(function (form) {
    var dateInput = form.querySelector('input[type="date"]');
    if (dateInput) dateInput.min = new Date().toISOString().split("T")[0];
    var err = form.querySelector(".aw-form__error");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var bad = [];
      form.querySelectorAll("[required]").forEach(function (f) {
        var ok = f.value.trim() !== "" && (f.type !== "email" || /.+@.+\..+/.test(f.value));
        f.classList.toggle("is-invalid", !ok);
        f.setAttribute("aria-invalid", String(!ok));
        if (!ok) bad.push(f);
      });
      if (bad.length) { err.hidden = false; bad[0].focus(); return; }
      err.hidden = true;
      var done = form.querySelector(".aw-form__done");
      done.hidden = false;
      done.setAttribute("tabindex", "-1");
      done.focus();
    });
  });

  var y = document.querySelector("[data-aw-year]");
  if (y) y.textContent = new Date().getFullYear();
})();
