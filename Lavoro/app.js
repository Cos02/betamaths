/* Formulario di Matematica — Logica principale dell'app */
(function () {
  "use strict";

  const DATA_STORE = {
    vociById: new Map(),
    vociList: [],
    errorFiles: []
  };

  // Funzione globale chiamata da ogni singolo file in data/voci/.../*.js
  window.FORMULARIO_VOCE = function (voce) {
    if (!voce || !voce.id) return;
    DATA_STORE.vociById.set(voce.id, voce);
    DATA_STORE.vociList.push(voce);
  };

  const INDEX = window.FORMULARIO_INDICE || { categorie: [], fileVoci: [] };
  const DIAGRAMS = window.FORMULARIO_DIAGRAMMI || {};

  // Stato preferiti e dimensione testo salvati in locale
  const FAV_KEY = "formulario_preferiti_v1";
  const SCALE_KEY = "formulario_scala_testo_v1";

  let favorites = loadFavorites();
  let textScale = loadScale();
  applyTextScale();

  // Riferimenti DOM
  const viewLoading = document.getElementById("view-loading");
  const loadingBar = document.getElementById("loading-bar");
  const loadingText = document.getElementById("loading-text");
  const viewContent = document.getElementById("view-content");
  const breadcrumbs = document.getElementById("breadcrumbs");
  const btnBack = document.getElementById("btn-back");
  const btnFavorites = document.getElementById("btn-favorites");
  const favBadge = document.getElementById("fav-badge");
  const searchInput = document.getElementById("search-input");
  const searchClear = document.getElementById("search-clear");
  const btnInstall = document.getElementById("btn-install");
  const offlineStatus = document.getElementById("offline-status");
  const offlineText = document.getElementById("offline-text");

  function loadFavorites() {
    try {
      const raw = localStorage.getItem(FAV_KEY);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch (_) {
      return new Set();
    }
  }

  function saveFavorites() {
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify(Array.from(favorites)));
    } catch (_) {}
    updateFavBadge();
  }

  function updateFavBadge() {
    const count = favorites.size;
    if (count > 0) {
      favBadge.textContent = String(count);
      favBadge.classList.remove("hidden");
    } else {
      favBadge.classList.add("hidden");
    }
  }

  function loadScale() {
    try {
      const val = parseFloat(localStorage.getItem(SCALE_KEY));
      if (val >= 0.85 && val <= 1.35) return val;
    } catch (_) {}
    return 1;
  }

  function applyTextScale() {
    document.documentElement.style.setProperty("--content-scale", String(textScale));
  }

  function changeTextScale(delta) {
    textScale = Math.min(1.35, Math.max(0.85, Math.round((textScale + delta) * 20) / 20));
    applyTextScale();
    try {
      localStorage.setItem(SCALE_KEY, String(textScale));
    } catch (_) {}
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderMathIn(el) {
    if (typeof window.renderMathInElement === "function") {
      try {
        window.renderMathInElement(el, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "\\[", right: "\\]", display: true },
            { left: "$", right: "$", display: false },
            { left: "\\(", right: "\\)", display: false }
          ],
          throwOnError: false,
          strict: false
        });
      } catch (err) {
        console.warn("Errore KaTeX:", err);
      }
    }
  }

  function renderDisplayFormula(container, latex) {
    if (!latex) return;
    if (typeof window.katex !== "undefined" && typeof window.katex.render === "function") {
      try {
        window.katex.render(latex, container, {
          displayMode: true,
          throwOnError: false,
          strict: false
        });
        return;
      } catch (err) {
        console.warn("Errore KaTeX display:", err);
      }
    }
    container.textContent = latex;
  }

  function getCategory(catId) {
    return INDEX.categorie.find((c) => c.id === catId) || null;
  }

  function getSubcategory(catId, subId) {
    const cat = getCategory(catId);
    if (!cat) return null;
    return (cat.sottocategorie || []).find((s) => s.id === subId) || null;
  }

  function getVociInSubcategory(catId, subId) {
    return DATA_STORE.vociList.filter((v) => v.categoria === catId && v.sottocategoria === subId);
  }

  function getVociInCategory(catId) {
    return DATA_STORE.vociList.filter((v) => v.categoria === catId);
  }

  // Caricamento modulare di ogni singolo file voce (funziona sia da doppio clic file:// sia da http://)
  function loadAllEntries() {
    const files = INDEX.fileVoci || [];
    if (files.length === 0) {
      return Promise.resolve();
    }

    let loaded = 0;
    const total = files.length;

    const tasks = files.map((filePath) => {
      return new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = filePath;
        script.async = true;
        script.onload = () => {
          loaded++;
          updateProgress(loaded, total);
          resolve();
        };
        script.onerror = () => {
          DATA_STORE.errorFiles.push(filePath);
          loaded++;
          updateProgress(loaded, total);
          resolve();
        };
        document.head.appendChild(script);
      });
    });

    return Promise.all(tasks).then(() => {
      // Manteniamo lo stesso ordine definito in indice.js (comodo per leggere in sequenza)
      const orderMap = new Map();
      files.forEach((f, idx) => {
        const idFromFile = f.split("/").pop().replace(/\.js$/i, "");
        orderMap.set(idFromFile, idx);
      });
      DATA_STORE.vociList.sort((a, b) => {
        const ia = orderMap.has(a.id) ? orderMap.get(a.id) : 99999;
        const ib = orderMap.has(b.id) ? orderMap.get(b.id) : 99999;
        return ia - ib;
      });
    });
  }

  function updateProgress(done, total) {
    const pct = Math.round((done / total) * 100);
    if (loadingBar) loadingBar.style.width = pct + "%";
    if (loadingText) loadingText.textContent = "Caricamento formule… " + done + " / " + total;
  }

  function setBreadcrumbs(items) {
    if (!items || items.length === 0) {
      breadcrumbs.classList.add("hidden");
      breadcrumbs.innerHTML = "";
      return;
    }
    breadcrumbs.classList.remove("hidden");
    breadcrumbs.innerHTML = items
      .map((item, idx) => {
        const isLast = idx === items.length - 1;
        if (isLast) {
          return `<span class="current">${escapeHtml(item.label)}</span>`;
        }
        return `<a href="${item.href}">${escapeHtml(item.label)}</a><span class="sep">›</span>`;
      })
      .join("");
  }

  function setBackTarget(href) {
    if (!href) {
      btnBack.classList.add("hidden");
      btnBack.onclick = null;
      return;
    }
    btnBack.classList.remove("hidden");
    btnBack.onclick = () => {
      location.hash = href;
    };
  }

  function buildFormulaRow(voce, showCategory) {
    const cat = getCategory(voce.categoria);
    const sub = getSubcategory(voce.categoria, voce.sottocategoria);
    const isFav = favorites.has(voce.id);
    const hasDim = Array.isArray(voce.dimostrazione) && voce.dimostrazione.length > 0;
    const hasFig = Boolean(voce.diagramma && DIAGRAMS[voce.diagramma]);
    const hasEx = Boolean(voce.esempio && (voce.esempio.testo || voce.esempio.svolgimento));

    return `
      <a class="formula-row" href="#/voce/${encodeURIComponent(voce.id)}">
        <div class="formula-row-main">
          <div class="formula-row-title">
            <span>${escapeHtml(voce.titolo)}</span>
            ${isFav ? `<span title="Nei preferiti" style="color:#fbbf24">★</span>` : ""}
          </div>
          ${voce.sottotitolo ? `<p class="formula-row-sub">${escapeHtml(voce.sottotitolo)}</p>` : ""}
          <div class="formula-row-badges">
            ${showCategory && cat ? `<span class="pill-tag cat">${escapeHtml(cat.titolo)}${sub ? " › " + escapeHtml(sub.titolo) : ""}</span>` : ""}
            ${hasDim ? `<span class="pill-tag dim">Dimostrazione</span>` : ""}
            ${hasFig ? `<span class="pill-tag fig">Figura</span>` : ""}
            ${hasEx ? `<span class="pill-tag ex">Esempio</span>` : ""}
          </div>
        </div>
        <svg class="row-chevron" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </a>
    `;
  }

  // ---------- VISTE ----------

  function renderHome() {
    setBackTarget(null);
    setBreadcrumbs([]);
    btnFavorites.classList.remove("active");

    const totalVoci = DATA_STORE.vociList.length;
    const totalCat = INDEX.categorie.length;
    const totalSub = INDEX.categorie.reduce((sum, c) => sum + (c.sottocategorie ? c.sottocategorie.length : 0), 0);
    const totalFig = DATA_STORE.vociList.filter((v) => v.diagramma && DIAGRAMS[v.diagramma]).length;

    const catCards = INDEX.categorie
      .map((cat) => {
        const subCount = (cat.sottocategorie || []).length;
        const voceCount = getVociInCategory(cat.id).length;
        return `
          <a class="cat-card" style="--cat-color:${cat.colore || "#38bdf8"}" href="#/cat/${encodeURIComponent(cat.id)}">
            <div class="cat-card-top">
              <div class="cat-icon" aria-hidden="true">${cat.icona || "∑"}</div>
              <span class="count-pill">${voceCount} voci</span>
            </div>
            <h2>${escapeHtml(cat.titolo)}</h2>
            <p>${escapeHtml(cat.descrizione || "")}</p>
            <div class="card-meta-row">
              <span>${subCount} ${subCount === 1 ? "sottocategoria" : "sottocategorie"}</span>
              <span>Apri →</span>
            </div>
          </a>
        `;
      })
      .join("");

    const errBanner = DATA_STORE.errorFiles.length > 0
      ? `<div class="info-card warning" style="margin-bottom:1rem">
           <h2>⚠️ Alcuni file non sono stati caricati</h2>
           <p>Controlla questi file in <code>data/voci/</code>: ${DATA_STORE.errorFiles.map((f) => `<code>${escapeHtml(f)}</code>`).join(", ")}</p>
         </div>`
      : "";

    viewContent.innerHTML = `
      ${errBanner}
      <div class="hero">
        <h1>Formulario di Matematica</h1>
        <p>Tutte le formule, i teoremi e le regole spiegate passo per passo partendo da zero. Scegli prima una categoria, poi la sottocategoria e infine la formula che ti serve.</p>
        <div class="hero-stats">
          <span class="stat-chip"><strong>${totalCat}</strong> categorie</span>
          <span class="stat-chip"><strong>${totalSub}</strong> sottocategorie</span>
          <span class="stat-chip"><strong>${totalVoci}</strong> formule spiegate</span>
          <span class="stat-chip"><strong>${totalFig}</strong> figure geometriche</span>
        </div>
      </div>

      <div class="cards-grid">${catCards}</div>
    `;
  }

  function renderCategory(catId) {
    const cat = getCategory(catId);
    if (!cat) {
      renderHome();
      return;
    }

    setBackTarget("#/");
    setBreadcrumbs([
      { label: "Categorie", href: "#/" },
      { label: cat.titolo }
    ]);
    btnFavorites.classList.remove("active");

    const subCards = (cat.sottocategorie || [])
      .map((sub) => {
        const list = getVociInSubcategory(cat.id, sub.id);
        const previews = list.slice(0, 3).map((v) => `<span class="mini-tag">${escapeHtml(v.titolo)}</span>`).join("");
        const extra = list.length > 3 ? `<span class="mini-tag">+${list.length - 3}</span>` : "";
        return `
          <a class="sub-card" style="--cat-color:${cat.colore || "#38bdf8"}" href="#/sub/${encodeURIComponent(cat.id)}/${encodeURIComponent(sub.id)}">
            <div class="cat-card-top">
              <span class="cat-eyebrow">${escapeHtml(cat.titolo)}</span>
              <span class="count-pill">${list.length} ${list.length === 1 ? "voce" : "voci"}</span>
            </div>
            <h2>${escapeHtml(sub.titolo)}</h2>
            <p>${escapeHtml(sub.descrizione || "")}</p>
            <div class="sub-preview">${previews}${extra}</div>
            <div class="card-meta-row">
              <span>Elenco formule</span>
              <span>Apri →</span>
            </div>
          </a>
        `;
      })
      .join("");

    viewContent.innerHTML = `
      <div class="section-header" style="--cat-color:${cat.colore || "#38bdf8"}">
        <div>
          <span class="cat-eyebrow">${cat.icona || ""} Categoria</span>
          <h1>${escapeHtml(cat.titolo)}</h1>
          <p>${escapeHtml(cat.descrizione || "")}</p>
        </div>
      </div>
      <div class="cards-grid">${subCards}</div>
    `;
  }

  function renderSubcategory(catId, subId) {
    const cat = getCategory(catId);
    const sub = getSubcategory(catId, subId);
    if (!cat || !sub) {
      renderHome();
      return;
    }

    setBackTarget("#/cat/" + encodeURIComponent(cat.id));
    setBreadcrumbs([
      { label: "Categorie", href: "#/" },
      { label: cat.titolo, href: "#/cat/" + encodeURIComponent(cat.id) },
      { label: sub.titolo }
    ]);
    btnFavorites.classList.remove("active");

    const list = getVociInSubcategory(cat.id, sub.id);
    const rows = list.map((v) => buildFormulaRow(v, false)).join("");

    viewContent.innerHTML = `
      <div class="section-header" style="--cat-color:${cat.colore || "#38bdf8"}">
        <div>
          <span class="cat-eyebrow">${cat.icona || ""} ${escapeHtml(cat.titolo)}</span>
          <h1>${escapeHtml(sub.titolo)}</h1>
          <p>${escapeHtml(sub.descrizione || "")}</p>
        </div>
        <span class="count-pill">${list.length} ${list.length === 1 ? "voce" : "voci"}</span>
      </div>
      <div class="formula-list">${rows || `<div class="empty-state"><h2>Ancora nessuna voce qui</h2><p>Aggiungi un file in <code>data/voci/${escapeHtml(cat.id)}/</code>.</p></div>`}</div>
    `;
  }

  function renderVoce(voceId) {
    const voce = DATA_STORE.vociById.get(voceId);
    if (!voce) {
      viewContent.innerHTML = `
        <div class="empty-state">
          <h2>Formula non trovata</h2>
          <p>Questa voce non esiste oppure il file è stato spostato.</p>
          <p style="margin-top:0.8rem"><a href="#/" style="color:var(--accent)">Torna alle categorie</a></p>
        </div>
      `;
      setBackTarget("#/");
      setBreadcrumbs([{ label: "Categorie", href: "#/" }]);
      return;
    }

    const cat = getCategory(voce.categoria);
    const sub = getSubcategory(voce.categoria, voce.sottocategoria);
    const isFav = favorites.has(voce.id);

    setBackTarget(sub ? `#/sub/${encodeURIComponent(cat.id)}/${encodeURIComponent(sub.id)}` : "#/");
    setBreadcrumbs([
      { label: "Categorie", href: "#/" },
      cat ? { label: cat.titolo, href: "#/cat/" + encodeURIComponent(cat.id) } : { label: voce.categoria, href: "#/" },
      sub ? { label: sub.titolo, href: "#/sub/" + encodeURIComponent(cat.id) + "/" + encodeURIComponent(sub.id) } : { label: voce.sottocategoria, href: "#/" },
      { label: voce.titolo }
    ]);
    btnFavorites.classList.remove("active");

    // Prepara formule (può essere stringa singola oppure array di stringhe)
    const formulaList = Array.isArray(voce.formule)
      ? voce.formule
      : voce.formula
        ? [voce.formula]
        : [];

    const formulasHtml = formulaList
      .map((_, i) => `<div class="formula-math" id="main-formula-${i}"></div>`)
      .join("");

    // Diagramma SVG (se presente)
    const diagramObj = voce.diagramma ? DIAGRAMS[voce.diagramma] : null;
    const diagramHtml = diagramObj
      ? `
        <figure class="diagram-card">
          ${diagramObj.svg}
          ${voce.didascalia || diagramObj.caption ? `<figcaption class="diagram-caption">${voce.didascalia || diagramObj.caption}</figcaption>` : ""}
        </figure>
      `
      : "";

    // Partiamo da zero
    const partenzaHtml = voce.partenza
      ? `
        <section class="info-card start">
          <h2>🧭 Partiamo da zero</h2>
          <div class="rich-text">${voce.partenza}</div>
        </section>
      `
      : "";

    // Spiegazione semplice
    const spiegazioneHtml = voce.spiegazione
      ? `
        <section class="info-card">
          <h2>💡 Spiegazione chiara</h2>
          <div class="rich-text">${voce.spiegazione}</div>
        </section>
      `
      : "";

    // Dimostrazione / come ricavarla
    let dimHtml = "";
    if (Array.isArray(voce.dimostrazione) && voce.dimostrazione.length > 0) {
      const steps = voce.dimostrazione
        .map(
          (step, idx) => `
          <div class="proof-step">
            <span class="step-num">${idx + 1}</span>
            <div class="step-body">
              ${step.titolo ? `<h3>${escapeHtml(step.titolo)}</h3>` : ""}
              <div class="rich-text">${step.testo || ""}</div>
            </div>
          </div>
        `
        )
        .join("");
      dimHtml = `
        <section class="info-card proof">
          <h2>🧩 ${escapeHtml(voce.titoloDimostrazione || "Da dove viene e come si ricava")}</h2>
          <div class="proof-steps">${steps}</div>
        </section>
      `;
    }

    // Esempio guidato
    let esempioHtml = "";
    if (voce.esempio && (voce.esempio.testo || voce.esempio.svolgimento)) {
      esempioHtml = `
        <section class="info-card example">
          <h2>✏️ Esempio guidato</h2>
          ${voce.esempio.testo ? `<p class="rich-text"><strong>Problema:</strong> ${voce.esempio.testo}</p>` : ""}
          ${voce.esempio.svolgimento ? `<div class="rich-text">${voce.esempio.svolgimento}</div>` : ""}
        </section>
      `;
    }

    // Attenzione / errori comuni / correzioni rispetto agli appunti
    const attenzioneHtml = voce.attenzione
      ? `
        <section class="info-card warning">
          <h2>⚠️ Attenzione &amp; consigli</h2>
          <div class="rich-text">${voce.attenzione}</div>
        </section>
      `
      : "";

    // Navigazione precedente / successiva nella stessa sottocategoria
    const siblings = sub ? getVociInSubcategory(cat.id, sub.id) : [];
    const pos = siblings.findIndex((v) => v.id === voce.id);
    const prev = pos > 0 ? siblings[pos - 1] : null;
    const next = pos >= 0 && pos < siblings.length - 1 ? siblings[pos + 1] : null;
    const pagerHtml = prev || next
      ? `
        <nav class="pager" aria-label="Formule vicine">
          ${prev
            ? `<a class="pager-link" href="#/voce/${encodeURIComponent(prev.id)}">
                 <span class="pager-label">← Precedente</span>
                 <span class="pager-title">${escapeHtml(prev.titolo)}</span>
               </a>`
            : `<span></span>`}
          ${next
            ? `<a class="pager-link next" href="#/voce/${encodeURIComponent(next.id)}">
                 <span class="pager-label">Successiva →</span>
                 <span class="pager-title">${escapeHtml(next.titolo)}</span>
               </a>`
            : `<span></span>`}
        </nav>
      `
      : "";

    viewContent.innerHTML = `
      <article class="detail-article" style="--cat-color:${cat ? cat.colore : "#38bdf8"}">
        <div class="detail-header">
          <div class="detail-title-wrap">
            <span class="cat-eyebrow">${cat ? cat.icona + " " + escapeHtml(cat.titolo) : ""}${sub ? " · " + escapeHtml(sub.titolo) : ""}</span>
            <h1>${escapeHtml(voce.titolo)}</h1>
            ${voce.sottotitolo ? `<p class="detail-subtitle">${escapeHtml(voce.sottotitolo)}</p>` : ""}
          </div>
          <div class="detail-actions">
            <button class="text-scale-btn" id="btn-font-down" type="button" title="Testo più piccolo">A-</button>
            <button class="text-scale-btn" id="btn-font-up" type="button" title="Testo più grande">A+</button>
            <button class="icon-btn ${isFav ? "active" : ""}" id="btn-toggle-fav" type="button" title="${isFav ? "Rimuovi dai preferiti" : "Salva nei preferiti"}" aria-label="Preferito">
              <svg viewBox="0 0 24 24" width="19" height="19" fill="${isFav ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </button>
          </div>
        </div>

        ${formulaList.length > 0
          ? `<div class="formula-box">
               <div class="formula-box-label">${formulaList.length > 1 ? "Formule principali" : "Formula principale"}</div>
               ${formulasHtml}
               ${voce.notaFormula ? `<p class="formula-note-below rich-text">${voce.notaFormula}</p>` : ""}
             </div>`
          : ""}

        ${diagramHtml}
        ${partenzaHtml}
        ${spiegazioneHtml}
        ${dimHtml}
        ${esempioHtml}
        ${attenzioneHtml}
        ${pagerHtml}
      </article>
    `;

    // Renderizza le formule principali con KaTeX
    formulaList.forEach((tex, i) => {
      const target = document.getElementById("main-formula-" + i);
      if (target) renderDisplayFormula(target, tex);
    });

    // Renderizza tutte le formule inline/display nei testi
    renderMathIn(viewContent);

    // Bottoni azione
    const btnToggleFav = document.getElementById("btn-toggle-fav");
    if (btnToggleFav) {
      btnToggleFav.onclick = () => {
        if (favorites.has(voce.id)) {
          favorites.delete(voce.id);
        } else {
          favorites.add(voce.id);
        }
        saveFavorites();
        const nowFav = favorites.has(voce.id);
        btnToggleFav.classList.toggle("active", nowFav);
        const poly = btnToggleFav.querySelector("polygon");
        if (poly) poly.setAttribute("fill", nowFav ? "currentColor" : "none");
        btnToggleFav.title = nowFav ? "Rimuovi dai preferiti" : "Salva nei preferiti";
      };
    }

    const btnDown = document.getElementById("btn-font-down");
    const btnUp = document.getElementById("btn-font-up");
    if (btnDown) btnDown.onclick = () => changeTextScale(-0.1);
    if (btnUp) btnUp.onclick = () => changeTextScale(0.1);
  }

  function renderFavorites() {
    setBackTarget("#/");
    setBreadcrumbs([
      { label: "Categorie", href: "#/" },
      { label: "Preferiti" }
    ]);
    btnFavorites.classList.add("active");

    const list = DATA_STORE.vociList.filter((v) => favorites.has(v.id));
    const rows = list.map((v) => buildFormulaRow(v, true)).join("");

    viewContent.innerHTML = `
      <div class="section-header" style="--cat-color:#fbbf24">
        <div>
          <span class="cat-eyebrow">★ Salvate da te</span>
          <h1>Formule preferite</h1>
          <p>Le formule che hai contrassegnato con la stellina restano salvate su questo dispositivo, anche offline.</p>
        </div>
        <span class="count-pill">${list.length}</span>
      </div>
      ${list.length > 0
        ? `<div class="formula-list">${rows}</div>`
        : `<div class="empty-state">
             <h2>Nessuna formula salvata</h2>
             <p>Apri una formula e tocca la stellina ★ in alto a destra per ritrovarla qui subito.</p>
           </div>`}
    `;
  }

  function normalizeText(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function renderSearch(rawQuery) {
    const query = rawQuery.trim();
    const norm = normalizeText(query);
    setBackTarget("#/");
    setBreadcrumbs([
      { label: "Categorie", href: "#/" },
      { label: `Ricerca: "${query}"` }
    ]);
    btnFavorites.classList.remove("active");

    const terms = norm.split(/\s+/).filter(Boolean);
    const scored = [];

    for (const v of DATA_STORE.vociList) {
      const cat = getCategory(v.categoria);
      const sub = getSubcategory(v.categoria, v.sottocategoria);
      const titleN = normalizeText(v.titolo);
      const subN = normalizeText(v.sottotitolo);
      const kwN = normalizeText((v.paroleChiave || []).join(" "));
      const catN = normalizeText((cat ? cat.titolo : "") + " " + (sub ? sub.titolo : ""));
      const bodyN = normalizeText((v.partenza || "") + " " + (v.spiegazione || ""));

      let ok = true;
      let score = 0;
      for (const t of terms) {
        if (titleN.includes(t)) score += 10;
        else if (kwN.includes(t)) score += 7;
        else if (subN.includes(t)) score += 5;
        else if (catN.includes(t)) score += 3;
        else if (bodyN.includes(t)) score += 1;
        else {
          ok = false;
          break;
        }
      }
      if (ok) scored.push({ voce: v, score });
    }

    scored.sort((a, b) => b.score - a.score);
    const rows = scored.map((item) => buildFormulaRow(item.voce, true)).join("");

    viewContent.innerHTML = `
      <div class="section-header">
        <div>
          <span class="cat-eyebrow">🔎 Risultati della ricerca</span>
          <h1>"${escapeHtml(query)}"</h1>
          <p>${scored.length === 0 ? "Nessuna formula trovata." : `Trovate ${scored.length} ${scored.length === 1 ? "voce" : "voci"}.`}</p>
        </div>
      </div>
      ${scored.length > 0
        ? `<div class="formula-list">${rows}</div>`
        : `<div class="empty-state">
             <h2>Nessun risultato</h2>
             <p>Prova con una parola più semplice (per esempio <em>triangolo</em>, <em>seno</em>, <em>modulo</em>, <em>media</em> o <em>divisori</em>).</p>
           </div>`}
    `;
  }

  // ---------- ROUTER ----------
  function route() {
    const query = searchInput.value.trim();
    if (query.length > 0 && !location.hash.startsWith("#/voce/")) {
      renderSearch(query);
      window.scrollTo({ top: 0 });
      return;
    }

    const hash = location.hash || "#/";
    const parts = hash.replace(/^#\/?/, "").split("/").filter(Boolean);

    if (parts.length === 0) {
      renderHome();
    } else if (parts[0] === "cat" && parts[1]) {
      renderCategory(decodeURIComponent(parts[1]));
    } else if (parts[0] === "sub" && parts[1] && parts[2]) {
      renderSubcategory(decodeURIComponent(parts[1]), decodeURIComponent(parts[2]));
    } else if (parts[0] === "voce" && parts[1]) {
      renderVoce(decodeURIComponent(parts[1]));
    } else if (parts[0] === "preferiti") {
      renderFavorites();
    } else if (parts[0] === "cerca" && parts[1]) {
      const q = decodeURIComponent(parts[1]);
      searchInput.value = q;
      searchClear.classList.toggle("hidden", !q);
      renderSearch(q);
    } else {
      renderHome();
    }

    window.scrollTo({ top: 0 });
  }

  // ---------- EVENTI UI ----------
  let searchTimer = null;
  searchInput.addEventListener("input", () => {
    const val = searchInput.value;
    searchClear.classList.toggle("hidden", val.length === 0);
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      if (val.trim().length > 0) {
        location.hash = "#/cerca/" + encodeURIComponent(val.trim());
      } else if (location.hash.startsWith("#/cerca/")) {
        location.hash = "#/";
      } else {
        route();
      }
    }, 120);
  });

  searchClear.addEventListener("click", () => {
    searchInput.value = "";
    searchClear.classList.add("hidden");
    if (location.hash.startsWith("#/cerca/")) {
      location.hash = "#/";
    } else {
      route();
    }
    searchInput.focus();
  });

  btnFavorites.addEventListener("click", () => {
    if (location.hash === "#/preferiti") {
      location.hash = "#/";
    } else {
      location.hash = "#/preferiti";
    }
  });

  window.addEventListener("hashchange", route);

  // ---------- PWA & SERVICE WORKER ----------
  let deferredInstallPrompt = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    btnInstall.classList.remove("hidden");
  });

  btnInstall.addEventListener("click", async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    try {
      await deferredInstallPrompt.userChoice;
    } catch (_) {}
    deferredInstallPrompt = null;
    btnInstall.classList.add("hidden");
  });

  function setupServiceWorker() {
    const isHttp = location.protocol === "https:" || location.protocol === "http:";
    if (!isHttp) {
      offlineText.textContent = "Aperta da file (funziona già offline)";
      offlineStatus.classList.add("ready");
      return;
    }
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("sw.js")
        .then(() => {
          offlineText.textContent = "Pronta offline (PWA attiva)";
          offlineStatus.classList.add("ready");
        })
        .catch(() => {
          offlineText.textContent = "Locale (senza cache PWA)";
        });
    } else {
      offlineText.textContent = "Pronta sul browser";
    }
  }

  // ---------- AVVIO ----------
  updateFavBadge();
  setupServiceWorker();

  loadAllEntries().then(() => {
    viewLoading.classList.add("hidden");
    viewContent.classList.remove("hidden");
    route();
  });
})();
