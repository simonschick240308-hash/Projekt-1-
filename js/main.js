/* =========================================================
   Tennisclub Sattledt – JavaScript
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  // --- Mobile Navigation umschalten ---
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      links.classList.toggle("open");
    });

    // Menü schließen, wenn ein Link angeklickt wird (Mobil)
    links.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        links.classList.remove("open");
      });
    });
  }

  // --- Aktuelles Jahr im Footer ---
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // --- Animierte Zähler (Statistiken) ---
  const counters = document.querySelectorAll(".stat-number[data-target]");
  if (counters.length) {
    const animate = function (el) {
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || "";
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 60));
      const timer = setInterval(function () {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = current + suffix;
      }, 25);
    };

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animate(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(function (c) {
      observer.observe(c);
    });
  }

  // --- Kontaktformular (Demo, ohne Backend) ---
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const note = document.getElementById("form-note");
      if (note) {
        note.classList.add("success");
        note.textContent =
          "Vielen Dank für deine Nachricht! Wir melden uns so bald wie möglich bei dir.";
      }
      form.reset();
    });
  }
});
