document.addEventListener("DOMContentLoaded", () => {
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem("dma-theme", theme);

    document.querySelectorAll(".theme-image").forEach((img) => {
      const targetSrc = theme === "light" ? img.dataset.light : img.dataset.dark;
      if (targetSrc) {
        img.src = targetSrc;
      }
    });
  }

  const savedTheme = localStorage.getItem("dma-theme") || "dark";
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = htmlEl.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
      });
    });
  }
  const lightbox = document.getElementById("lightbox");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxCounter = document.getElementById("lightboxCounter");

  let activeItems = [];
  let currentIndex = 0;

  function buildGroupItems(groupName) {
    const cards = Array.from(
      document.querySelectorAll(`.lightbox-trigger[data-group="${groupName}"]`)
    );
    return cards.map((card) => {
      const img = card.querySelector("img");
      const titleEl = card.querySelector("h3");
      const descEl = card.querySelector("p");
      return {
        src: img ? img.currentSrc || img.src : "",
        title: titleEl ? titleEl.textContent.trim() : "",
        desc: descEl ? descEl.textContent.trim() : "",
      };
    });
  }

  function renderLightbox() {
    if (!activeItems.length) return;
    const item = activeItems[currentIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxTitle.textContent = item.title;
    lightboxDesc.textContent = item.desc;
    lightboxCounter.textContent = `${currentIndex + 1} / ${activeItems.length}`;
  }
  function openLightbox(groupName, index) {
    activeItems = buildGroupItems(groupName);
    currentIndex = index;
    renderLightbox();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function prevSlide() {
    if (!activeItems.length) return;
    currentIndex = (currentIndex - 1 + activeItems.length) % activeItems.length;
    renderLightbox();
  }

  function nextSlide() {
    if (!activeItems.length) return;
    currentIndex = (currentIndex + 1) % activeItems.length;
    renderLightbox();
  }

  document.querySelectorAll(".lightbox-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openLightbox(trigger.dataset.group, parseInt(trigger.dataset.index || "0", 10));
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", prevSlide);
  if (lightboxNext) lightboxNext.addEventListener("click", nextSlide);

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") prevSlide();
    if (e.key === "ArrowRight") nextSlide();
  });

  let touchStartX = 0;
  lightbox.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  lightbox.addEventListener("touchend", (e) => {
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) prevSlide();
      else nextSlide();
    }
  }, { passive: true });
});
