const ageGate = document.getElementById("ageGate");
const ageYes = document.getElementById("ageYes");
const ageNo = document.getElementById("ageNo");

if (ageGate && ageYes && ageNo) {
  const navigationEntry = performance && performance.getEntriesByType
    ? performance.getEntriesByType("navigation")[0]
    : null;
  const isReload = navigationEntry && navigationEntry.type === "reload";

  if (isReload) {
    sessionStorage.removeItem("vapesmart-age-confirmed");
  }

  const ageConfirmed = sessionStorage.getItem("vapesmart-age-confirmed") === "true";

  if (!ageConfirmed) {
    document.body.classList.add("age-locked");
    if (typeof ageGate.showModal === "function") {
      ageGate.close();
      ageGate.showModal();
    }
  } else {
    document.body.classList.remove("age-locked");
    if (ageGate.open) {
      ageGate.close();
    }
  }

  ageGate.addEventListener("cancel", (event) => {
    event.preventDefault();
  });

  ageYes.addEventListener("click", () => {
    sessionStorage.setItem("vapesmart-age-confirmed", "true");
    document.body.classList.remove("age-locked");
    ageGate.close();
    initScrollReveals();
  });

  ageNo.addEventListener("click", () => {
    window.location.replace("about:blank");
  });
}

function initScrollReveals() {
  if (
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  document.body.classList.add("motion-ready");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          entry.target.classList.remove("motion-paused");
        } else {
          entry.target.classList.add("motion-paused");
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
  );

  document.querySelectorAll("[data-reveal]").forEach((element) => {
    element.classList.add("motion-paused");
    revealObserver.observe(element);
  });
}

if (!document.body.classList.contains("age-locked")) {
  initScrollReveals();
}

const menuButton = document.getElementById("menuButton");
const mobileNav = document.getElementById("mobileNav");

if (menuButton && mobileNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

const header = document.querySelector(".header");

function updateHeaderScrollState() {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
}

window.addEventListener("scroll", updateHeaderScrollState, { passive: true });
updateHeaderScrollState();

const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("vapesmart-theme");

function setDarkMode(enabled) {
  document.body.classList.toggle("dark-mode", enabled);
  document.querySelectorAll("[data-dark-src]").forEach((logo) => {
    logo.src = enabled ? logo.dataset.darkSrc : logo.dataset.lightSrc;
  });
  themeToggle.textContent = enabled ? "\u2600" : "\u263E";
  themeToggle.setAttribute("aria-label", enabled ? "Aktifkan light mode" : "Aktifkan dark mode");
  themeToggle.title = enabled ? "Aktifkan light mode" : "Aktifkan dark mode";
}

setDarkMode(savedTheme === "dark");
themeToggle.addEventListener("click", () => {
  const enabled = !document.body.classList.contains("dark-mode");
  setDarkMode(enabled);
  localStorage.setItem("vapesmart-theme", enabled ? "dark" : "light");
});

document.querySelectorAll(".heart").forEach((button) => {
  button.addEventListener("click", () => {
    const saved = button.classList.toggle("saved");
    button.textContent = saved ? "\u2665" : "\u2661";
  });
});

const promoSlider = document.querySelector(".promo-slider");

if (promoSlider) {
  const promoSlides = Array.from(promoSlider.querySelectorAll(".promo-slide"));
  const promoDots = Array.from(promoSlider.querySelectorAll(".promo-slide-dots button"));
  const previousPromoButton = promoSlider.querySelector(".promo-slide-prev");
  const nextPromoButton = promoSlider.querySelector(".promo-slide-next");
  let activePromoIndex = promoSlides.findIndex((slide) => slide.classList.contains("is-active"));

  function showPromo(index) {
    activePromoIndex = (index + promoSlides.length) % promoSlides.length;
    promoSlides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activePromoIndex;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
      promoDots[slideIndex].classList.toggle("is-active", isActive);
      promoDots[slideIndex].setAttribute("aria-current", String(isActive));
    });
  }

  previousPromoButton.addEventListener("click", () => showPromo(activePromoIndex - 1));
  nextPromoButton.addEventListener("click", () => showPromo(activePromoIndex + 1));
  promoDots.forEach((dot, index) => {
    dot.addEventListener("click", () => showPromo(index));
  });
}
