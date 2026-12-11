/* 3lam.js — الحركة الوحيدة في الصفحة.
   مفيش مكتبات. كل حاجة هنا اختيارية: لو الجافاسكريبت ما اشتغلتش، الصفحة تفضل مقروءة بالكامل. */
(function () {
  "use strict";

  var doc = document.documentElement;

  // خط تحت الشريط أول ما الصفحة تتحرك، عشان يبان إن في محتوى تحته
  var bar = document.getElementById("bar");
  var onScroll = function () {
    if (!bar) return;
    bar.classList.toggle("is-stuck", window.scrollY > 8);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // ظهور الأقسام: أقصر حركة ممكنة، وبطّلها لو المستخدم طالب تقليل الحركة
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var sections = Array.prototype.slice.call(document.querySelectorAll("main > section"));

  if (!reduce && "IntersectionObserver" in window) {
    doc.classList.add("js-ready");
    sections.forEach(function (s) { s.setAttribute("data-reveal", ""); });

    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in-view");
          reveal.unobserve(e.target);
        }
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });

    sections.forEach(function (s) { reveal.observe(s); });
  }

  // تمييز القسم المفتوح في الشريط
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav a"));
  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });

  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var link = byId[e.target.id];
        if (!link) return;
        if (e.isIntersecting) {
          links.forEach(function (a) { a.removeAttribute("aria-current"); });
          link.setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    Object.keys(byId).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  // السنة في التذييل، عشان مش محتاج أعدّلها كل يناير
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // TODO: لما يبقى في صور شغل حقيقية، ضيف lazy-loading + srcset هنا بدل ما الصور تتحمل كاملة
})();
