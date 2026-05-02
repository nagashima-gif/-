document.addEventListener("DOMContentLoaded", function () {
  // Header scroll effect
  var header = document.querySelector(".header");
  window.addEventListener("scroll", function () {
    header.classList.toggle("scrolled", window.scrollY > 10);
  });

  // Scroll reveal
  var targets = document.querySelectorAll(
    ".problem-card, .problem-answer, .why-bad, .why-good, .step-card, .roadmap-item, .summary-step, .summary-benefits, .cta-benefits"
  );
  targets.forEach(function (el) {
    el.classList.add("fade-up");
  });

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach(function (el) {
    observer.observe(el);
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        var offset = header.offsetHeight + 16;
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: "smooth" });
      }
    });
  });
});
