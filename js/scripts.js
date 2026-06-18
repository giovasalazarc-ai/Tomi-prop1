const nav = document.querySelector("#mainNav");
const toggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".nav-links a");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    document.body.classList.toggle("nav-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav?.classList.remove("open");
    document.body.classList.remove("nav-open");
    toggle?.setAttribute("aria-expanded", "false");
  });
});

const revealItems = document.querySelectorAll(".reveal");

if (prefersReducedMotion) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.14,
      rootMargin: "0px 0px -8% 0px",
    }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
}

const formatCounter = (value, useDot) => {
  if (!useDot) {
    return String(value);
  }

  return new Intl.NumberFormat("es-AR").format(value);
};

const animateCounter = (counter) => {
  if (counter.dataset.counted === "true") {
    return;
  }

  counter.dataset.counted = "true";

  const target = Number(counter.dataset.count);
  const useDot = counter.dataset.format === "dot";

  if (prefersReducedMotion || Number.isNaN(target)) {
    counter.textContent = formatCounter(target, useDot);
    return;
  }

  const duration = 950;
  const start = performance.now();

  const tick = (time) => {
    const progress = Math.min((time - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(target * eased);

    counter.textContent = formatCounter(current, useDot);

    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      counter.textContent = formatCounter(target, useDot);
    }
  };

  requestAnimationFrame(tick);
};

const counters = document.querySelectorAll("[data-count]");

if (counters.length) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.55 }
  );

  counters.forEach((counter) => counterObserver.observe(counter));
}

const momentCards = document.querySelectorAll(".moment-card");

momentCards.forEach((card) => {
  card.addEventListener("click", () => {
    momentCards.forEach((item) => item.classList.remove("is-active"));
    card.classList.add("is-active");
  });

  card.addEventListener("focus", () => {
    momentCards.forEach((item) => item.classList.remove("is-active"));
    card.classList.add("is-active");
  });
});

const activeMomentObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && window.matchMedia("(hover: none)").matches) {
        momentCards.forEach((item) => item.classList.remove("is-active"));
        entry.target.classList.add("is-active");
      }
    });
  },
  {
    threshold: 0.72,
  }
);

momentCards.forEach((card) => activeMomentObserver.observe(card));

document.querySelectorAll(".faq-item button").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const isOpen = item.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
  });
});
