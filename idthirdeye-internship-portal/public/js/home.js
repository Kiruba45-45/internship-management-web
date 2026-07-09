/* ==========================================================
   home.js
   Handles the animated counters on the Home page.
   Counters animate from 0 to their target number when the
   user scrolls them into view.
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".counter-item .num");
  let hasAnimated = false;

  function animateCounters() {
    if (hasAnimated) return;
    hasAnimated = true;

    counters.forEach((counter) => {
      const target = parseInt(counter.getAttribute("data-target"), 10);
      const duration = 1500; // total animation time in ms
      const startTime = performance.now();

      function updateCount(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const value = Math.floor(progress * target);
        counter.textContent = value;

        if (progress < 1) {
          requestAnimationFrame(updateCount);
        } else {
          counter.textContent = target; // make sure it lands exactly on target
        }
      }

      requestAnimationFrame(updateCount);
    });
  }

  // Use IntersectionObserver so counters only animate once visible on screen
  const countersSection = document.querySelector(".counters");
  if (countersSection) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounters();
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(countersSection);
  }
});
