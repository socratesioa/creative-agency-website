document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const menuIcon = menuToggle.querySelector("img");
  const mobileMenu = document.getElementById("primaryNav");

  mobileMenu.setAttribute("tabindex", "-1");

  function getFocusableElements(container) {
    return Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
    );
  }

  function trapFocus(e, container) {
    const focusableItems = getFocusableElements(container);
    if (!focusableItems.length) return;

    if (!container.contains(document.activeElement)) return;

    const first = focusableItems[0];
    const last = focusableItems[focusableItems.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function openMenu() {
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close Navigation Menu");
    mobileMenu.classList.add("active");
    menuIcon.src = "./assets/mobile/icon-cross.svg";

    mobileMenu.focus();
  }

  function closeMenu() {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open Navigation Menu");
    mobileMenu.classList.remove("active");
    menuIcon.src = "./assets/mobile/icon-hamburger.svg";

    menuToggle.focus();
  }

  menuToggle.addEventListener("click", () => {
    menuToggle.getAttribute("aria-expanded") === "true"
      ? closeMenu()
      : openMenu();
  });

  document.addEventListener("click", (e) => {
    const isMenuActive = mobileMenu.classList.contains("active");
    if (!isMenuActive) return;

    if (!mobileMenu.contains(e.target) && !menuToggle.contains(e.target)) {
      closeMenu();
    }
  });

  mobileMenu.addEventListener("click", (e) => {
    if (e.target.closest("a") && mobileMenu.classList.contains("active")) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (e) => {
    const isMenuActive = mobileMenu.classList.contains("active");
    if (!isMenuActive) return;

    const key = e.key.toLowerCase();
    if (key === "escape") {
      closeMenu();
    } else if (key === "tab") {
      trapFocus(e, mobileMenu);
    }
  });
});

// FEATURED PROJECTS CAROUSEL

const projects = [
  {
    title: "Brand naming & guidelines",
    name: "Lean Product Roadmap",
    year: "2019 Project",
    alt: "Inner pages of a product theory book",
    images: {
      mobile: "./assets/mobile/image-slide-1.jpg",
      tablet: "./assets/tablet/image-slide-1.jpg",
      desktop: "./assets/desktop/image-slide-1.jpg",
    },
  },
  {
    title: "Brand identity & merchandise",
    name: "New Majestic Hotel",
    year: "2018 Project",
    alt: "A tote bag with New Majestic Hotel branding",
    images: {
      mobile: "./assets/mobile/image-slide-2.jpg",
      tablet: "./assets/tablet/image-slide-2.jpg",
      desktop: "./assets/desktop/image-slide-2.jpg",
    },
  },
  {
    title: "Brand identity & web design",
    name: "Crypto Dashboard",
    year: "2016 Project",
    alt: "Creative portfolio website preview",
    images: {
      mobile: "./assets/mobile/image-slide-3.jpg",
      tablet: "./assets/tablet/image-slide-3.jpg",
      desktop: "./assets/desktop/image-slide-3.jpg",
    },
  },
];

const picture = document.querySelector(".project__img");
const img = picture.querySelector("img");
const sources = picture.querySelectorAll("source");

const title = document.querySelector(".project__contents h2");
const projectName = document.querySelector(".project__img-text h3");
const projectYear = document.querySelector(".project__img-text p");

const prevBtn = document.querySelector(".back__btn");
const nextBtn = document.querySelector(".forward__btn");

let currentIndex = 0;

function renderProject(index) {
  const project = projects[index];

  title.textContent = project.title;
  projectName.textContent = project.name;
  projectYear.textContent = project.year;

  sources[0].srcset = project.images.desktop;
  sources[1].srcset = project.images.tablet;
  img.src = project.images.mobile;
  img.alt = project.alt;
}

renderProject(currentIndex);

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % projects.length;
  renderProject(currentIndex);
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + projects.length) % projects.length;
  renderProject(currentIndex);
});

// Keyboard Arrows Navigation

const projectsSection = document.querySelector(".projects");

projectsSection.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") {
    currentIndex = (currentIndex + 1) % projects.length;
    renderProject(currentIndex);
  }

  if (e.key === "ArrowLeft") {
    currentIndex = (currentIndex - 1 + projects.length) % projects.length;
    renderProject(currentIndex);
  }
});

// Mouse Navigation

let isScrolling = false;

projectsSection.addEventListener("wheel", (e) => {
  if (Math.abs(e.deltaX) < Math.abs(e.deltaY)) return;
  if (isScrolling) return;

  isScrolling = true;

  if (e.deltaX > 0) {
    currentIndex = (currentIndex + 1) % projects.length;
  } else {
    currentIndex = (currentIndex - 1 + projects.length) % projects.length;
  }

  renderProject(currentIndex);

  setTimeout(() => {
    isScrolling = false;
  }, 400);
});
