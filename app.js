/* ==========================================================================
   STORIES BY SHANNU — Interactive Portfolio Engine (All 179 Photos)
   ========================================================================== */

const CATEGORY_LABELS = {
  prewedding: "Pre-Wedding & Couples",
  weddings: "Weddings & Bridal",
  models: "Models & Editorial",
  details: "Brand & Details",
  maternity: "Maternity Stories",
  kids: "Newborn & Kids"
};

// Complete archive of ALL 179 photographs from the Google Drive folder
const PHOTOS = [{"id":102,"file":"photo_102.webp","title":"Embers & Smoke","category":"prewedding","w":640,"h":427},{"id":56,"file":"photo_056.webp","title":"Crimson Horizon","category":"prewedding","w":640,"h":427},{"id":57,"file":"photo_057.webp","title":"Sunbeam Muse","category":"weddings","w":640,"h":427},{"id":2,"file":"photo_002.webp","title":"Golden Rain Timepiece","category":"details","w":640,"h":427},{"id":82,"file":"photo_082.webp","title":"Eclipse Silhouette","category":"prewedding","w":640,"h":427},{"id":44,"file":"photo_044.webp","title":"Monochrome Rain","category":"models","w":640,"h":861},{"id":163,"file":"photo_163.webp","title":"Gold & Obsidian","category":"details","w":640,"h":427},{"id":48,"file":"photo_048.webp","title":"Crimson Mist","category":"weddings","w":640,"h":427},{"id":5,"file":"photo_005.webp","title":"Groom's Stride","category":"details","w":600,"h":900},{"id":147,"file":"photo_147.webp","title":"Azure Archway","category":"prewedding","w":640,"h":427},{"id":75,"file":"photo_075.webp","title":"Liquid Gold Rings","category":"details","w":640,"h":427},{"id":32,"file":"photo_032.webp","title":"Midnight Drive","category":"prewedding","w":640,"h":427},{"id":60,"file":"photo_060.webp","title":"Candlelit Moon","category":"prewedding","w":640,"h":427},{"id":155,"file":"photo_155.webp","title":"Cinema Grit","category":"models","w":640,"h":427},{"id":165,"file":"photo_165.webp","title":"Spark of Forever","category":"details","w":640,"h":427},{"id":38,"file":"photo_038.webp","title":"Final Touch","category":"weddings","w":640,"h":427},{"id":71,"file":"photo_071.webp","title":"Cabin Sparks","category":"prewedding","w":640,"h":427},{"id":153,"file":"photo_153.webp","title":"Sunflare Vow","category":"prewedding","w":640,"h":427},{"id":137,"file":"photo_137.webp","title":"Veil Silhouette","category":"weddings","w":601,"h":900},{"id":156,"file":"photo_156.webp","title":"Raw Intensity","category":"models","w":640,"h":800},{"id":164,"file":"photo_164.webp","title":"Amber Promises","category":"details","w":640,"h":427},{"id":67,"file":"photo_067.webp","title":"Sacred Glow","category":"weddings","w":600,"h":900},{"id":133,"file":"photo_133.webp","title":"Heritage Pillars","category":"prewedding","w":611,"h":900},{"id":120,"file":"photo_120.webp","title":"Spotlight Grace","category":"weddings","w":640,"h":428},{"id":126,"file":"photo_126.webp","title":"Little Dreamer","category":"kids","w":640,"h":432},{"id":21,"file":"photo_021.webp","title":"Dual Exposure","category":"prewedding","w":640,"h":427},{"id":16,"file":"photo_016.webp","title":"Golden Portrait","category":"weddings","w":640,"h":800},{"id":77,"file":"photo_077.webp","title":"Prism Embrace","category":"prewedding","w":640,"h":465},{"id":140,"file":"photo_140.webp","title":"Quiet Promise","category":"prewedding","w":640,"h":800},{"id":141,"file":"photo_141.webp","title":"Silver Rain","category":"weddings","w":601,"h":900},{"id":146,"file":"photo_146.webp","title":"Warm Studio Lights","category":"prewedding","w":640,"h":427},{"id":51,"file":"photo_051.webp","title":"Velvet Crimson","category":"weddings","w":600,"h":900},{"id":127,"file":"photo_127.webp","title":"Heart of Gold","category":"kids","w":640,"h":427},{"id":134,"file":"photo_134.webp","title":"Stone Arch Romance","category":"prewedding","w":600,"h":900},{"id":72,"file":"photo_072.webp","title":"Storm & Stillness","category":"prewedding","w":640,"h":427},{"id":160,"file":"photo_160.webp","title":"Monochrome Vow","category":"prewedding","w":640,"h":427},{"id":1,"file":"photo_001.webp","title":"Engaged","category":"details","w":640,"h":427},{"id":4,"file":"photo_004.webp","title":"Groom's Box","category":"details","w":640,"h":427},{"id":28,"file":"photo_028.webp","title":"Vespa Joyride","category":"prewedding","w":640,"h":422},{"id":85,"file":"photo_085.webp","title":"Golden Hour Love","category":"maternity","w":600,"h":900},{"id":53,"file":"photo_053.webp","title":"Heirloom Craft","category":"details","w":640,"h":427},{"id":104,"file":"photo_104.webp","title":"Mandap Smile","category":"prewedding","w":600,"h":900},{"id":125,"file":"photo_125.webp","title":"Twilight Bond","category":"maternity","w":592,"h":900},{"id":148,"file":"photo_148.webp","title":"Blue Hour Editorial","category":"models","w":640,"h":503},{"id":17,"file":"photo_017.webp","title":"Vintage Bride","category":"weddings","w":600,"h":900},{"id":122,"file":"photo_122.webp","title":"Starlight Stage","category":"prewedding","w":640,"h":428},{"id":139,"file":"photo_139.webp","title":"Neon Celebration","category":"prewedding","w":640,"h":427},{"id":162,"file":"photo_162.webp","title":"Silver Jhumkas","category":"details","w":640,"h":427},{"id":3,"file":"photo_003.webp","title":"Signature Detail #003","category":"details","w":640,"h":427},{"id":6,"file":"photo_006.webp","title":"Bridal & Wedding Frame #006","category":"weddings","w":640,"h":847},{"id":7,"file":"photo_007.webp","title":"Bridal & Wedding Frame #007","category":"weddings","w":600,"h":900},{"id":8,"file":"photo_008.webp","title":"Bridal & Wedding Frame #008","category":"weddings","w":600,"h":900},{"id":9,"file":"photo_009.webp","title":"Bridal & Wedding Frame #009","category":"weddings","w":640,"h":466},{"id":10,"file":"photo_010.webp","title":"Bridal & Wedding Frame #010","category":"weddings","w":600,"h":900},{"id":11,"file":"photo_011.webp","title":"Editorial Portrait #011","category":"models","w":640,"h":800},{"id":12,"file":"photo_012.webp","title":"Editorial Portrait #012","category":"models","w":640,"h":800},{"id":13,"file":"photo_013.webp","title":"Editorial Portrait #013","category":"models","w":600,"h":900},{"id":14,"file":"photo_014.webp","title":"Editorial Portrait #014","category":"models","w":600,"h":900},{"id":15,"file":"photo_015.webp","title":"Bridal & Wedding Frame #015","category":"weddings","w":600,"h":900},{"id":18,"file":"photo_018.webp","title":"Pre-Wedding Story #018","category":"prewedding","w":600,"h":900},{"id":19,"file":"photo_019.webp","title":"Bridal & Wedding Frame #019","category":"weddings","w":600,"h":900},{"id":20,"file":"photo_020.webp","title":"Bridal & Wedding Frame #020","category":"weddings","w":600,"h":900},{"id":22,"file":"photo_022.webp","title":"Editorial Portrait #022","category":"models","w":640,"h":427},{"id":23,"file":"photo_023.webp","title":"Bridal & Wedding Frame #023","category":"weddings","w":640,"h":427},{"id":24,"file":"photo_024.webp","title":"Editorial Portrait #024","category":"models","w":640,"h":800},{"id":25,"file":"photo_025.webp","title":"Editorial Portrait #025","category":"models","w":600,"h":900},{"id":26,"file":"photo_026.webp","title":"Bridal & Wedding Frame #026","category":"weddings","w":600,"h":900},{"id":27,"file":"photo_027.webp","title":"Editorial Portrait #027","category":"models","w":600,"h":900},{"id":29,"file":"photo_029.webp","title":"Editorial Portrait #029","category":"models","w":640,"h":800},{"id":30,"file":"photo_030.webp","title":"Editorial Portrait #030","category":"models","w":600,"h":900},{"id":31,"file":"photo_031.webp","title":"Bridal & Wedding Frame #031","category":"weddings","w":600,"h":900},{"id":33,"file":"photo_033.webp","title":"Editorial Portrait #033","category":"models","w":640,"h":427},{"id":34,"file":"photo_034.webp","title":"Editorial Portrait #034","category":"models","w":600,"h":900},{"id":35,"file":"photo_035.webp","title":"Pre-Wedding Story #035","category":"prewedding","w":600,"h":900},{"id":36,"file":"photo_036.webp","title":"Bridal & Wedding Frame #036","category":"weddings","w":600,"h":900},{"id":37,"file":"photo_037.webp","title":"Editorial Portrait #037","category":"models","w":640,"h":800},{"id":39,"file":"photo_039.webp","title":"Editorial Portrait #039","category":"models","w":640,"h":427},{"id":40,"file":"photo_040.webp","title":"Editorial Portrait #040","category":"models","w":600,"h":900},{"id":41,"file":"photo_041.webp","title":"Signature Detail #041","category":"details","w":640,"h":640},{"id":42,"file":"photo_042.webp","title":"Bridal & Wedding Frame #042","category":"weddings","w":600,"h":900},{"id":43,"file":"photo_043.webp","title":"Bridal & Wedding Frame #043","category":"weddings","w":600,"h":900},{"id":45,"file":"photo_045.webp","title":"Milestone Portrait #045","category":"kids","w":600,"h":900},{"id":46,"file":"photo_046.webp","title":"Editorial Portrait #046","category":"models","w":600,"h":900},{"id":47,"file":"photo_047.webp","title":"Pre-Wedding Story #047","category":"prewedding","w":600,"h":900},{"id":49,"file":"photo_049.webp","title":"Bridal & Wedding Frame #049","category":"weddings","w":640,"h":800},{"id":50,"file":"photo_050.webp","title":"Editorial Portrait #050","category":"models","w":600,"h":900},{"id":52,"file":"photo_052.webp","title":"Editorial Portrait #052","category":"models","w":600,"h":900},{"id":54,"file":"photo_054.webp","title":"Editorial Portrait #054","category":"models","w":600,"h":900},{"id":55,"file":"photo_055.webp","title":"Editorial Portrait #055","category":"models","w":600,"h":900},{"id":58,"file":"photo_058.webp","title":"Editorial Portrait #058","category":"models","w":600,"h":900},{"id":59,"file":"photo_059.webp","title":"Editorial Portrait #059","category":"models","w":600,"h":900},{"id":61,"file":"photo_061.webp","title":"Milestone Portrait #061","category":"kids","w":600,"h":900},{"id":62,"file":"photo_062.webp","title":"Bridal & Wedding Frame #062","category":"weddings","w":600,"h":900},{"id":63,"file":"photo_063.webp","title":"Milestone Portrait #063","category":"kids","w":640,"h":427},{"id":64,"file":"photo_064.webp","title":"Editorial Portrait #064","category":"models","w":600,"h":900},{"id":65,"file":"photo_065.webp","title":"Maternity Story #065","category":"maternity","w":640,"h":427},{"id":66,"file":"photo_066.webp","title":"Milestone Portrait #066","category":"kids","w":640,"h":427},{"id":68,"file":"photo_068.webp","title":"Milestone Portrait #068","category":"kids","w":640,"h":427},{"id":69,"file":"photo_069.webp","title":"Pre-Wedding Story #069","category":"prewedding","w":640,"h":427},{"id":70,"file":"photo_070.webp","title":"Bridal & Wedding Frame #070","category":"weddings","w":640,"h":427},{"id":73,"file":"photo_073.webp","title":"Milestone Portrait #073","category":"kids","w":640,"h":427},{"id":74,"file":"photo_074.webp","title":"Bridal & Wedding Frame #074","category":"weddings","w":640,"h":427},{"id":76,"file":"photo_076.webp","title":"Bridal & Wedding Frame #076","category":"weddings","w":600,"h":900},{"id":78,"file":"photo_078.webp","title":"Pre-Wedding Story #078","category":"prewedding","w":640,"h":427},{"id":79,"file":"photo_079.webp","title":"Maternity Story #079","category":"maternity","w":600,"h":900},{"id":80,"file":"photo_080.webp","title":"Maternity Story #080","category":"maternity","w":600,"h":900},{"id":81,"file":"photo_081.webp","title":"Maternity Story #081","category":"maternity","w":640,"h":427},{"id":83,"file":"photo_083.webp","title":"Maternity Story #083","category":"maternity","w":640,"h":800},{"id":84,"file":"photo_084.webp","title":"Maternity Story #084","category":"maternity","w":600,"h":900},{"id":86,"file":"photo_086.webp","title":"Maternity Story #086","category":"maternity","w":640,"h":427},{"id":87,"file":"photo_087.webp","title":"Maternity Story #087","category":"maternity","w":640,"h":427},{"id":88,"file":"photo_088.webp","title":"Maternity Story #088","category":"maternity","w":600,"h":900},{"id":89,"file":"photo_089.webp","title":"Maternity Story #089","category":"maternity","w":600,"h":900},{"id":90,"file":"photo_090.webp","title":"Maternity Story #090","category":"maternity","w":600,"h":900},{"id":91,"file":"photo_091.webp","title":"Maternity Story #091","category":"maternity","w":640,"h":427},{"id":92,"file":"photo_092.webp","title":"Bridal & Wedding Frame #092","category":"weddings","w":600,"h":900},{"id":93,"file":"photo_093.webp","title":"Maternity Story #093","category":"maternity","w":600,"h":900},{"id":94,"file":"photo_094.webp","title":"Maternity Story #094","category":"maternity","w":600,"h":900},{"id":95,"file":"photo_095.webp","title":"Bridal & Wedding Frame #095","category":"weddings","w":600,"h":900},{"id":96,"file":"photo_096.webp","title":"Bridal & Wedding Frame #096","category":"weddings","w":640,"h":427},{"id":97,"file":"photo_097.webp","title":"Bridal & Wedding Frame #097","category":"weddings","w":640,"h":427},{"id":98,"file":"photo_098.webp","title":"Pre-Wedding Story #098","category":"prewedding","w":640,"h":462},{"id":99,"file":"photo_099.webp","title":"Pre-Wedding Story #099","category":"prewedding","w":640,"h":462},{"id":100,"file":"photo_100.webp","title":"Pre-Wedding Story #100","category":"prewedding","w":600,"h":900},{"id":101,"file":"photo_101.webp","title":"Pre-Wedding Story #101","category":"prewedding","w":600,"h":900},{"id":103,"file":"photo_103.webp","title":"Bridal & Wedding Frame #103","category":"weddings","w":640,"h":800},{"id":105,"file":"photo_105.webp","title":"Bridal & Wedding Frame #105","category":"weddings","w":640,"h":427},{"id":106,"file":"photo_106.webp","title":"Bridal & Wedding Frame #106","category":"weddings","w":600,"h":900},{"id":107,"file":"photo_107.webp","title":"Bridal & Wedding Frame #107","category":"weddings","w":640,"h":461},{"id":108,"file":"photo_108.webp","title":"Editorial Portrait #108","category":"models","w":600,"h":900},{"id":109,"file":"photo_109.webp","title":"Editorial Portrait #109","category":"models","w":640,"h":800},{"id":110,"file":"photo_110.webp","title":"Editorial Portrait #110","category":"models","w":600,"h":900},{"id":111,"file":"photo_111.webp","title":"Editorial Portrait #111","category":"models","w":600,"h":900},{"id":112,"file":"photo_112.webp","title":"Pre-Wedding Story #112","category":"prewedding","w":640,"h":478},{"id":113,"file":"photo_113.webp","title":"Pre-Wedding Story #113","category":"prewedding","w":640,"h":427},{"id":114,"file":"photo_114.webp","title":"Bridal & Wedding Frame #114","category":"weddings","w":600,"h":900},{"id":115,"file":"photo_115.webp","title":"Bridal & Wedding Frame #115","category":"weddings","w":640,"h":427},{"id":116,"file":"photo_116.webp","title":"Editorial Portrait #116","category":"models","w":640,"h":800},{"id":117,"file":"photo_117.webp","title":"Editorial Portrait #117","category":"models","w":600,"h":900},{"id":118,"file":"photo_118.webp","title":"Editorial Portrait #118","category":"models","w":600,"h":900},{"id":119,"file":"photo_119.webp","title":"Editorial Portrait #119","category":"models","w":600,"h":900},{"id":121,"file":"photo_121.webp","title":"Bridal & Wedding Frame #121","category":"weddings","w":601,"h":900},{"id":123,"file":"photo_123.webp","title":"Bridal & Wedding Frame #123","category":"weddings","w":600,"h":900},{"id":124,"file":"photo_124.webp","title":"Milestone Portrait #124","category":"kids","w":600,"h":900},{"id":128,"file":"photo_128.webp","title":"Milestone Portrait #128","category":"kids","w":640,"h":427},{"id":129,"file":"photo_129.webp","title":"Pre-Wedding Story #129","category":"prewedding","w":640,"h":776},{"id":130,"file":"photo_130.webp","title":"Milestone Portrait #130","category":"kids","w":640,"h":427},{"id":131,"file":"photo_131.webp","title":"Milestone Portrait #131","category":"kids","w":640,"h":466},{"id":132,"file":"photo_132.webp","title":"Milestone Portrait #132","category":"kids","w":640,"h":427},{"id":135,"file":"photo_135.webp","title":"Pre-Wedding Story #135","category":"prewedding","w":600,"h":900},{"id":136,"file":"photo_136.webp","title":"Bridal & Wedding Frame #136","category":"weddings","w":640,"h":428},{"id":138,"file":"photo_138.webp","title":"Bridal & Wedding Frame #138","category":"weddings","w":640,"h":428},{"id":142,"file":"photo_142.webp","title":"Bridal & Wedding Frame #142","category":"weddings","w":601,"h":900},{"id":143,"file":"photo_143.webp","title":"Editorial Portrait #143","category":"models","w":601,"h":900},{"id":144,"file":"photo_144.webp","title":"Editorial Portrait #144","category":"models","w":601,"h":900},{"id":145,"file":"photo_145.webp","title":"Pre-Wedding Story #145","category":"prewedding","w":640,"h":427},{"id":149,"file":"photo_149.webp","title":"Pre-Wedding Story #149","category":"prewedding","w":640,"h":427},{"id":150,"file":"photo_150.webp","title":"Pre-Wedding Story #150","category":"prewedding","w":559,"h":900},{"id":151,"file":"photo_151.webp","title":"Editorial Portrait #151","category":"models","w":640,"h":427},{"id":152,"file":"photo_152.webp","title":"Pre-Wedding Story #152","category":"prewedding","w":600,"h":900},{"id":154,"file":"photo_154.webp","title":"Pre-Wedding Story #154","category":"prewedding","w":640,"h":800},{"id":157,"file":"photo_157.webp","title":"Pre-Wedding Story #157","category":"prewedding","w":640,"h":640},{"id":158,"file":"photo_158.webp","title":"Pre-Wedding Story #158","category":"prewedding","w":640,"h":800},{"id":159,"file":"photo_159.webp","title":"Pre-Wedding Story #159","category":"prewedding","w":640,"h":800},{"id":161,"file":"photo_161.webp","title":"Pre-Wedding Story #161","category":"prewedding","w":640,"h":427},{"id":166,"file":"photo_166.webp","title":"Editorial Portrait #166","category":"models","w":640,"h":427},{"id":167,"file":"photo_167.webp","title":"Maternity Story #167","category":"maternity","w":640,"h":640},{"id":168,"file":"photo_168.webp","title":"Bridal & Wedding Frame #168","category":"weddings","w":640,"h":360},{"id":169,"file":"photo_169.webp","title":"Pre-Wedding Story #169","category":"prewedding","w":600,"h":900},{"id":170,"file":"photo_170.webp","title":"Milestone Portrait #170","category":"kids","w":640,"h":427},{"id":171,"file":"photo_171.webp","title":"Milestone Portrait #171","category":"kids","w":640,"h":427},{"id":172,"file":"photo_172.webp","title":"Milestone Portrait #172","category":"kids","w":640,"h":427},{"id":173,"file":"photo_173.webp","title":"Milestone Portrait #173","category":"kids","w":640,"h":427},{"id":174,"file":"photo_174.webp","title":"Editorial Portrait #174","category":"models","w":640,"h":452},{"id":175,"file":"photo_175.webp","title":"Editorial Portrait #175","category":"models","w":640,"h":436},{"id":176,"file":"photo_176.webp","title":"Bridal & Wedding Frame #176","category":"weddings","w":600,"h":900},{"id":177,"file":"photo_177.webp","title":"Bridal & Wedding Frame #177","category":"weddings","w":640,"h":427},{"id":178,"file":"photo_178.webp","title":"Bridal & Wedding Frame #178","category":"weddings","w":640,"h":427},{"id":179,"file":"photo_179.webp","title":"Bridal & Wedding Frame #179","category":"weddings","w":640,"h":360}];

