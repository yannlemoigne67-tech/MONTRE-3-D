// 1. Chargement initial & date de mise à jour
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) loader.classList.add("is-hidden");
});

const updatedEl = document.getElementById("lastUpdated");
if (updatedEl) {
  updatedEl.textContent = new Date().toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });
}

// 2. Dark mode / Light mode
const htmlEl = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("madrina_theme");
if (savedTheme) htmlEl.setAttribute("data-theme", savedTheme);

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

// 5. Recherche sur la carte
const searchInput = document.getElementById("menuSearch");
const clearSearch = document.getElementById("clearSearch");
const dishCards = Array.from(document.querySelectorAll(".dish-card"));

function filterDishes() {
  const q = (searchInput?.value || "").trim().toLowerCase();
  dishCards.forEach((card) => {
    const hay = `${card.dataset.name || ""} ${card.textContent || ""}`.toLowerCase();
    card.style.display = hay.includes(q) ? "" : "none";
  });
}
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

// 12. Barre de progression, retour en haut & animation scroll canvas
const progressBar = document.getElementById("progressBar");
const backToTop = document.getElementById("backToTop");
const stageWrapper = document.getElementById("scroll-experience");
const canvas = document.getElementById("dishCanvas");
const ctx = canvas?.getContext("2d");

const stageTag = document.getElementById("stageTag");
const stageTitle = document.getElementById("stageTitle");
const stageDesc = document.getElementById("stageDesc");

const steps = [
  { max: 0.25, tag: "01 · Le lieu", title: "Bienvenue à La Madrina", desc: "Salle chaleureuse et dressage soigné à Casablanca." },
  { max: 0.55, tag: "02 · Pizza", title: "Pizza Burrata & Roquette", desc: "Pâte dorée, burrata fondante et touches d'herbes fraîches." },
  { max: 0.80, tag: "03 · Entrée", title: "Salade Bresaola & Mozzarella", desc: "Tranches fines, perles de mozzarella et balsamique." },
  { max: 1.01, tag: "04 · Pâtes", title: "Penne au Pesto & Pistache", desc: "Saveurs italiennes équilibrées jusqu'à la dernière bouchée." }
];

// Images à la racine du site : frame_0001.webp → frame_0396.webp
const TOTAL_FRAMES = 396;
const images = [];

function getFramePath(index) {
  const num = String(index + 1).padStart(4, "0");
  return `frame_${num}.webp`;
}

for (let i = 0; i < TOTAL_FRAMES; i++) {
  const img = new Image();
  img.src = getFramePath(i);
  images.push(img);
}

let currentFrameIndex = -1;

const stageBgBlur = document.getElementById("stageBgBlur");

function drawFrame(index) {
  if (!ctx || !canvas) return;
  const img = images[index];
  if (img && img.complete && img.naturalWidth > 0) {
    // Résolution native des images pour une netteté maximale
    if (canvas.width !== img.naturalWidth || canvas.height !== img.naturalHeight) {
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
    }
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    // Fond flouté (ambiance) sur les côtés, surtout visible sur PC
    if (stageBgBlur) stageBgBlur.style.backgroundImage = `url("${img.src}")`;
  }
}

function updateScrollUI() {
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
      Math.max(0, Math.floor(stageProgress * TOTAL_FRAMES))
    );

    if (frameIdx !== currentFrameIndex) {
      currentFrameIndex = frameIdx;
      drawFrame(frameIdx);
    }

    const activeStep = steps.find((s) => stageProgress <= s.max) || steps[steps.length - 1];
    if (stageTag && stageTag.textContent !== activeStep.tag) stageTag.textContent = activeStep.tag;
    if (stageTitle && stageTitle.textContent !== activeStep.title) stageTitle.textContent = activeStep.title;
    if (stageDesc && stageDesc.textContent !== activeStep.desc) stageDesc.textContent = activeStep.desc;
  }
}

images[0].addEventListener("load", () => drawFrame(0));
window.addEventListener("scroll", () => requestAnimationFrame(updateScrollUI), { passive: true });
window.addEventListener("resize", updateScrollUI);
updateScrollUI();

backToTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
