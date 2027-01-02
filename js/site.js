(function () {
  document.documentElement.classList.add("js");
  var menuBtn = document.querySelector("[data-menu]");
  var nav = document.querySelector("[data-nav]");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  document.querySelectorAll("[data-drop]").forEach(function (drop) {
    var btn = drop.querySelector("button");
    if (!btn) return;
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var open = drop.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    document.querySelectorAll("[data-drop].open").forEach(function (drop) {
      drop.classList.remove("open");
      var btn = drop.querySelector("button");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
    if (nav && nav.classList.contains("open")) {
      nav.classList.remove("open");
      if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  document.querySelectorAll(".mailframe").forEach(function (frame) {
    var slides = Array.prototype.slice.call(frame.querySelectorAll("[data-slide]"));
    if (slides.length < 2 || reduce) return;
    var i = 0;
    setInterval(function () {
      slides[i].hidden = true;
      i = (i + 1) % slides.length;
      slides[i].hidden = false;
      slides[i].classList.remove("swap");
      void slides[i].offsetWidth;
      slides[i].classList.add("swap");
    }, 4200);
  });

  document.querySelectorAll("[data-tabs]").forEach(function (root) {
    var buttons = root.querySelectorAll("[data-tab]");
    var panels = root.querySelectorAll("[data-panel]");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        buttons.forEach(function (b) { b.classList.remove("on"); });
        panels.forEach(function (p) { p.classList.remove("on"); });
        btn.classList.add("on");
        var panel = root.querySelector('[data-panel="' + btn.getAttribute("data-tab") + '"]');
        if (panel) panel.classList.add("on");
      });
    });
  });

  var gallery = document.querySelector("[data-gallery]");
  if (gallery) {
    var filter = "all";
    var client = "outlook";
    function apply() {
      gallery.querySelectorAll("[data-item]").forEach(function (item) {
        var tags = (item.getAttribute("data-tags") || "").split(",");
        item.classList.toggle("hidden", filter !== "all" && tags.indexOf(filter) === -1);
        item.querySelectorAll("[data-client]").forEach(function (frame) {
          frame.hidden = frame.getAttribute("data-client") !== client;
        });
      });
    }
    document.querySelectorAll("[data-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("[data-filter]").forEach(function (b) { b.classList.remove("on"); });
        btn.classList.add("on");
        filter = btn.getAttribute("data-filter");
        apply();
      });
    });
    document.querySelectorAll("[data-client-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("[data-client-btn]").forEach(function (b) { b.classList.remove("on"); });
        btn.classList.add("on");
        client = btn.getAttribute("data-client-btn");
        apply();
      });
    });
    apply();
  }
})();
