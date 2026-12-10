const updatedEl = document.getElementById("lastUpdated");
if (updatedEl) {
  updatedEl.textContent = new Date().toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });
}

// Thème clair par défaut (#FDEFD6 / #731328 / #FEC40B)
const htmlEl = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("madrina_theme") || "light";
htmlEl.setAttribute("data-theme", savedTheme);

themeToggle?.addEventListener("click", () => {
  const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
  htmlEl.setAttribute("data-theme", next);
  localStorage.setItem("madrina_theme", next);
});

// Menu mobile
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

// Impression carte
document.getElementById("printMenuBtn")?.addEventListener("click", () => {
  window.print();
});

// Filtrage carte + état vide utile
const searchInput = document.getElementById("menuSearch");
const clearSearch = document.getElementById("clearSearch");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");
const emptyMenuState = document.getElementById("emptyMenuState");
const categoryBlocks = Array.from(document.querySelectorAll(".menu-category-block"));
const catButtons = Array.from(document.querySelectorAll(".cat-btn"));
let activeCategory = "all";

function filterDishes() {
  const q = (searchInput?.value || "").trim().toLowerCase();
  let totalVisible = 0;

  categoryBlocks.forEach((block) => {
    const matchesCat = activeCategory === "all" || block.dataset.cat === activeCategory;
    if (!matchesCat) {
      block.classList.add("is-hidden");
      return;
    }

    const cards = Array.from(block.querySelectorAll(".dish-card"));
    let visibleInBlock = 0;

    cards.forEach((card) => {
      const hay = `${card.dataset.name || ""} ${card.textContent || ""}`.toLowerCase();
      const match = !q || hay.includes(q);
      card.style.display = match ? "" : "none";
      if (match) {
        visibleInBlock += 1;
        totalVisible += 1;
      }
    });

    block.classList.toggle("is-hidden", visibleInBlock === 0);
  });

  emptyMenuState?.classList.toggle("is-visible", totalVisible === 0);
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
resetFiltersBtn?.addEventListener("click", () => {
  if (searchInput) searchInput.value = "";
  activeCategory = "all";
  catButtons.forEach((b) => b.classList.toggle("is-active", b.dataset.cat === "all"));
  filterDishes();
});

// Boutons copier
document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const target = document.querySelector(btn.getAttribute("data-copy"));
    if (!target) return;
    try {
      await navigator.clipboard.writeText(target.textContent.trim());
      const prev = btn.textContent;
      btn.textContent = "Copié";
      setTimeout(() => (btn.textContent = prev), 1400);
    } catch {
      btn.textContent = "Copie impossible";
    }
  });
});

// Formulaire avec bouton grisé expliqué pendant traitement
const bookingForm = document.getElementById("bookingForm");
const submitBtn = document.getElementById("submitBtn");
const formError = document.getElementById("formError");
const formSuccess = document.getElementById("formSuccess");

bookingForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  formError.textContent = "";
  formSuccess.textContent = "";

  const name = document.getElementById("clientName").value.trim();
  const contact = document.getElementById("clientContact").value.trim();
  const accepted = document.getElementById("acceptLegal").checked;

  if (name.length < 2) {
    formError.textContent = "Veuillez saisir votre nom (au moins 2 caractères).";
    return;
  }
  if (contact.length < 5) {
    formError.textContent = "Veuillez saisir un téléphone ou une adresse e-mail valide.";
    return;
  }
  if (!accepted) {
    formError.textContent = "Veuillez cocher l'acceptation des conditions et de la confidentialité.";
    return;
  }

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Enregistrement en cours… (bouton désactivé)";
  }

  setTimeout(() => {
    formSuccess.textContent = `Demande préparée pour ${name} (${contact}).`;
    bookingForm.reset();
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = "Envoyer la demande";
    }
  }, 500);
});

// Cookies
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

// Scroll Canvas : n'affiche jamais l'image 0 si l'image demandée n'est pas encore chargée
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
  { max: 0.25, at: 0.05, tag: "01 · L'ambiance", title: "Bienvenue à La Madrina", desc: "Nouasseur, Casablanca · Ouvert tous les jours de 12h00 à 23h30." },
  { max: 0.55, at: 0.38, tag: "02 · Pizzas", title: "Pizzas de la Carte (35 à 80 DH)", desc: "Margherita, 4 Fromaggi, Tartufo, Burrata et créations maison." },
  { max: 0.80, at: 0.66, tag: "03 · Antipasti & Risotto", title: "Entrées, Panuozzo & Risotti", desc: "Bruschettas, salades, panuozzo et risottos à la truffe ou Maré." },
  { max: 1.01, at: 0.90, tag: "04 · Pâtes & Desserts", title: "Pâtes, Plats Chauds & Desserts", desc: "Spaghetti, linguini, tagliatelles, plats chauds et desserts." }
];

const TOTAL_FRAMES = 396;
const images = new Array(TOTAL_FRAMES).fill(null);
const loadedFlags = new Array(TOTAL_FRAMES).fill(false);
let loadedCount = 0;
let targetFrameIndex = 0;
let lastDrawnIndex = -1;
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
    if (highPriority && "fetchPriority" in img) img.fetchPriority = "high";
    img.onload = async () => {
      if (typeof img.decode === "function") {
        try { await img.decode(); } catch {}
      }
      loadedFlags[index] = true;
      loadedCount += 1;
      if (preloadStatus && (loadedCount % 12 === 0 || loadedCount === TOTAL_FRAMES)) {
        preloadStatus.textContent = `Chargement progressif : ${loadedCount} / ${TOTAL_FRAMES} images`;
      }
      if (index === targetFrameIndex || (lastDrawnIndex === -1 && index === 0)) {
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

function resolveFrameToDraw(desiredIndex) {
  // Si l'image souhaitée est prête, on l'affiche directement
  if (loadedFlags[desiredIndex] && images[desiredIndex]?.complete && images[desiredIndex]?.naturalWidth > 0) {
    return desiredIndex;
  }
  // Sinon, on cherche une image déjà chargée proche de desiredIndex (sans jamais forcer 0 si on est plus loin)
  for (let offset = 1; offset <= 15; offset++) {
    const earlier = desiredIndex - offset;
    if (earlier >= 0 && loadedFlags[earlier] && images[earlier]?.complete && images[earlier]?.naturalWidth > 0) {
      return earlier;
    }
    const later = desiredIndex + offset;
    if (later < TOTAL_FRAMES && loadedFlags[later] && images[later]?.complete && images[later]?.naturalWidth > 0) {
      return later;
    }
  }
  // Tant que rien n'est prêt autour, on garde l'image déjà affichée (attente douce)
  return lastDrawnIndex;
}

function drawFrame(desiredIndex) {
  if (!ctx || !canvas) return;
  const indexToDraw = resolveFrameToDraw(desiredIndex);
  if (indexToDraw < 0) return;

  const img = images[indexToDraw];
  if (img && img.complete && img.naturalWidth > 0) {
    if (canvas.width !== img.naturalWidth || canvas.height !== img.naturalHeight) {
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
    }
    if (indexToDraw !== lastDrawnIndex) {
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      lastDrawnIndex = indexToDraw;
      if (stageBgBlur && img.src !== lastBgSrc) {
        lastBgSrc = img.src;
        stageBgBlur.style.backgroundImage = `url("${img.src}")`;
      }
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

    if (frameIdx !== targetFrameIndex) {
      targetFrameIndex = frameIdx;
      loadFrame(frameIdx, true);
    }
    drawFrame(targetFrameIndex);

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