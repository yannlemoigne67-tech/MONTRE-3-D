// 1. Chargement initial & date de mise à jour
const loader = document.getElementById("loader");
function hideLoader() {
  if (loader && !loader.classList.contains("is-hidden")) {
    loader.classList.add("is-hidden");
  }
}
window.addEventListener("load", hideLoader);
setTimeout(hideLoader, 1800);

const updatedEl = document.getElementById("lastUpdated");
if (updatedEl) {
  updatedEl.textContent = new Date().toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });
}

// 2. Thème clair par défaut (avec possibilité de passer en sombre)
const htmlEl = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("madrina_theme") || "light";
htmlEl.setAttribute("data-theme", savedTheme);

themeToggle?.addEventListener("click", () => {
  const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
  htmlEl.setAttribute("data-theme", next);
  localStorage.setItem("madrina_theme", next);
});

// 3. Menu mobile
const burgerBtn = document.getElementById("burgerBtn");
const mobileNav = document.getElementById("mobileNav");
burgerBtn?.addEventListener("click", () => {
  const open = mobileNav.classList.toggle("is-open");
  burgerBtn.setAttribute("aria-expanded", String(open));
});
mobileNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("is-open");
    burgerBtn?.setAttribute("aria-expanded", "false");
  });
});

// 4. Version imprimable
document.getElementById("printMenuBtn")?.addEventListener("click", () => {
  window.print();
});

// 5. Recherche + Filtre par catégorie sur la carte
const searchInput = document.getElementById("menuSearch");
const clearSearch = document.getElementById("clearSearch");
const dishCards = Array.from(document.querySelectorAll(".dish-card"));
const catButtons = Array.from(document.querySelectorAll(".cat-btn"));
let activeCategory = "all";

function filterDishes() {
  const q = (searchInput?.value || "").trim().toLowerCase();
  dishCards.forEach((card) => {
    const matchesCat = activeCategory === "all" || card.dataset.cat === activeCategory;
    const hay = `${card.dataset.name || ""} ${card.textContent || ""}`.toLowerCase();
    const matchesQuery = !q || hay.includes(q);
    card.style.display = matchesCat && matchesQuery ? "" : "none";
  });
}

catButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeCategory = btn.dataset.cat || "all";
    catButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
    filterDishes();
  });
});

searchInput?.addEventListener("input", filterDishes);
clearSearch?.addEventListener("click", () => {
  if (searchInput) searchInput.value = "";
  filterDishes();
});

// 6. FAQ dépliable
document.querySelectorAll(".faq-question").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    const expanded = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!expanded));
    item?.classList.toggle("is-open", !expanded);
  });
});

// 7. Boutons copier
document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const target = document.querySelector(btn.getAttribute("data-copy"));
    if (!target) return;
    const text = target.textContent.trim();
    try {
      await navigator.clipboard.writeText(text);
      const prev = btn.textContent;
      btn.textContent = "Copié !";
      setTimeout(() => (btn.textContent = prev), 1400);
    } catch {
      btn.textContent = "Erreur";
    }
  });
});

// 8. Afficher / masquer le mot de passe
const passInput = document.getElementById("clientPass");
const togglePass = document.getElementById("togglePass");
togglePass?.addEventListener("click", () => {
  if (!passInput) return;
  const isPass = passInput.type === "password";
  passInput.type = isPass ? "text" : "password";
  togglePass.textContent = isPass ? "Masquer" : "Afficher";
});

// 9. Suivi UTM
const params = new URLSearchParams(window.location.search);
["utm_source", "utm_medium", "utm_campaign"].forEach((key) => {
  const val = params.get(key) || "";
  if (val) sessionStorage.setItem(key, val);
  const input = document.getElementById(
    key.replace(/_([a-z])/g, (_, c) => c.toUpperCase())
  );
  if (input) input.value = sessionStorage.getItem(key) || "direct";
});

// 10. Formulaire, messages d'erreur & fenêtre de confirmation
const bookingForm = document.getElementById("bookingForm");
const formError = document.getElementById("formError");
const formSuccess = document.getElementById("formSuccess");
const confirmModal = document.getElementById("confirmModal");
const modalSummary = document.getElementById("modalSummary");
const closeModalBtn = document.getElementById("closeModalBtn");

bookingForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  formError.textContent = "";
  formSuccess.textContent = "";

  const name = document.getElementById("clientName").value.trim();
  const contact = document.getElementById("clientPhone").value.trim();

  if (name.length < 2 || contact.length < 5) {
    formError.textContent = "Merci de renseigner votre nom et un contact valide.";
    return;
  }

  formSuccess.textContent = "Votre demande a bien été envoyée.";
  modalSummary.textContent = `Merci ${name}, nous avons bien pris en compte votre demande (${contact}).`;
  confirmModal?.classList.add("is-open");
  confirmModal?.setAttribute("aria-hidden", "false");
  bookingForm.reset();
});

closeModalBtn?.addEventListener("click", () => {
  confirmModal?.classList.remove("is-open");
  confirmModal?.setAttribute("aria-hidden", "true");
});

// 11. Bandeau cookies
const cookieBanner = document.getElementById("cookieBanner");
if (!localStorage.getItem("madrina_cookies")) {
  cookieBanner?.classList.add("is-visible");
}
document.getElementById("acceptCookies")?.addEventListener("click", () => {
  localStorage.setItem("madrina_cookies", "accepted");
  cookieBanner?.classList.remove("is-visible");
});
document.getElementById("declineCookies")?.addEventListener("click", () => {
  localStorage.setItem("madrina_cookies", "declined");
  cookieBanner?.classList.remove("is-visible");
});

// 12. Barre de progression, retour en haut & animation scroll canvas optimisée
const progressBar = document.getElementById("progressBar");
const backToTop = document.getElementById("backToTop");
const stageWrapper = document.getElementById("scroll-experience");
const canvas = document.getElementById("dishCanvas");
const ctx = canvas?.getContext("2d", { alpha: false });
const stageBgBlur = document.getElementById("stageBgBlur");
const preloadStatus = document.getElementById("preloadStatus");

const stageTag = document.getElementById("stageTag");
const stageTitle = document.getElementById("stageTitle");
const stageDesc = document.getElementById("stageDesc");
const sideTag = document.getElementById("sideTag");
const sideTitle = document.getElementById("sideTitle");
const sideDesc = document.getElementById("sideDesc");
const stepPills = Array.from(document.querySelectorAll(".step-pill"));

const steps = [
  { max: 0.25, at: 0.05, tag: "01 · L'ambiance", title: "Bienvenue à La Madrina", desc: "Coin italien cosy au cœur de Nouasseur, Casablanca · Ouvert 12h00–23h30." },
  { max: 0.55, at: 0.38, tag: "02 · Pizzas", title: "Pizzas Maison (35 à 80 DH)", desc: "Margherita, 4 Fromaggi, Tartufo ou Burrata fraîche sur pâte soignée." },
  { max: 0.80, at: 0.66, tag: "03 · Antipasti & Risotto", title: "Entrées, Panuozzo & Risotti", desc: "Salade Burrata, bruschettas, panuozzo garnis et risottos à la truffe ou Maré." },
  { max: 1.01, at: 0.90, tag: "04 · Pâtes & Desserts", title: "Pâtes, Plats Chauds & Tiramisu", desc: "Penne, linguini, tagliatelles, pavé de saumon et desserts gourmands." }
];

const TOTAL_FRAMES = 396;
const images = new Array(TOTAL_FRAMES).fill(null);
const loadedFlags = new Array(TOTAL_FRAMES).fill(false);
let loadedCount = 0;
let currentFrameIndex = -1;
let lastBgSrc = "";
let rafId = null;

function getFramePath(index) {
  const num = String(index + 1).padStart(4, "0");
  return `frame_${num}.webp`;
}

function loadFrame(index, highPriority = false) {
  if (index < 0 || index >= TOTAL_FRAMES || images[index]) return Promise.resolve();

  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = "async";
    if (highPriority && "fetchPriority" in img) {
      img.fetchPriority = "high";
    }
    img.onload = async () => {
      if (typeof img.decode === "function") {
        try { await img.decode(); } catch {}
      }
      loadedFlags[index] = true;
      loadedCount += 1;
      if (preloadStatus && (loadedCount % 12 === 0 || loadedCount === TOTAL_FRAMES)) {
        preloadStatus.textContent = `Images prêtes : ${loadedCount} / ${TOTAL_FRAMES}`;
      }
      if (index === currentFrameIndex) {
        drawFrame(index);
      }
      resolve();
    };
    img.onerror = () => resolve();
    img.src = getFramePath(index);
    images[index] = img;
  });
}

