/* ==========================================================================
   STORIES BY SHANNU — Interactive Portfolio Engine (All 40 Photos)
   ========================================================================== */

const CATEGORY_LABELS = {
  prewedding: "Pre-Wedding",
  weddings: "Bridal & Weddings",
  details: "Jewelry & Details",
  maternity: "Maternity & Stories"
};

// Complete curated archive of ALL 40 photographs from the Drive folder
// Ordered to lead with the most bold, dramatic, vibrant cinema frames
const PHOTOS = [
  { id: 22, file: "photo_22.webp", title: "Embers & Smoke", category: "prewedding" },
  { id: 29, file: "photo_29.webp", title: "Sunbeam Muse", category: "weddings" },
  { id: 38, file: "photo_38.webp", title: "Eclipse Silhouette", category: "prewedding" },
  { id: 36, file: "photo_36.webp", title: "Gold & Obsidian", category: "details" },
  { id: 26, file: "photo_26.webp", title: "Crimson Mist", category: "weddings" },
  { id: 37, file: "photo_37.webp", title: "Candlelit Moon", category: "prewedding" },
  { id: 39, file: "photo_39.webp", title: "Spark of Forever", category: "details" },
  { id: 21, file: "photo_21.webp", title: "Storm & Stillness", category: "prewedding" },
  { id: 25, file: "photo_25.webp", title: "Final Touch", category: "weddings" },
  { id: 40, file: "photo_40.webp", title: "Amber Promises", category: "details" },
  { id: 17, file: "photo_17.webp", title: "Sacred Glow", category: "weddings" },
  { id: 33, file: "photo_33.webp", title: "Monochrome Vow", category: "prewedding" },
  { id: 27, file: "photo_27.webp", title: "Velvet Crimson", category: "weddings" },
  { id: 28, file: "photo_28.webp", title: "Heirloom Craft", category: "details" },
  { id: 31, file: "photo_31.webp", title: "Pastel Embrace", category: "prewedding" },
  { id: 24, file: "photo_24.webp", title: "Ready for the Moment", category: "weddings" },
  { id: 35, file: "photo_35.webp", title: "Silver Jhumkas", category: "details" },
  { id: 8,  file: "photo_08.webp", title: "Golden Hour Love", category: "maternity" },
  { id: 34, file: "photo_34.webp", title: "Garden Serenade", category: "prewedding" },
  { id: 30, file: "photo_30.webp", title: "Lotus Halo", category: "weddings" },
  { id: 2,  file: "photo_02.webp", title: "Sunlit Glow", category: "maternity" },
  { id: 18, file: "photo_18.webp", title: "Golden Smile", category: "weddings" },
  { id: 32, file: "photo_32.webp", title: "Golden Walkway", category: "prewedding" },
  { id: 23, file: "photo_23.webp", title: "Silk & Gold", category: "weddings" },
  { id: 1,  file: "photo_01.webp", title: "Royal Red", category: "weddings" },
  { id: 10, file: "photo_10.webp", title: "Heart in Hands", category: "maternity" },
  { id: 20, file: "photo_20.webp", title: "Festive Grace", category: "weddings" },
  { id: 11, file: "photo_11.webp", title: "Timeless Monochrome", category: "maternity" },
  { id: 19, file: "photo_19.webp", title: "Joyful Blessings", category: "weddings" },
  { id: 9,  file: "photo_09.webp", title: "Two Becoming Three", category: "maternity" },
  { id: 7,  file: "photo_07.webp", title: "Walk Through Gold", category: "maternity" },
  { id: 15, file: "photo_15.webp", title: "Maternity Editorial", category: "maternity" },
  { id: 13, file: "photo_13.webp", title: "Quiet Strength", category: "maternity" },
  { id: 3,  file: "photo_03.webp", title: "Forehead Kiss", category: "maternity" },
  { id: 12, file: "photo_12.webp", title: "Under the Canopy", category: "maternity" },
  { id: 16, file: "photo_16.webp", title: "Meadow Embrace", category: "maternity" },
  { id: 6,  file: "photo_06.webp", title: "Lead the Way", category: "maternity" },
  { id: 14, file: "photo_14.webp", title: "Happiness Is On The Way", category: "maternity" },
  { id: 4,  file: "photo_04.webp", title: "Garden Bloom", category: "maternity" },
  { id: 5,  file: "photo_05.webp", title: "Expectant Joy", category: "maternity" }
];

const HERO_CAPTIONS = [
  "FRAME 01 // EMBERS & SMOKE — PRE-WEDDING",
  "FRAME 02 // SUNBEAM MUSE — BRIDAL CINEMA",
  "FRAME 03 // ECLIPSE SILHOUETTE — COUPLE STORY",
  "FRAME 04 // GOLD & OBSIDIAN — MACRO JEWELRY"
];

let currentFilter = "all";
let visiblePhotos = [...PHOTOS];
let lightboxIndex = 0;

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initHeroSlider();
  initGallery();
  initFilters();
  initLightbox();
  initScrollRevealAndCounters();
  initBookingForm();

  const yearEl = document.getElementById("yearNow");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

