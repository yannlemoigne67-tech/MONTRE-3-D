/* La Carte — classeur interactif (desktop : feuilles qui se tournent ; mobile : une page à la fois)
   ─────────────────────────────────────────────────────────────────────────────
   AJOUTER TES PHOTOS
   1. Mets tes images dans le dossier de ton site (ou plats/) et vérifie le chemin exact
   2. Déclare-les ci-dessous :
      • CATEGORY_PHOTOS : grande photo sur la page de gauche d'une catégorie
        (plusieurs photos = une par page de la catégorie, dans l'ordre)
      • DISH_PHOTOS : petite vignette à côté d'un plat (clic = photo en grand)
      La clé doit être exactement le nom du plat tel qu'il est écrit dans la carte.
   Sans photo, la page affiche un joli panneau bordeaux avec le nom de la catégorie.
*/
(() => {
  "use strict";

  const root = document.getElementById("carte");
  if (!root) return;

  const CATEGORY_PHOTOS = {
    sommaire: ["hero-salle.jpg"],
    // bruschettas: ["plats/bruschettas.jpg"],
    antipasti: ["Capture d'écran 2026-12-14 185346.jpg"],
    panuozzo: ["Capture d'écran 2026-12-14 192622.jpg"],
    // risotto: ["..."], // en attente de ton prochain message
    // pizzas: ["..."],  // en attente de ton prochain message
    "plats-chauds": ["Capture d'écran 2026-12-12 203920_2.jpg"],
    // pates: ["..."],   // en attente de ton prochain message
    // boissons: ["plats/boissons.jpg"],
    desserts: ["Capture d'écran 2026-12-14 192128.jpg"],
  };

  const DISH_PHOTOS = {
    // "Salade Burrata": "Capture d'écran 2026-12-14 185346.jpg",
    // "Poulet Parmigiana": "Capture d'écran 2026-12-12 203920_2.jpg",
    // "Tiramisu": "Capture d'écran 2026-12-14 192128.jpg",
  };

  const MENU = [{"id": "bruschettas", "title": "Bruschettas", "items": [{"n": "Tomate, Mozza, Pesto", "p": "25 DH", "d": "Pain grillé doré garni de tomates, mozzarella fondante et pesto."}, {"n": "Trio", "p": "50 DH", "d": "Assortiment bruschetta : thon, légumes grillés et jambon."}, {"n": "Salmone", "p": "40 DH", "d": "Bruschetta garnie au saumon pour une entrée fraîche."}]}, {"id": "antipasti", "title": "Antipasti", "items": [{"n": "Cannelloni Ricotta et Épinards (2 pcs)", "p": "30 DH", "d": "Sauce blanche, ricotta, épinards et parmesan."}, {"n": "Cannelloni Bolognaise (2 pcs)", "p": "35 DH", "d": "Sauce tomate, viande hachée, mozzarella et parmesan."}, {"n": "Caesar Poulet", "p": "50 DH", "d": "Salade, croûtons, poulet, anchois, œufs de caille, parmesan et sauce césar."}, {"n": "Caesar Gambas", "p": "55 DH", "d": "Salade, croûtons, gambas, anchois, œufs de caille, parmesan et sauce césar."}, {"n": "La Madrina", "p": "55 DH", "d": "Trio de quinoa, avocat, mangue, gambas, parmesan, roquette, tomate cerise, vinaigrette mangue et crème balsamique."}, {"n": "Salade Burrata", "p": "75 DH", "d": "Salade verte, burrata, poivrons grillés, aubergine, courgette, tomates séchées, noix, champignons, roquette, pesto et crème balsamique."}, {"n": "Caprese", "p": "50 DH", "d": "Mozzarella fraîche, tomate, stracciatella, anchois, pignons de pin et sauce pesto."}, {"n": "La Toscane", "p": "40 DH", "d": "Salade, tomate, aubergine, courgettes, poivrons, champignons, mozzarella, oignons et pesto. Servi avec salade maison."}]}, {"id": "panuozzo", "title": "Panuozzo", "items": [{"n": "Panuozzo Viande Hachée", "p": "55 DH", "d": "Tomate, légumes grillés, champignons, cheddar et sauce maison."}, {"n": "Panuozzo Pollo", "p": "55 DH", "d": "Tomate, légumes grillés, champignons, cheddar et sauce maison."}, {"n": "Panuozzo Jambon", "p": "50 DH", "d": "Charcuterie de volaille, fromage emmental, épinards, fromage blanc, roquette et sauce aïoli."}, {"n": "Panuozzo Tono", "p": "55 DH", "d": "Tomate, poivrons, oignons, olive noire, fromage blanc et sauce pesto."}, {"n": "Panuozzo Primavera", "p": "45 DH", "d": "Tomate, aubergine, courgette, mozzarella, roquette et sauce pesto."}]}, {"id": "risotto", "title": "Risotto", "items": [{"n": "Risotto À la Truffe", "p": "65 DH", "d": "Sauce crème champignons, parmesan, crème de truffe et tomate cerise."}, {"n": "Risotto Pollo", "p": "70 DH", "d": "Crème parmesan, poulet, champignons et ciboulette."}, {"n": "Risotto Maré", "p": "80 DH", "d": "Sauce rosée gambas, calamars, moules, parmesan et roquette."}, {"n": "Risotto Salmone", "p": "75 DH", "d": "Sauce rosée, saumon fumé, parmesan et aneth."}]}, {"id": "pizzas", "title": "Pizzas", "items": [{"n": "Pizza Margherita", "p": "35 DH", "d": "Sauce tomate, mozzarelle et pesto."}, {"n": "Pizza Caprese", "p": "60 DH", "d": "Sauce tomate, mozzarelle, stracciatella, parmesan, pignons de pin et tomate cerise."}, {"n": "Pizza 4 Fromaggi", "p": "65 DH", "d": "Sauce blanche, mozzarelle, parmesan, ricotta et bleu."}, {"n": "Pizza Burrata", "p": "80 DH", "d": "Sauce tomate, mozzarelle, burrata, roquette, tomate cerise, pesto et crème balsamique."}, {"n": "Pizza Verdura", "p": "50 DH", "d": "Sauce tomate, mozzarelle, courgette, aubergine, tomate cerise, épinard, roquette et pesto."}, {"n": "Pizza Regina", "p": "55 DH", "d": "Sauce tomate, mozzarelle, jambon, champignons et sauce pesto."}, {"n": "Pizza La Madrina", "p": "65 DH", "d": "Sauce blanche, mozzarelle, gorgonzola, épinards, champignons et pignons de pin."}, {"n": "Pizza Greck", "p": "65 DH", "d": "Sauce tomate, mozzarelle, fromage feta, tomates séchées, épinards et champignons."}, {"n": "Pizza Pollo", "p": "60 DH", "d": "Sauce blanche, mozzarelle, blanc de poulet, champignons, oignons et tomate cerise."}, {"n": "Pizza Peppéroni", "p": "65 DH", "d": "Sauce blanche, mozzarelle, peppéroni, champignons, ricotta et sauce crème balsamique."}, {"n": "Pizza Carnivora", "p": "60 DH", "d": "Sauce tomate, mozzarelle, viande hachée, champignons, oignons et tomate cerise."}, {"n": "Pizza Tonato", "p": "55 DH", "d": "Sauce tomate, mozzarelle, thon, oignons, olive noire et pesto."}, {"n": "Pizza Marinara", "p": "70 DH", "d": "Sauce tomate, mozzarelle, gambas, calamars, moules et pesto."}, {"n": "Pizza Salmone", "p": "75 DH", "d": "Sauce blanche, mozzarelle, saumon fumé et tomate cerise."}, {"n": "Pizza Tartufo", "p": "65 DH", "d": "Sauce blanche, mozzarelle, crème de truffe, champignons et roquette."}]}, {"id": "plats-chauds", "title": "Plats Chauds", "items": [{"n": "Émincé de Poulet à l'Ancienne", "p": "69 DH", "d": "Servi avec garnitures."}, {"n": "Poulet Parmigiana", "p": "79 DH", "d": "Servi avec garnitures."}, {"n": "Émincé de Bœuf", "p": "89 DH", "d": "Servi avec garnitures."}, {"n": "Pavé de Saumon", "p": "99 DH", "d": "Servi avec garnitures."}]}, {"id": "pates", "title": "Pâtes", "items": [{"n": "Spaghetti Bolognaise", "p": "60 DH", "d": "Sauce tomate, viande hachée, parmesan et basilic."}, {"n": "Spaghetti Aglio", "p": "45 DH", "d": "Légumes grillés, huile d'olive, ail, parmesan et basilic."}, {"n": "Penne Carbonara", "p": "55 DH", "d": "Sauce blanche, jambon, champignons, épinards et parmesan."}, {"n": "Rigatoni Pesto Bacon", "p": "60 DH", "d": "Sauce crème pesto, bacon de bœuf, croûtons, parmesan et ciboulette."}, {"n": "Penne Pollo", "p": "55 DH", "d": "Sauce crème champignons, poulet, parmesan et noix de muscade."}, {"n": "Penne Pesto Gambas", "p": "65 DH", "d": "Sauce crème pesto, gambas et parmesan."}, {"n": "Rigatoni Quatro Fromaggi à la Truffe", "p": "70 DH", "d": "Sauce blanche, crème de truffe, gorgonzola, gruyère, parmesan et bleu."}, {"n": "Tagliatelles La Madrina", "p": "65 DH", "d": "Sauce blanche, ricotta, épinards, fromage bleu et pignons de pin."}, {"n": "Linguini Scampi & Salmon", "p": "85 DH", "d": "Sauce blanche, gambas, saumon fumé, épinards, ail et ciboulette."}, {"n": "Spaghetti à l'Encre de Seiche aux Gambas", "p": "70 DH", "d": "Gambas, dés de tomates, huile d'olive, ail, parmesan et ciboulette."}, {"n": "Linguini Frutti Mare", "p": "75 DH", "d": "Sauce blanche, gambas, calamars, moules et parmesan."}, {"n": "Tagliatelles Gamberretti", "p": "65 DH", "d": "Sauce tomate, gambas, parmesan, persil, ciboulette et ail."}, {"n": "Linguini Salmone", "p": "75 DH", "d": "Sauce rosée, saumon fumé, épinards et parmesan."}, {"n": "Fusilli Thon", "p": "55 DH", "d": "Sauce tomate, thon, olive noire et parmesan."}]}, {"id": "boissons", "title": "Jus & Boissons", "items": [{"n": "Limoncello", "p": "23 DH", "d": "Citron, menthe, miel, cassonade et eau minérale."}, {"n": "Zenzero", "p": "25 DH", "d": "Gingembre, citron et miel."}, {"n": "Vitamines A C E", "p": "30 DH", "d": "Orange, citron et carotte."}, {"n": "Jus d'Orange", "p": "18 DH", "d": "Jus d'orange frais."}, {"n": "Jus de Carotte", "p": "18 DH", "d": "Jus de carotte."}, {"n": "Jus de Fruit", "p": "~20 DH", "d": "Jus de fruit."}, {"n": "Sodas · Orangina · Café Espresso", "p": "12–16 DH", "d": "Sodas (15 DH), Orangina (16 DH), Oulmes & Sidi Ali 50cl (12 DH), Café espresso (15 DH)."}]}, {"id": "desserts", "title": "Desserts", "items": [{"n": "Panna Cotta", "p": "25 DH", "d": "Dessert italien crémeux."}, {"n": "Tiramisu", "p": "30 DH", "d": "Tiramisu classique."}, {"n": "Fondant au Chocolat", "p": "40 DH", "d": "Servi avec une boule vanille."}, {"n": "Tarte Fine aux Pommes", "p": "40 DH", "d": "Servie avec une boule vanille."}, {"n": "Tiramisu Crumble Nutella", "p": "~35 DH", "d": "Tiramisu avec crumble et Nutella."}]}];
  const PER_PAGE = 5; // plats par page

  /* ───────── Outils ───────── */
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const firstNum = (p) => { const m = /\d+/.exec(p); return m ? Number(m[0]) : null; };
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = () => matchMedia("(max-width: 860px)").matches;
  const clamp = (v, a, b) => Math.min(Math.max(v, a), b);

  /* ───────── Pages (une "double page" = gauche + droite) ───────── */
  const spreads = [{ kind: "toc", id: "sommaire", label: "Sommaire" }];
  MENU.forEach((cat) => {
    const pages = Math.ceil(cat.items.length / PER_PAGE);
    const per = Math.ceil(cat.items.length / pages);
    for (let p = 0; p < pages; p++) {
      spreads.push({ kind: "cat", id: cat.id, label: cat.title, cat, page: p, pages, items: cat.items.slice(p * per, (p + 1) * per) });
    }
  });
  const n = spreads.length;
  const firstOf = {};
  spreads.forEach((s, i) => { if (!(s.id in firstOf)) firstOf[s.id] = i; });

  function rangeText(cat) {
    const nums = cat.items.map((i) => firstNum(i.p)).filter((v) => v != null);
    const lo = Math.min(...nums), hi = Math.max(...nums);
    return `${cat.items.length} propositions · ${lo === hi ? lo : `${lo} à ${hi}`} DH`;
  }

  function photoHTML(src, label) {
    if (!src) return `<div class="pg-photo is-empty" data-label="${esc(label)}"></div>`;
    return `<div class="pg-photo" data-label="${esc(label)}"><img src="${esc(src)}" alt="${esc(label)}" loading="lazy" decoding="async" onerror="this.parentNode.classList.add('is-empty');this.remove()"></div>`;
  }

  function leftHTML(s, i) {
    let src, title, sub, eyebrow;
    if (s.kind === "toc") {
      src = (CATEGORY_PHOTOS.sommaire || [])[0];
      title = "La Carte";
      sub = "Cuisine italienne · Nouasseur, Casablanca";
      eyebrow = "La Madrina";
    } else {
      const list = CATEGORY_PHOTOS[s.id] || [];
      src = list.length ? list[s.page % list.length] : null;
      title = s.label;
      sub = rangeText(s.cat);
      eyebrow = s.pages > 1 ? `Page ${s.page + 1} sur ${s.pages}` : "La Madrina";
    }
    return `<div class="pg-in">${photoHTML(src, title)}<div class="pg-cap"><p class="pg-eyebrow">${esc(eyebrow)}</p><h3 class="pg-title">${esc(title)}</h3><p class="pg-sub">${esc(sub)}</p></div></div><span class="folio folio-l">${i ? 2 * i : ""}</span>`;
  }

  function itemHTML(it) {
    const src = DISH_PHOTOS[it.n];
    const thumb = src
      ? `<button type="button" class="bk-thumb" data-zoom="${esc(src)}" data-name="${esc(it.n)}" data-price="${esc(it.p)}" data-desc="${esc(it.d)}" aria-label="Voir la photo : ${esc(it.n)}"><img src="${esc(src)}" alt="" loading="lazy" onerror="this.closest('.bk-thumb').remove()"></button>`
      : "";
    return `<li class="bk-item" data-item data-s="${esc(norm(it.n + " " + it.d))}">${thumb}<div class="bk-body"><div class="bk-row"><h4>${esc(it.n)}</h4><span class="leader" aria-hidden="true"></span><span class="price">${esc(it.p)}</span></div><p>${esc(it.d)}</p></div></li>`;
  }

  function rightHTML(s, i) {
    let inner;
    if (s.kind === "toc") {
      inner = `<p class="bk-eyebrow">Sommaire</p><ol class="bk-toc">${MENU.map((c) => `<li><button type="button" data-goto="${firstOf[c.id]}"><span class="t-name">${esc(c.title)}</span><span class="leader" aria-hidden="true"></span><span class="t-pn">${2 * firstOf[c.id] + 1}</span></button></li>`).join("")}</ol><p class="bk-note">Touchez un onglet ou tournez les pages pour feuilleter la carte.</p>`;
    } else {
      inner = `<p class="bk-eyebrow">${esc(s.label)}${s.pages > 1 ? ` · ${s.page + 1}/${s.pages}` : ""}</p><ul class="bk-list">${s.items.map(itemHTML).join("")}</ul>`;
    }
    return `<div class="pg-in bk-right">${inner}</div><span class="folio folio-r">${2 * i + 1}</span>`;
  }

  spreads.forEach((s, i) => { s.left = leftHTML(s, i); s.right = rightHTML(s, i); });

  /* ───────── DOM ───────── */
  const tabs = [{ id: "sommaire", label: "Sommaire", to: 0 }, ...MENU.map((c) => ({ id: c.id, label: c.title, to: firstOf[c.id] }))];
  let leavesHTML = "";
  for (let k = 0; k < n - 1; k++) {
    leavesHTML += `<div class="leaf" data-k="${k}"><div class="pg r face front">${spreads[k].right}</div><div class="pg l face back">${spreads[k + 1].left}</div></div>`;
  }

  root.innerHTML = `
    <div class="binder-wrap">
      <nav class="bk-tabs" aria-label="Catégories de la carte">
        ${tabs.map((t) => `<button type="button" class="bk-tab" data-goto="${t.to}" data-tab="${esc(t.id)}">${esc(t.label)}</button>`).join("")}
      </nav>
      <div class="binder-cover">
        <div class="book" id="book">
          <div class="pg l base-l">${spreads[0].left}</div>
          <div class="pg r base-r">${spreads[n - 1].right}</div>
          ${leavesHTML}
          <button type="button" class="turn-zone prev" data-turn="-1" aria-label="Page précédente"></button>
          <button type="button" class="turn-zone next" data-turn="1" aria-label="Page suivante"></button>
        </div>
        <div class="rings" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
        <div class="m-binder" id="mBinder">
          ${spreads.map((s, i) => `<section class="m-spread" data-i="${i}">${s.left}${s.right}</section>`).join("")}
        </div>
      </div>
      <div class="bk-controls">
        <button type="button" class="bk-btn" data-turn="-1" aria-label="Page précédente">←</button>
        <span class="bk-count" id="bkCount" aria-live="polite"></span>
        <button type="button" class="bk-btn" data-turn="1" aria-label="Page suivante">→</button>
      </div>
      <p class="bk-empty" id="carteEmpty" role="status"></p>
    </div>`;

  const book = root.querySelector("#book");
  const mBinder = root.querySelector("#mBinder");
  const leaves = Array.from(root.querySelectorAll(".leaf"));
  const panels = Array.from(root.querySelectorAll(".m-spread"));
  const tabEls = Array.from(root.querySelectorAll(".bk-tab"));
  const tabNav = root.querySelector(".bk-tabs");
  const count = root.querySelector("#bkCount");
  const turnBtns = Array.from(root.querySelectorAll("[data-turn]"));

  leaves.forEach((el, k) => { el.style.zIndex = String(100 - k); });

  /* ───────── Navigation ───────── */
  let cur = 0;

  function apply(prev) {
    const dir = cur > prev ? 1 : -1;

    leaves.forEach((el, k) => {
      const flipped = k < cur;
      const was = k < prev;
      if (flipped !== was) {
        const step = flipped ? k - prev : prev - 1 - k;
        el.style.setProperty("--d", `${Math.min(step * 0.09, 0.7)}s`);
        el.style.zIndex = String(flipped ? 100 + k : 100 - k);
      }
      el.classList.toggle("is-flipped", flipped);
    });

    panels.forEach((p, i) => {
      const on = i === cur;
      const wasOn = p.classList.contains("is-active");
      p.classList.toggle("is-active", on);
      if (on && !wasOn && prev !== cur && !reduceMotion && isMobile() && p.animate) {
        p.animate(
          [{ opacity: 0, transform: `translateX(${dir * 28}px)` }, { opacity: 1, transform: "none" }],
          { duration: 240, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }
        );
      }
    });

    const id = spreads[cur].id;
    tabEls.forEach((t) => {
      const on = t.dataset.tab === id;
      if (on) t.setAttribute("aria-current", "true"); else t.removeAttribute("aria-current");
    });
    const activeTab = tabEls.find((t) => t.dataset.tab === id);
    if (activeTab && isMobile()) {
      tabNav.scrollTo({ left: activeTab.offsetLeft - (tabNav.clientWidth - activeTab.clientWidth) / 2, behavior: reduceMotion ? "auto" : "smooth" });
    }

    const s = spreads[cur];
    count.textContent = s.kind === "toc" ? "Sommaire" : `${s.label}${s.pages > 1 ? ` · ${s.page + 1}/${s.pages}` : ""}`;
    turnBtns.forEach((b) => {
      const t = Number(b.dataset.turn);
      b.disabled = (t < 0 && cur === 0) || (t > 0 && cur === n - 1);
    });
  }

  function go(i) {
    i = clamp(i, 0, n - 1);
    if (i === cur) return;
    const prev = cur;
    cur = i;
    apply(prev);
  }

  /* ───────── Événements ───────── */
  root.addEventListener("click", (e) => {
    const g = e.target.closest("[data-goto]");
    if (g) { go(Number(g.dataset.goto)); return; }
    const t = e.target.closest("[data-turn]");
    if (t) { go(cur + Number(t.dataset.turn)); return; }
    const z = e.target.closest("[data-zoom]");
    if (z) openZoom(z.dataset);
  });

  root.addEventListener("keydown", (e) => {
    if (e.target.closest("input, textarea")) return;
    if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); }
  });

  // Glisser pour tourner (souris et doigt)
  let sx = 0, sy = 0, tracking = false;
  [book, mBinder].forEach((el) => {
    el.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button, a, input")) return;
      tracking = true; sx = e.clientX; sy = e.clientY;
    });
    el.addEventListener("pointerup", (e) => {
      if (!tracking) return;
      tracking = false;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(cur + (dx < 0 ? 1 : -1));
    });
    el.addEventListener("pointercancel", () => { tracking = false; });
  });

  /* ───────── Photo d'un plat en grand ───────── */
  const dlg = document.createElement("dialog");
  dlg.className = "dish-dialog";
  dlg.setAttribute("aria-label", "Photo du plat");
  dlg.innerHTML = `<img alt=""><div class="dd-body"><div class="dd-row"><h3></h3><span class="price"></span></div><p></p></div><button type="button" class="btn-primary dd-close">Fermer</button>`;
  document.body.appendChild(dlg);
  dlg.querySelector(".dd-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

  function openZoom(d) {
    const img = dlg.querySelector("img");
    img.src = d.zoom; img.alt = d.name;
    dlg.querySelector("h3").textContent = d.name;
    dlg.querySelector(".price").textContent = d.price;
    dlg.querySelector("p").textContent = d.desc;
    if (typeof dlg.showModal === "function") dlg.showModal();
  }

  /* ───────── Recherche : saute à la bonne page et estompe le reste ───────── */
  const searchInput = document.getElementById("menuSearch");
  const clearSearch = document.getElementById("clearSearch");
  const emptyMsg = root.querySelector("#carteEmpty");
  const matches = (it, q) => norm(it.n + " " + it.d).includes(q);

  function runSearch() {
    const q = norm((searchInput?.value || "").trim());
    root.querySelectorAll("[data-item]").forEach((li) => li.classList.toggle("is-dim", !!q && !li.dataset.s.includes(q)));
    if (!q) { emptyMsg.textContent = ""; return; }
    const hit = spreads.findIndex((s) => s.items && s.items.some((it) => matches(it, q)));
    if (hit === -1) { emptyMsg.textContent = "Aucun plat ne correspond à cette recherche."; return; }
    emptyMsg.textContent = "";
    const s = spreads[cur];
    if (!(s.items && s.items.some((it) => matches(it, q)))) go(hit);
  }
  searchInput?.addEventListener("input", runSearch);
  clearSearch?.addEventListener("click", () => { if (searchInput) searchInput.value = ""; runSearch(); });

  apply(0);
})();