async function preloadFramesGradually() {
  await loadFrame(0, true);
  drawFrame(0);
  hideLoader();

  const BATCH_SIZE = 16;
  for (let start = 1; start < TOTAL_FRAMES; start += BATCH_SIZE) {
    const batch = [];
    for (let i = start; i < Math.min(start + BATCH_SIZE, TOTAL_FRAMES); i++) {
      batch.push(loadFrame(i, false));
    }
    await Promise.all(batch);
    await new Promise((r) => setTimeout(r, 25));
  }
}

function findNearestLoadedFrame(targetIndex) {
  if (loadedFlags[targetIndex] && images[targetIndex]?.complete) return targetIndex;
  for (let offset = 1; offset < 25; offset++) {
    const before = targetIndex - offset;
    if (before >= 0 && loadedFlags[before] && images[before]?.complete) return before;
    const after = targetIndex + offset;
    if (after < TOTAL_FRAMES && loadedFlags[after] && images[after]?.complete) return after;
  }
  return 0;
}

function drawFrame(index) {
  if (!ctx || !canvas) return;
  const safeIndex = findNearestLoadedFrame(index);
  const img = images[safeIndex];
  if (img && img.complete && img.naturalWidth > 0) {
    if (canvas.width !== img.naturalWidth || canvas.height !== img.naturalHeight) {
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
    }
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    if (stageBgBlur && img.src !== lastBgSrc) {
      lastBgSrc = img.src;
      stageBgBlur.style.backgroundImage = `url("${img.src}")`;
    }
  }
}

function setStepTexts(step) {
  [stageTag, sideTag].forEach((el) => {
    if (el && el.textContent !== step.tag) el.textContent = step.tag;
  });
  [stageTitle, sideTitle].forEach((el) => {
    if (el && el.textContent !== step.title) el.textContent = step.title;
  });
  [stageDesc, sideDesc].forEach((el) => {
    if (el && el.textContent !== step.desc) el.textContent = step.desc;
  });
}

function updateScrollUI() {
  rafId = null;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pageProgress = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;

  if (progressBar) progressBar.style.width = `${pageProgress * 100}%`;
  if (backToTop) backToTop.classList.toggle("is-visible", window.scrollY > 400);

  if (stageWrapper) {
    const rect = stageWrapper.getBoundingClientRect();
    const scrollable = stageWrapper.offsetHeight - window.innerHeight;
    const raw = scrollable > 0 ? (-rect.top) / scrollable : 0;
    const stageProgress = Math.min(Math.max(raw, 0), 1);

    const frameIdx = Math.min(
      TOTAL_FRAMES - 1,
      Math.max(0, Math.floor(stageProgress * (TOTAL_FRAMES - 1)))
    );

    if (frameIdx !== currentFrameIndex) {
      currentFrameIndex = frameIdx;
      loadFrame(frameIdx, true);
      drawFrame(frameIdx);
    }

    const activeIdx = steps.findIndex((s) => stageProgress <= s.max);
    const stepIndex = activeIdx === -1 ? steps.length - 1 : activeIdx;
    setStepTexts(steps[stepIndex]);

    stepPills.forEach((pill, i) => {
      pill.classList.toggle("is-active", i === stepIndex);
    });
  }
}

stepPills.forEach((pill, idx) => {
  pill.addEventListener("click", () => {
    if (!stageWrapper) return;
    const scrollable = stageWrapper.offsetHeight - window.innerHeight;
    const targetTop = stageWrapper.offsetTop + scrollable * (steps[idx]?.at ?? 0);
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  });
});

function scheduleScrollUpdate() {
  if (!rafId) {
    rafId = requestAnimationFrame(updateScrollUI);
  }
}

window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
window.addEventListener("resize", scheduleScrollUpdate);
backToTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

preloadFramesGradually().then(updateScrollUI);