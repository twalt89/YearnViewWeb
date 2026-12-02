document.addEventListener("DOMContentLoaded", () => {
  const navLinks = Array.from(document.querySelectorAll(".site-nav a[href^='#']"));
  const sections = Array.from(document.querySelectorAll("[data-nav-target]"));

  function setCurrentNav(id) {
    navLinks.forEach((link) => {
      const target = link.getAttribute("href");
      link.classList.toggle("is-current", target === "#" + id);
    });
  }

  if ("IntersectionObserver" in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-nav-target");
            if (id) {
              setCurrentNav(id);
            }
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  const aspectButtons = Array.from(document.querySelectorAll(".aspect-btn"));
  const aspectScreen = document.getElementById("aspectScreen");
  const aspectBadge = document.getElementById("aspectBadge");
  const aspectCaption = document.getElementById("aspectCaption");

  if (aspectButtons.length > 0 && aspectScreen) {
    const ratioValues = {
      "16:9": "16 / 9",
      "1.85:1": "1.85 / 1",
      "2.00:1": "2 / 1",
      "2.20:1": "2.2 / 1",
      "2.39:1": "2.39 / 1",
    };

    aspectButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const ratio = button.getAttribute("data-ratio") || "2.39:1";
        const desc = button.getAttribute("data-desc") || "";

        aspectButtons.forEach((btn) => {
          const active = btn === button;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-pressed", String(active));
        });

        aspectScreen.style.aspectRatio = ratioValues[ratio] || "2.39 / 1";
        if (aspectBadge) {
          aspectBadge.textContent = ratio;
        }
        if (aspectCaption && desc) {
          aspectCaption.textContent = desc;
        }
      });
    });
  }
});