/* Navbar & Scroll Progress */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const progress = document.getElementById("scrollProgress");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    navbar.classList.toggle("scrolled", y > 40);
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll > 0) {
      progress.style.width = `${(y / maxScroll) * 100}%`;
    }
  }, { passive: true });

  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* Hero Slideshow */
function initHeroSlider() {
  const slides = Array.from(document.querySelectorAll(".hero-slide"));
  const dots = Array.from(document.querySelectorAll(".slide-dot"));
  const caption = document.getElementById("heroCaption");
  let idx = 0;
  let timer;

  function goTo(next) {
    slides[idx].classList.remove("active");
    dots[idx].classList.remove("active");
    idx = (next + slides.length) % slides.length;
    slides[idx].classList.add("active");
    dots[idx].classList.add("active");
    if (caption) caption.textContent = HERO_CAPTIONS[idx];
  }

  function startAuto() {
    clearInterval(timer);
    timer = setInterval(() => goTo(idx + 1), 5200);
  }

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      goTo(i);
      startAuto();
    });
  });

  startAuto();
}

/* Render Gallery */
function initGallery() {
  // Update category pills dynamically
  const counts = { all: PHOTOS.length, prewedding: 0, weddings: 0, details: 0, maternity: 0 };
  PHOTOS.forEach(p => { if (counts[p.category] !== undefined) counts[p.category]++; });
  Object.entries(counts).forEach(([k, v]) => {
    const el = document.getElementById(`count-${k}`);
    if (el) el.textContent = v;
  });

  renderGallery("all");
}

function renderGallery(filter) {
  currentFilter = filter;
  visiblePhotos = filter === "all" ? [...PHOTOS] : PHOTOS.filter(p => p.category === filter);

  const grid = document.getElementById("galleryGrid");
  grid.innerHTML = "";

  visiblePhotos.forEach((photo, index) => {
    const card = document.createElement("figure");
    card.className = "photo-card";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `View ${photo.title} (${CATEGORY_LABELS[photo.category]})`);

    const frameNum = String(index + 1).padStart(2, "0");
    card.innerHTML = `
      <img src="assets/thumbs/${photo.file}" alt="${photo.title} — Stories By Shannu" loading="lazy" decoding="async" />
      <figcaption class="photo-overlay">
        <span class="photo-frame-id">FRAME // ${frameNum}</span>
        <span class="photo-cat-label">${CATEGORY_LABELS[photo.category]}</span>
        <span class="photo-title">${photo.title}</span>
      </figcaption>
    `;

    card.addEventListener("click", () => openLightbox(index));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(index);
      }
    });

    grid.appendChild(card);
  });
}

function initFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderGallery(btn.dataset.filter);
    });
  });
}

/* Full-Screen Cinema Lightbox */
function initLightbox() {
  const lb = document.getElementById("lightbox");
  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.getElementById("lbPrev").addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lbNext").addEventListener("click", () => stepLightbox(1));

  lb.addEventListener("click", (e) => {
    if (e.target === lb) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  // Touch swipe support
  let startX = 0;
  lb.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 45) stepLightbox(dx < 0 ? 1 : -1);
  });
}

function openLightbox(index) {
  lightboxIndex = index;
  updateLightboxView();
  const lb = document.getElementById("lightbox");
  lb.classList.add("open");
  lb.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  const lb = document.getElementById("lightbox");
  lb.classList.remove("open");
  lb.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function stepLightbox(delta) {
  lightboxIndex = (lightboxIndex + delta + visiblePhotos.length) % visiblePhotos.length;
  updateLightboxView();
}

function updateLightboxView() {
  const photo = visiblePhotos[lightboxIndex];
  if (!photo) return;
  const img = document.getElementById("lbImg");
  img.src = `assets/photos/${photo.file}`;
  img.alt = `${photo.title} — Stories By Shannu`;
  document.getElementById("lbCounter").textContent =
    `${String(lightboxIndex + 1).padStart(2, "0")} / ${String(visiblePhotos.length).padStart(2, "0")}`;
  document.getElementById("lbTitle").textContent = photo.title;
  document.getElementById("lbCat").textContent = CATEGORY_LABELS[photo.category];
}

/* Scroll Reveal & Animated Stat Counters */
function initScrollRevealAndCounters() {
  const revealEls = document.querySelectorAll("[data-reveal]");
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => revealObs.observe(el));

  const counterEls = document.querySelectorAll("[data-count]");
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || "";
      const duration = 1200;
      const start = performance.now();

      function tick(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      counterObs.unobserve(el);
    });
  }, { threshold: 0.35 });

  counterEls.forEach(el => counterObs.observe(el));
}

/* Booking Form Handler */
function initBookingForm() {
  const form = document.getElementById("bookingForm");
  const feedback = document.getElementById("formFeedback");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("clientName").value.trim();
    const type = document.getElementById("eventType").value;
    feedback.textContent = `Thanks, ${name}! Your ${type || "shoot"} inquiry has been received — the Stories By Shannu crew will reach out shortly.`;
    form.reset();
  });
}