const HERO_CAPTIONS = [
  "FRAME 01 // EMBERS & SMOKE — PRE-WEDDING CINEMA",
  "FRAME 02 // CRIMSON HORIZON — OUTDOOR EPIC",
  "FRAME 03 // SUNBEAM MUSE — BRIDAL PORTRAIT",
  "FRAME 04 // GOLDEN RAIN TIMEPIECE — LUXURY DETAIL",
  "FRAME 05 // ECLIPSE SILHOUETTE — COUPLE STORY"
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

function initGallery() {
  const counts = { all: PHOTOS.length, prewedding: 0, weddings: 0, models: 0, details: 0, maternity: 0, kids: 0 };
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
  const frag = document.createDocumentFragment();

  visiblePhotos.forEach((photo, index) => {
    const card = document.createElement("figure");
    card.className = "photo-card";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `View ${photo.title} (${CATEGORY_LABELS[photo.category]})`);

    const frameNum = String(index + 1).padStart(3, "0");
    card.innerHTML = `
      <img src="assets/thumbs/${photo.file}" width="${photo.w}" height="${photo.h}" alt="${photo.title} — Stories By Shannu" loading="lazy" decoding="async" />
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

    frag.appendChild(card);
  });

  grid.innerHTML = "";
  grid.appendChild(frag);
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
    `${String(lightboxIndex + 1).padStart(3, "0")} / ${String(visiblePhotos.length).padStart(3, "0")}`;
  document.getElementById("lbTitle").textContent = photo.title;
  document.getElementById("lbCat").textContent = CATEGORY_LABELS[photo.category];
}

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
