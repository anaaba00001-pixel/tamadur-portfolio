
/* =========================================
   TAMADUR SALEM — DIGITAL ANIMATIONS
   ========================================= */

(() => {
  "use strict";

  function initAnimations() {

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    /* =====================================
       SCROLL PROGRESS BAR
       ===================================== */

    const progressBar = document.createElement("div");

    progressBar.className = "scroll-progress";
    progressBar.setAttribute("aria-hidden", "true");

    document.body.appendChild(progressBar);

    const navbar = document.querySelector(".navbar");

    let ticking = false;

    function updateScroll() {

      const scrollTop = window.scrollY;

      const documentHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const progress = documentHeight > 0
        ? (scrollTop / documentHeight) * 100
        : 0;

      progressBar.style.width =
        Math.min(100, Math.max(0, progress)) + "%";

      if (navbar) {
        navbar.classList.toggle(
          "scrolled",
          scrollTop > 20
        );
      }

      ticking = false;
    }

    function onScroll() {

      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }

    }

    window.addEventListener(
      "scroll",
      onScroll,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      onScroll,
      { passive: true }
    );

    updateScroll();

    if (reducedMotion) return;

    /* =====================================
       SCROLL REVEAL
       ===================================== */

    if ("IntersectionObserver" in window) {

      const revealElements = document.querySelectorAll(
        [
          ".section-title",
          ".project-card",
          ".skill-card",
          ".about-card",
          ".experience-card",
          ".fact-strip",
          ".footer-cta"
        ].join(",")
      );

      const revealObserver = new IntersectionObserver(
        (entries, observer) => {

          entries.forEach((entry) => {

            if (entry.isIntersecting) {

              entry.target.classList.add("visible");

              observer.unobserve(entry.target);

            }

          });

        },
        {
          threshold: 0.05,
          rootMargin: "0px 0px -15px 0px"
        }
      );

      revealElements.forEach((element, index) => {

        element.classList.add("reveal");

        element.style.setProperty(
          "--delay",
          `${(index % 3) * 65}ms`
        );

        revealObserver.observe(element);

      });

      /* Keep project filters working correctly */

      const filterButtons = document.querySelectorAll(
        "#project-filters [data-filter]"
      );

      filterButtons.forEach((button) => {

        button.addEventListener("click", () => {

          document.querySelectorAll(
            ".project-card:not([hidden])"
          ).forEach((card) => {

            card.classList.add("visible");

            revealObserver.unobserve(card);

          });

          window.requestAnimationFrame(updateScroll);

        });

      });

    }

    /* =====================================
       CARD POINTER GLOW
       ===================================== */

    const supportsHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    if (supportsHover) {

      const cards = document.querySelectorAll(".card");

      cards.forEach((card) => {

        card.addEventListener("pointermove", (event) => {

          const rect = card.getBoundingClientRect();

          const x = event.clientX - rect.left;
          const y = event.clientY - rect.top;

          card.style.setProperty(
            "--mouse-x",
            `${x}px`
          );

          card.style.setProperty(
            "--mouse-y",
            `${y}px`
          );

        });

      });

    }

    /* =====================================
       STATISTICS COUNTER
       ===================================== */

    const statistics = document.querySelectorAll(
      ".fact-strip strong"
    );

    if ("IntersectionObserver" in window) {

      const counterObserver = new IntersectionObserver(
        (entries, observer) => {

          entries.forEach((entry) => {

            if (!entry.isIntersecting) return;

            const element = entry.target;

            const originalText = element.textContent.trim();

            const match = originalText.match(
              /^(\d+)(.*)$/
            );

            if (!match) {
              observer.unobserve(element);
              return;
            }

            const target = Number(match[1]);
            const suffix = match[2];

            const duration = 850;
            const startTime = performance.now();

            function animateCounter(currentTime) {

              const progress = Math.min(
                (currentTime - startTime) / duration,
                1
              );

              const eased =
                1 - Math.pow(1 - progress, 3);

              const current = Math.round(
                target * eased
              );

              element.textContent =
                current + suffix;

              if (progress < 1) {

                requestAnimationFrame(animateCounter);

              } else {

                element.textContent = originalText;

              }

            }

            requestAnimationFrame(animateCounter);

            observer.unobserve(element);

          });

        },
        {
          threshold: 0.4
        }
      );

      statistics.forEach((stat) => {

        counterObserver.observe(stat);

      });

    }

  }

  /* =======================================
     INITIALIZATION
     ======================================= */

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initAnimations
    );

  } else {

    initAnimations();

  }

})();
