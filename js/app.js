// Aplicación web modular de Historia del arte (PAU Región de Murcia)
// Gestiona las 5 secciones: Periodos y esquemas, Catálogo comentado, Comparador visual, Glosario ilustrado y 4 modalidades de Tests PAU

import { PERIODS, CONCEPTUAL_SCHEMAS } from "./data/periods.js";
import { PAU_TOPICS } from "./data/pau_topics.js";
import { ARTWORKS } from "./data/artworks.js";
import { OFFICIAL_COMPARISONS } from "./data/comparisons.js";
import { GLOSSARY_TERMS } from "./data/glossary.js";
import { QUIZ_QUESTIONS } from "./data/tests.js";
import { SOLVED_EXAMS } from "./data/solved_exams.js";

const state = {
  activeSection: "periodos",
  activePeriodId: PERIODS[0].id,
  activeTopicId: PAU_TOPICS[0].id,
  activeSchemaId: CONCEPTUAL_SCHEMAS[0].id,
  compareLeftId: "david_donatello",
  compareRightId: "david_bernini",
  activeOfficialCompId: "comp3",
  testMode: "visual",
  score: { hits: 0, misses: 0 },
  mistakes: [],
  visualCurrent: null,
  visualStep: 0, // 0=título, 1=autor, 2=estilo
  quizFilter: "global-20",
  quizIndex: 0,
  quizPool: [],
  vocabIndex: 0,
  vocabPool: [],
  trainerWorkId: "partenon",
  activeExamId: SOLVED_EXAMS[0].id,
  modalWorkId: null
};

const el = (id) => document.getElementById(id);

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getPeriodName(periodId) {
  const p = PERIODS.find((x) => x.id === periodId);
  return p ? p.name : periodId;
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function renderArtworkImage(work, className = "") {
  if (work.image) {
    return `<img src="${escapeHtml(work.image)}" alt="${escapeHtml(work.title)}" loading="lazy" class="${className}" />`;
  }
  return `
    <div class="placeholder-box">
      <strong>[RECURSO VISUAL HISTÓRICO PENDIENTE DE SELECCIÓN MANUAL]</strong>
      <span>${escapeHtml(work.title)} (${escapeHtml(work.author)}) · obra con derechos vigentes o sin copia libre ≥ 1000 px.</span>
    </div>
  `;
}

// =========================================================
// NAVEGACIÓN PRINCIPAL
// =========================================================
function initNavigation() {
  const nav = el("main-nav");
  const toggle = el("menu-toggle");

  document.querySelectorAll("[data-section]").forEach((btn) => {
    btn.addEventListener("click", () => {
      switchSection(btn.dataset.section);
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  document.querySelector(".brand").addEventListener("click", (e) => {
    e.preventDefault();
    switchSection("periodos");
  });

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  // Actualizar métricas reales de la cabecera
  el("metric-pau").textContent = String(ARTWORKS.filter((w) => w.category === "Obra PAU").length);
  el("metric-emb").textContent = String(ARTWORKS.filter((w) => w.category === "Obra destacada").length);
  if (el("metric-topics")) el("metric-topics").textContent = String(PAU_TOPICS.length);
  el("metric-gloss").textContent = String(GLOSSARY_TERMS.length);
}

function switchSection(sectionId) {
  state.activeSection = sectionId;
  document.querySelectorAll(".app-section").forEach((sec) => {
    const active = sec.id === `section-${sectionId}`;
    sec.hidden = !active;
    sec.classList.toggle("is-active", active);
  });
  document.querySelectorAll(".nav-link").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.section === sectionId);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// =========================================================
// SECCIÓN 1: PERIODOS Y ESQUEMAS VISUALES
// =========================================================
function renderPeriods() {
  const listEl = el("periods-list");
  listEl.innerHTML = PERIODS.map((p) => `
    <button type="button" class="period-item ${p.id === state.activePeriodId ? "is-active" : ""}" data-period="${p.id}">
      <span class="period-item-name">${escapeHtml(p.name)}</span>
      <span class="period-item-dates">${escapeHtml(p.chronology)}</span>
    </button>
  `).join("");

  listEl.querySelectorAll(".period-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activePeriodId = btn.dataset.period;
      const p = PERIODS.find((x) => x.id === state.activePeriodId);
      if (p && p.schemaId) {
        state.activeSchemaId = p.schemaId;
        renderSchemas();
      }
      renderPeriods();
    });
  });

  const active = PERIODS.find((x) => x.id === state.activePeriodId) || PERIODS[0];
  const works = ARTWORKS.filter((w) => w.periodId === active.id);
  const linkedTopics = (active.linkedTopicIds || [])
    .map((tid) => PAU_TOPICS.find((t) => t.id === tid))
    .filter(Boolean);

  el("period-detail").innerHTML = `
    <h3>${escapeHtml(active.name)}</h3>
    <p class="period-meta-line">${escapeHtml(active.chronology)} · ${escapeHtml(active.pauTopic)}</p>
    <div class="period-block">
      <h4>Marco histórico, cultural y mecenazgo</h4>
      <p>${escapeHtml(active.context)}</p>
    </div>
    ${active.keys && active.keys.length ? `
    <div class="period-block">
      <h4>Características generales esenciales</h4>
      <ol class="period-keys-list">
        ${active.keys.map((k) => `<li>${escapeHtml(k)}</li>`).join("")}
      </ol>
    </div>` : ""}
    <div class="period-block">
      <h4>Arquitectura</h4>
      <p>${escapeHtml(active.architecture)}</p>
    </div>
    <div class="period-block">
      <h4>Escultura</h4>
      <p>${escapeHtml(active.sculpture)}</p>
    </div>
    <div class="period-block">
      <h4>Pintura y artes figurativas</h4>
      <p>${escapeHtml(active.painting)}</p>
    </div>
    ${active.evolution ? `
    <div class="period-block">
      <h4>Evolución cronológica y fases internas</h4>
      <p>${escapeHtml(active.evolution)}</p>
    </div>` : ""}
    <div class="period-block">
      <h4>Principales focos y autores</h4>
      <p>${escapeHtml(active.focuses)}</p>
    </div>
    ${linkedTopics.length ? `
    <div class="period-topics-strip">
      <strong>Temas PAU completos vinculados.</strong>
      ${linkedTopics.map((t) => `<button type="button" class="text-action" data-open-topic="${t.id}">Estudiar ${escapeHtml(t.code)} — ${escapeHtml(t.title)}</button>`).join("")}
    </div>` : ""}
    <div class="period-works-strip">
      <strong>Obras catalogadas de este periodo (${works.length}).</strong>
      <div class="period-works-links">
        ${works.map((w) => `<button type="button" class="text-action" data-open-work="${w.id}">${escapeHtml(w.title)}</button>`).join("")}
      </div>
    </div>
  `;

  el("period-detail").querySelectorAll("[data-open-work]").forEach((btn) => {
    btn.addEventListener("click", () => openArtworkModal(btn.dataset.openWork));
  });
  el("period-detail").querySelectorAll("[data-open-topic]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeTopicId = btn.dataset.openTopic;
      renderTopics();
      switchSection("temas");
    });
  });
}

// =========================================================
// SECCIÓN TEMAS PAU (BLOQUE I · 3 PUNTOS)
// =========================================================
function renderTopics() {
  const listEl = el("topics-list");
  if (!listEl) return;

  const officialTopics = PAU_TOPICS.filter((t) => t.official);
  const extraTopics = PAU_TOPICS.filter((t) => !t.official);

  const renderBtn = (t) => `
    <button type="button" class="topic-item ${t.id === state.activeTopicId ? "is-active" : ""}" data-topic="${t.id}">
      <span class="topic-item-code">${escapeHtml(t.code)}</span>
      <span class="topic-item-title">${escapeHtml(t.title)}</span>
    </button>
  `;

  listEl.innerHTML = `
    <p class="topics-group-label">Temas oficiales Bloque I (${officialTopics.length})</p>
    ${officialTopics.map(renderBtn).join("")}
    <p class="topics-group-label">Temas complementarios del temario (${extraTopics.length})</p>
    ${extraTopics.map(renderBtn).join("")}
  `;

  listEl.querySelectorAll("[data-topic]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeTopicId = btn.dataset.topic;
      renderTopics();
      if (window.innerWidth <= 820) {
        el("topic-detail").scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  const active = PAU_TOPICS.find((t) => t.id === state.activeTopicId) || PAU_TOPICS[0];
  const linkedWorks = (active.linkedWorkIds || [])
    .map((id) => ARTWORKS.find((w) => w.id === id))
    .filter(Boolean);

  el("topic-detail").innerHTML = `
    <span class="topic-badge">${active.official ? "Tema oficial PAU Región de Murcia · Bloque I (3 puntos)" : "Tema complementario del temario PAU · Bloque I"}</span>
    <h3>${escapeHtml(active.code)} — ${escapeHtml(active.title)}</h3>
    <p class="topic-meta">${escapeHtml(active.chronology)} · ${escapeHtml(getPeriodName(active.periodId))}</p>

    <div class="topic-prompt-box">
      <strong>Enunciado tipo examen PAU.</strong> ${escapeHtml(active.examPrompt)}
    </div>

    ${linkedWorks.length ? `
    <div class="topic-linked-works">
      <h4>Láminas vinculadas a este tema (pulsa para abrir su comentario completo)</h4>
      <div class="topic-works-row">
        ${linkedWorks.map((w) => `
          <button type="button" class="topic-work-chip" data-open-work="${w.id}">
            <div class="topic-work-chip-img"><img src="${escapeHtml(w.image)}" alt="${escapeHtml(w.title)}" loading="lazy" /></div>
            <span class="topic-work-chip-label">${escapeHtml(w.title)}</span>
          </button>
        `).join("")}
      </div>
    </div>` : ""}

    <div class="topic-section">
      <h4>${escapeHtml(active.partA.heading)}</h4>
      ${active.partA.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
    </div>

    <div class="topic-section">
      <h4>${escapeHtml(active.partB.heading)}</h4>
      ${active.partB.subsections.map((s) => `
        <div class="topic-subsection">
          <h5>${escapeHtml(s.title)}</h5>
          <p>${escapeHtml(s.text)}</p>
        </div>
      `).join("")}
    </div>

    <div class="topic-section">
      <h4>${escapeHtml(active.partC.heading)}</h4>
      ${active.partC.subsections.map((s) => `
        <div class="topic-subsection">
          <h5>${escapeHtml(s.title)}</h5>
          <p>${escapeHtml(s.text)}</p>
        </div>
      `).join("")}
      ${active.partC.conclusion ? `<div class="topic-conclusion"><strong>Conclusión y trascendencia.</strong> ${escapeHtml(active.partC.conclusion)}</div>` : ""}
    </div>

    <div class="topic-checklist">
      <h4>Claves imprescindibles para obtener la máxima puntuación en la PAU</h4>
      <ol>
        ${active.examChecklist.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}
      </ol>
    </div>
  `;

  el("topic-detail").querySelectorAll("[data-open-work]").forEach((btn) => {
    btn.addEventListener("click", () => openArtworkModal(btn.dataset.openWork));
  });
}

function renderSchemas() {
  const tabsEl = el("schema-tabs");
  tabsEl.innerHTML = CONCEPTUAL_SCHEMAS.map((s) => `
    <button type="button" class="seg-btn ${s.id === state.activeSchemaId ? "is-active" : ""}" data-schema="${s.id}" role="tab" aria-selected="${s.id === state.activeSchemaId}">
      ${escapeHtml(s.title.split(":")[0])}
    </button>
  `).join("");

  tabsEl.querySelectorAll("[data-schema]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeSchemaId = btn.dataset.schema;
      renderSchemas();
    });
  });

  const active = CONCEPTUAL_SCHEMAS.find((s) => s.id === state.activeSchemaId) || CONCEPTUAL_SCHEMAS[0];
  const colsClass = active.items.length === 3 ? "cols-3" : "cols-4";
  el("schema-stage").innerHTML = `
    <h4>${escapeHtml(active.title)}</h4>
    <p>${escapeHtml(active.description)}</p>
    <div class="schema-photo-grid ${colsClass}">
      ${active.items.map((item, idx) => `
        <figure class="schema-photo-card">
          <div class="schema-photo-frame" data-schema-zoom="${idx}">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.label + " — " + item.monument)}" loading="lazy" />
          </div>
          <figcaption class="schema-photo-caption">
            <strong>${escapeHtml(item.label)}</strong>
            <span class="schema-photo-monument">${escapeHtml(item.monument)}</span>
            <p>${escapeHtml(item.details)}</p>
          </figcaption>
        </figure>
      `).join("")}
    </div>
  `;

  el("schema-stage").querySelectorAll("[data-schema-zoom]").forEach((frame) => {
    const item = active.items[Number(frame.dataset.schemaZoom)];
    if (item && item.image) {
      frame.addEventListener("click", () => openLightbox(item.image, `${item.label} — ${item.monument}`));
    }
  });
}

// =========================================================
// SECCIÓN 2: CATÁLOGO DE OBRAS COMENTADAS
// =========================================================
function initCatalog() {
  const periodSel = el("catalog-period");
  periodSel.innerHTML = `<option value="all">Todos los periodos</option>` +
    PERIODS.map((p) => `<option value="${p.id}">${escapeHtml(p.name)}</option>`).join("");

  const authors = Array.from(new Set(ARTWORKS.map((w) => w.author))).sort((a, b) => a.localeCompare(b, "es"));
  const authorSel = el("catalog-author");
  authorSel.innerHTML = `<option value="all">Todos los autores</option>` +
    authors.map((a) => `<option value="${escapeHtml(a)}">${escapeHtml(a)}</option>`).join("");

  ["catalog-search", "catalog-period", "catalog-discipline", "catalog-category", "catalog-author"].forEach((id) => {
    el(id).addEventListener("input", renderCatalog);
    el(id).addEventListener("change", renderCatalog);
  });

  el("catalog-reset").addEventListener("click", () => {
    el("catalog-search").value = "";
    el("catalog-period").value = "all";
    el("catalog-discipline").value = "all";
    el("catalog-category").value = "all";
    el("catalog-author").value = "all";
    renderCatalog();
  });

  renderCatalog();
}

function renderCatalog() {
  const q = el("catalog-search").value.trim().toLowerCase();
  const period = el("catalog-period").value;
  const disc = el("catalog-discipline").value;
  const cat = el("catalog-category").value;
  const author = el("catalog-author").value;

  const filtered = ARTWORKS.filter((w) => {
    if (period !== "all" && w.periodId !== period) return false;
    if (disc !== "all" && w.discipline !== disc) return false;
    if (cat !== "all" && w.category !== cat) return false;
    if (author !== "all" && w.author !== author) return false;
    if (q) {
      const hay = `${w.title} ${w.author} ${w.style} ${w.chronology} ${w.location} ${w.pauRef}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  el("catalog-count").textContent = `Mostrando ${filtered.length} de ${ARTWORKS.length} obras catalogadas`;
  const grid = el("catalog-grid");

  if (!filtered.length) {
    grid.innerHTML = `<p>No se han encontrado obras con los criterios seleccionados.</p>`;
    return;
  }

  grid.innerHTML = filtered.map((w) => `
    <article class="artwork-card" data-work-id="${w.id}" tabindex="0" role="button" aria-label="Abrir ficha de ${escapeHtml(w.title)}">
      <div class="artwork-thumb">
        ${renderArtworkImage(w)}
      </div>
      <div class="artwork-card-body">
        <div class="artwork-card-meta">${escapeHtml(w.category)} · ${escapeHtml(w.discipline)} · ${escapeHtml(w.chronology)}</div>
        <h3 class="artwork-card-title">${escapeHtml(w.title)}</h3>
        <p class="artwork-card-author">${escapeHtml(w.author)} — ${escapeHtml(w.style)}</p>
        <div class="artwork-card-footer">
          <span>Leer comentario completo</span>
          <span>${escapeHtml(w.pauRef.split("·")[0].trim())}</span>
        </div>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll(".artwork-card").forEach((card) => {
    const open = () => openArtworkModal(card.dataset.workId);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

// Modal de ficha detallada y Lightbox Zoom
function initModalAndLightbox() {
  const modal = el("artwork-modal");
  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };
  el("modal-close").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  el("modal-compare-btn").addEventListener("click", () => {
    if (!state.modalWorkId) return;
    const work = ARTWORKS.find((w) => w.id === state.modalWorkId);
    state.compareLeftId = work.id;
    state.compareRightId = (work.comparables && work.comparables[0]) || ARTWORKS[0].id;
    state.activeOfficialCompId = "";
    closeModal();
    switchSection("comparador");
    syncComparatorSelectors();
    renderComparator();
  });

  // Lightbox
  const lb = el("zoom-lightbox");
  const lbImg = el("lightbox-img");
  const closeLb = () => {
    lb.hidden = true;
    lbImg.style.transform = "scale(1)";
  };
  el("lightbox-close").addEventListener("click", closeLb);
  lb.addEventListener("click", (e) => {
    if (e.target === lb || e.target === el("lightbox-canvas")) closeLb();
  });

  lb.querySelectorAll("[data-zoom]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const z = btn.dataset.zoom;
      lbImg.style.transform = `scale(${z})`;
      lb.querySelectorAll("[data-zoom]").forEach((b) => b.classList.toggle("is-active", b === btn));
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!lb.hidden) closeLb();
      else if (!modal.hidden) closeModal();
    }
  });
}

function openLightbox(src, caption) {
  const lb = el("zoom-lightbox");
  const img = el("lightbox-img");
  img.src = src;
  img.alt = caption;
  img.style.transform = "scale(1)";
  el("lightbox-caption").textContent = caption;
  lb.querySelectorAll("[data-zoom]").forEach((b) => b.classList.toggle("is-active", b.dataset.zoom === "1"));
  lb.hidden = false;
}

function openArtworkModal(workId) {
  const w = ARTWORKS.find((x) => x.id === workId);
  if (!w) return;
  state.modalWorkId = w.id;
  el("modal-pau-ref").textContent = `${w.category} · ${w.pauRef}`;

  const sourceLink = w.visualUrl
    ? `<a href="${escapeHtml(w.visualUrl)}" target="_blank" rel="noopener noreferrer" class="text-action">Ver ficha de origen y licencia</a>`
    : "";
  const zoomBtn = w.image
    ? `<button type="button" id="open-zoom-btn" class="text-action">Ampliar imagen en alta resolución</button>`
    : "";

  el("modal-body").innerHTML = `
    <div class="detail-header">
      <figure class="detail-figure">
        <div class="detail-img-frame" id="detail-img-frame">
          ${renderArtworkImage(w)}
        </div>
        <figcaption class="detail-caption">
          ${escapeHtml(w.title)}. ${escapeHtml(w.visualCredit)}
          <div class="detail-caption-actions">${zoomBtn}${sourceLink}</div>
        </figcaption>
      </figure>
      <div class="detail-specs">
        <h2>${escapeHtml(w.title)}</h2>
        <dl class="spec-list">
          <div class="spec-row"><dt>Autor</dt><dd>${escapeHtml(w.author)}</dd></div>
          <div class="spec-row"><dt>Cronología</dt><dd>${escapeHtml(w.chronology)}</dd></div>
          <div class="spec-row"><dt>Estilo y periodo</dt><dd>${escapeHtml(w.style)} (${escapeHtml(getPeriodName(w.periodId))})</dd></div>
          <div class="spec-row"><dt>Disciplina</dt><dd>${escapeHtml(w.discipline)}</dd></div>
          <div class="spec-row"><dt>Técnica y material</dt><dd>${escapeHtml(w.technique)}</dd></div>
          <div class="spec-row"><dt>Ubicación / museo</dt><dd>${escapeHtml(w.location)}</dd></div>
          <div class="spec-row"><dt>Categoría PAU</dt><dd>${escapeHtml(w.category)} (${escapeHtml(w.pauRef)})</dd></div>
        </dl>
      </div>
    </div>

    <div class="commentary-sections">
      <div class="commentary-block">
        <h3>1. Identificación y clasificación (0,25 puntos PAU)</h3>
        <p>${escapeHtml(w.identificacion)}</p>
      </div>
      <div class="commentary-block">
        <h3>2. Relación con el contexto histórico-cultural (0,50 puntos PAU)</h3>
        <p>${escapeHtml(w.contexto)}</p>
      </div>
      <div class="commentary-block">
        <h3>3. Análisis formal y técnico detallado (0,75 puntos PAU)</h3>
        <p>${escapeHtml(w.analisisFormal)}</p>
      </div>
      <div class="commentary-block">
        <h3>4. Análisis iconográfico e iconológico</h3>
        <p>${escapeHtml(w.iconografia)}</p>
      </div>
      <div class="commentary-block">
        <h3>5. Función, significado y trascendencia artística</h3>
        <p>${escapeHtml(w.trascendencia)}</p>
      </div>
    </div>
  `;

  if (w.image) {
    const triggerZoom = () => openLightbox(w.image, `${w.title} — ${w.author} (${w.chronology})`);
    el("open-zoom-btn").addEventListener("click", triggerZoom);
    const imgEl = el("detail-img-frame").querySelector("img");
    if (imgEl) imgEl.addEventListener("click", triggerZoom);
  }

  el("artwork-modal").hidden = false;
  document.body.style.overflow = "hidden";
}

// =========================================================
// SECCIÓN 3: COMPARADOR VISUAL
// =========================================================
function initComparator() {
  const officialSel = el("official-comp-select");
  officialSel.innerHTML = OFFICIAL_COMPARISONS.map((c) => `
    <option value="${c.id}">${escapeHtml(c.code)} — ${escapeHtml(c.title)}</option>
  `).join("");
  officialSel.value = state.activeOfficialCompId;

  const optionsHtml = ARTWORKS.map((w) => `<option value="${w.id}">${escapeHtml(w.title)} — ${escapeHtml(w.author)}</option>`).join("");
  el("compare-left").innerHTML = optionsHtml;
  el("compare-right").innerHTML = optionsHtml;
  syncComparatorSelectors();

  const applyOfficialComp = () => {
    const comp = OFFICIAL_COMPARISONS.find((c) => c.id === officialSel.value);
    if (!comp) return;
    state.activeOfficialCompId = comp.id;
    state.compareLeftId = comp.leftId;
    state.compareRightId = comp.rightId;
    syncComparatorSelectors();
    renderComparator();
  };

  el("load-official-comp").addEventListener("click", applyOfficialComp);
  officialSel.addEventListener("change", applyOfficialComp);

  el("compare-left").addEventListener("change", (e) => {
    state.compareLeftId = e.target.value;
    state.activeOfficialCompId = findMatchingOfficialComp();
    renderComparator();
  });
  el("compare-right").addEventListener("change", (e) => {
    state.compareRightId = e.target.value;
    state.activeOfficialCompId = findMatchingOfficialComp();
    renderComparator();
  });

  renderComparator();
}

function findMatchingOfficialComp() {
  const match = OFFICIAL_COMPARISONS.find(
    (c) => (c.leftId === state.compareLeftId && c.rightId === state.compareRightId) ||
           (c.rightId === state.compareLeftId && c.leftId === state.compareRightId)
  );
  return match ? match.id : "";
}

function syncComparatorSelectors() {
  el("compare-left").value = state.compareLeftId;
  el("compare-right").value = state.compareRightId;
  if (state.activeOfficialCompId) {
    el("official-comp-select").value = state.activeOfficialCompId;
  }
}

function renderComparator() {
  const left = ARTWORKS.find((w) => w.id === state.compareLeftId) || ARTWORKS[0];
  const right = ARTWORKS.find((w) => w.id === state.compareRightId) || ARTWORKS[1];
  const official = OFFICIAL_COMPARISONS.find((c) => c.id === state.activeOfficialCompId);

  const tableRows = official
    ? official.rows.map(([label, a, b]) => `
        <tr>
          <th scope="row">${escapeHtml(label)}</th>
          <td>${escapeHtml(a)}</td>
          <td>${escapeHtml(b)}</td>
        </tr>
      `).join("")
    : `
      <tr><th scope="row">Autor y cronología</th><td>${escapeHtml(left.author)} (${escapeHtml(left.chronology)})</td><td>${escapeHtml(right.author)} (${escapeHtml(right.chronology)})</td></tr>
      <tr><th scope="row">Estilo y disciplina</th><td>${escapeHtml(left.style)} · ${escapeHtml(left.discipline)}</td><td>${escapeHtml(right.style)} · ${escapeHtml(right.discipline)}</td></tr>
      <tr><th scope="row">Técnica y soporte</th><td>${escapeHtml(left.technique)}</td><td>${escapeHtml(right.technique)}</td></tr>
      <tr><th scope="row">Contexto histórico</th><td>${escapeHtml(left.contexto)}</td><td>${escapeHtml(right.contexto)}</td></tr>
      <tr><th scope="row">Análisis formal y técnico</th><td>${escapeHtml(left.analisisFormal)}</td><td>${escapeHtml(right.analisisFormal)}</td></tr>
      <tr><th scope="row">Iconografía y función</th><td>${escapeHtml(left.iconografia)}</td><td>${escapeHtml(right.iconografia)}</td></tr>
    `;

  const thirdNote = official && official.thirdId
    ? `<p style="margin-top:8px;font-size:0.85rem;">Esta comparativa PAU incluye también el <strong>David de Miguel Ángel</strong> (1501–1504). <button type="button" class="text-action" id="swap-michelangelo">Cargar David de Miguel Ángel en la derecha</button></p>`
    : "";

  el("comparator-stage").innerHTML = `
    ${official ? `<div class="compare-synthesis"><strong>${escapeHtml(official.code)} — síntesis comparativa.</strong> ${escapeHtml(official.synthesis)}${thirdNote}</div>` : ""}
    <div class="compare-visual-pair">
      <div class="compare-pane">
        <div class="compare-pane-img" data-zoom-work="${left.id}">${renderArtworkImage(left)}</div>
        <h3>${escapeHtml(left.title)}</h3>
        <p>${escapeHtml(left.author)} · ${escapeHtml(left.chronology)} · ${escapeHtml(left.style)}</p>
      </div>
      <div class="compare-pane">
        <div class="compare-pane-img" data-zoom-work="${right.id}">${renderArtworkImage(right)}</div>
        <h3>${escapeHtml(right.title)}</h3>
        <p>${escapeHtml(right.author)} · ${escapeHtml(right.chronology)} · ${escapeHtml(right.style)}</p>
      </div>
    </div>
    <table class="compare-table">
      <thead>
        <tr>
          <th scope="col">Criterio de comparación</th>
          <th scope="col">${escapeHtml(left.title)}</th>
          <th scope="col">${escapeHtml(right.title)}</th>
        </tr>
      </thead>
      <tbody>${tableRows}</tbody>
    </table>
  `;

  el("comparator-stage").querySelectorAll("[data-zoom-work]").forEach((box) => {
    const work = ARTWORKS.find((w) => w.id === box.dataset.zoomWork);
    if (work && work.image) {
      box.addEventListener("click", () => openLightbox(work.image, `${work.title} — ${work.author}`));
    }
  });

  const swapBtn = el("swap-michelangelo");
  if (swapBtn) {
    swapBtn.addEventListener("click", () => {
      state.compareRightId = "david_miguel_angel";
      state.activeOfficialCompId = "";
      syncComparatorSelectors();
      renderComparator();
    });
  }
}

// =========================================================
// SECCIÓN 4: GLOSARIO ILUSTRADO
// =========================================================
function initGlossary() {
  el("glossary-search").addEventListener("input", renderGlossary);
  el("glossary-discipline").addEventListener("change", renderGlossary);
  renderGlossary();
}

function renderGlossary() {
  const q = el("glossary-search").value.trim().toLowerCase();
  const disc = el("glossary-discipline").value;

  const filtered = GLOSSARY_TERMS.filter((t) => {
    if (disc !== "all" && t.discipline !== disc) return false;
    if (q) {
      const hay = `${t.term} ${t.definition} ${t.example} ${t.discipline}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  el("glossary-count").textContent = `Mostrando ${filtered.length} de ${GLOSSARY_TERMS.length} términos oficiales del vocabulario PAU`;
  el("glossary-grid").innerHTML = filtered.map((t, idx) => `
    <article class="glossary-entry">
      <div class="glossary-media" data-gloss-idx="${idx}">
        <img src="${escapeHtml(t.image)}" alt="${escapeHtml(t.imageCaption || t.term)}" loading="lazy" />
      </div>
      <div class="glossary-body">
        <div class="glossary-disc">${escapeHtml(t.discipline)} · vocabulario oficial PAU</div>
        <h3>${escapeHtml(t.term)}</h3>
        <p class="glossary-def">${escapeHtml(t.definition)}</p>
        <p class="glossary-example"><strong>Ejemplo.</strong> ${escapeHtml(t.example)}</p>
        ${t.imageCaption ? `<p class="glossary-caption">${escapeHtml(t.imageCaption)}</p>` : ""}
      </div>
    </article>
  `).join("");

  el("glossary-grid").querySelectorAll(".glossary-media").forEach((box) => {
    const item = filtered[Number(box.dataset.glossIdx)];
    if (item && item.image) {
      box.addEventListener("click", () => openLightbox(item.image, `${item.term} — ${item.imageCaption || item.example}`));
    }
  });
}

// =========================================================
// SECCIÓN 5: MÓDULO VARIADO DE TESTS Y ENTRENAMIENTO PAU
// =========================================================
function initTests() {
  state.vocabPool = shuffle(GLOSSARY_TERMS);

  el("test-mode-tabs").querySelectorAll("[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.testMode = btn.dataset.mode;
      el("test-mode-tabs").querySelectorAll("[data-mode]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderTestMode();
    });
  });

  el("reset-stats").addEventListener("click", () => {
    state.score = { hits: 0, misses: 0 };
    updateScoreStrip();
  });

  el("clear-mistakes").addEventListener("click", () => {
    state.mistakes = [];
    renderMistakes();
  });

  pickNextVisualArtwork();
  renderTestMode();
}

function recordResult(isCorrect, mistakeText = "") {
  if (isCorrect) state.score.hits += 1;
  else {
    state.score.misses += 1;
    if (mistakeText) {
      state.mistakes.unshift(mistakeText);
      renderMistakes();
    }
  }
  updateScoreStrip();
}

function updateScoreStrip() {
  const total = state.score.hits + state.score.misses;
  const pct = total ? Math.round((state.score.hits / total) * 100) : 0;
  el("score-hits").textContent = String(state.score.hits);
  el("score-misses").textContent = String(state.score.misses);
  el("score-rate").textContent = `${pct} %`;
}

function renderMistakes() {
  const panel = el("mistakes-panel");
  const list = el("mistakes-list");
  if (!state.mistakes.length) {
    panel.hidden = true;
    return;
  }
  panel.hidden = false;
  list.innerHTML = state.mistakes.map((m) => `<li>${escapeHtml(m)}</li>`).join("");
}

function renderTestMode() {
  if (state.testMode === "visual") renderVisualTest();
  else if (state.testMode === "quiz") renderStyleQuiz();
  else if (state.testMode === "vocab") renderVocabTest();
  else if (state.testMode === "exams") renderSolvedExams();
  else renderCommentaryTrainer();
}

// Modalidad 1: Identificación visual rápida
function pickNextVisualArtwork() {
  const pool = ARTWORKS.filter((w) => w.image);
  state.visualCurrent = pool[Math.floor(Math.random() * pool.length)];
}

function renderVisualTest() {
  const work = state.visualCurrent;
  const distractors = shuffle(ARTWORKS.filter((w) => w.id !== work.id)).slice(0, 3);
  const options = shuffle([work, ...distractors]);

  el("test-workspace").innerHTML = `
    <div class="test-controls-row">
      <div>
        <strong>Modalidad 1: identificación visual rápida</strong>
        <p style="margin:4px 0 0;color:var(--ink-secondary);font-size:0.85rem;">Observa la fotografía o plano sin ficha e identifica correctamente la obra, su autoría y su contexto estilístico.</p>
      </div>
      <button type="button" id="visual-skip" class="btn-primary">Siguiente lámina</button>
    </div>
    <div class="visual-quiz-grid">
      <div class="quiz-image-box">
        <img src="${escapeHtml(work.image)}" alt="Lámina de identificación visual PAU" />
      </div>
      <div>
        <h3 class="quiz-question-title">¿Qué obra corresponde a esta imagen?</h3>
        <div class="quiz-options" id="visual-options">
          ${options.map((opt) => `
            <button type="button" class="quiz-opt-btn" data-opt-id="${opt.id}">
              <strong>${escapeHtml(opt.title)}</strong> — ${escapeHtml(opt.author)} (${escapeHtml(opt.chronology)})
            </button>
          `).join("")}
        </div>
        <div id="visual-feedback"></div>
      </div>
    </div>
  `;

  el("visual-skip").addEventListener("click", () => {
    pickNextVisualArtwork();
    renderVisualTest();
  });

  const optBtns = el("visual-options").querySelectorAll(".quiz-opt-btn");
  optBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      optBtns.forEach((b) => (b.disabled = true));
      const isOk = btn.dataset.optId === work.id;
      btn.classList.add(isOk ? "is-correct" : "is-wrong");
      if (!isOk) {
        el("visual-options").querySelector(`[data-opt-id="${work.id}"]`).classList.add("is-correct");
      }
      recordResult(isOk, isOk ? "" : `Identificación visual — ${work.title} (${work.author}, ${work.chronology} · ${work.style}).`);
      el("visual-feedback").innerHTML = `
        <div class="quiz-feedback ${isOk ? "ok" : "err"}">
          <p style="margin:0 0 8px;"><strong>${isOk ? "Identificación correcta." : "Respuesta incorrecta."}</strong></p>
          <p style="margin:0 0 6px;"><strong>Ficha completa.</strong> ${escapeHtml(work.title)} · ${escapeHtml(work.author)} · ${escapeHtml(work.chronology)} · ${escapeHtml(work.style)} · ${escapeHtml(work.location)}.</p>
          <p style="margin:0;">${escapeHtml(work.identificacion)}</p>
        </div>
        <div class="quiz-next-row">
          <button type="button" id="visual-next-btn" class="btn-primary">Probar otra obra</button>
          <button type="button" id="visual-open-card" class="text-action">Abrir ficha completa</button>
        </div>
      `;
      el("visual-next-btn").addEventListener("click", () => {
        pickNextVisualArtwork();
        renderVisualTest();
      });
      el("visual-open-card").addEventListener("click", () => openArtworkModal(work.id));
    });
  });
}

// Modalidad 2: Cuestionario tipo test por estilo o global (280 preguntas · 20 por periodo)
function buildQuizPool(filterId) {
  if (filterId === "global-20") return shuffle(QUIZ_QUESTIONS).slice(0, 20);
  if (filterId === "all") return shuffle(QUIZ_QUESTIONS);
  return shuffle(QUIZ_QUESTIONS.filter((q) => q.periodId === filterId));
}

function renderStyleQuiz() {
  if (!state.quizPool.length) {
    state.quizPool = buildQuizPool(state.quizFilter);
  }
  const pool = state.quizPool;

  if (state.quizIndex >= pool.length) state.quizIndex = 0;
  const q = pool[state.quizIndex];
  const indexedOptions = shuffle(q.options.map((text, idx) => ({ text, isCorrect: idx === q.correctIndex })));

  const periodFilterOptions = `
    <option value="global-20" ${state.quizFilter === "global-20" ? "selected" : ""}>Simulacro global aleatorio (20 preguntas de todos los estilos)</option>
    <option value="all" ${state.quizFilter === "all" ? "selected" : ""}>Banco completo (${QUIZ_QUESTIONS.length} preguntas · todos los periodos)</option>
  ` + PERIODS.map((p) => {
    const count = QUIZ_QUESTIONS.filter((qq) => qq.periodId === p.id).length;
    return `<option value="${p.id}" ${p.id === state.quizFilter ? "selected" : ""}>${escapeHtml(p.name)} (${count} preguntas)</option>`;
  }).join("");

  el("test-workspace").innerHTML = `
    <div class="test-controls-row">
      <div class="filter-field" style="min-width:300px;flex:1;">
        <label for="quiz-style-filter">Seleccionar periodo o simulacro global</label>
        <select id="quiz-style-filter">${periodFilterOptions}</select>
      </div>
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
        <span style="font-size:0.85rem;color:var(--ink-secondary);">Pregunta ${state.quizIndex + 1} de ${pool.length} · ${escapeHtml(q.styleLabel)}</span>
        <button type="button" id="quiz-shuffle-btn" class="text-action">Mezclar preguntas</button>
      </div>
    </div>
    <h3 class="quiz-question-title">${escapeHtml(q.question)}</h3>
    <div class="quiz-options" id="quiz-options">
      ${indexedOptions.map((opt, i) => `
        <button type="button" class="quiz-opt-btn" data-correct="${opt.isCorrect}" data-idx="${i}">
          ${escapeHtml(opt.text)}
        </button>
      `).join("")}
    </div>
    <div id="quiz-feedback"></div>
  `;

  el("quiz-style-filter").addEventListener("change", (e) => {
    state.quizFilter = e.target.value;
    state.quizIndex = 0;
    state.quizPool = buildQuizPool(state.quizFilter);
    renderStyleQuiz();
  });

  el("quiz-shuffle-btn").addEventListener("click", () => {
    state.quizIndex = 0;
    state.quizPool = buildQuizPool(state.quizFilter);
    renderStyleQuiz();
  });

  const btns = el("quiz-options").querySelectorAll(".quiz-opt-btn");
  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      btns.forEach((b) => (b.disabled = true));
      const ok = btn.dataset.correct === "true";
      btn.classList.add(ok ? "is-correct" : "is-wrong");
      if (!ok) {
        el("quiz-options").querySelector('[data-correct="true"]').classList.add("is-correct");
      }
      recordResult(ok, ok ? "" : `Test (${q.styleLabel}) — ${q.question} Respuesta correcta. ${q.options[q.correctIndex]}`);
      el("quiz-feedback").innerHTML = `
        <div class="quiz-feedback ${ok ? "ok" : "err"}">
          <p style="margin:0 0 6px;"><strong>${ok ? "Respuesta correcta." : "Respuesta incorrecta."}</strong></p>
          <p style="margin:0;">${escapeHtml(q.explanation)}</p>
        </div>
        <div class="quiz-next-row">
          <button type="button" id="quiz-next-btn" class="btn-primary">Siguiente pregunta</button>
        </div>
      `;
      el("quiz-next-btn").addEventListener("click", () => {
        state.quizIndex = (state.quizIndex + 1) % pool.length;
        renderStyleQuiz();
      });
    });
  });
}

// Modalidad 3: Test de vocabulario artístico y arquitectónico (Bloque IV PAU)
function renderVocabTest() {
  if (state.vocabIndex >= state.vocabPool.length) {
    state.vocabPool = shuffle(GLOSSARY_TERMS);
    state.vocabIndex = 0;
  }
  const target = state.vocabPool[state.vocabIndex];
  const distractors = shuffle(GLOSSARY_TERMS.filter((t) => t.term !== target.term && t.discipline === target.discipline)).slice(0, 3);
  const options = shuffle([target, ...distractors]);

  el("test-workspace").innerHTML = `
    <div class="test-controls-row">
      <div>
        <strong>Modalidad 3: test de vocabulario artístico y arquitectónico (Bloque IV PAU)</strong>
        <p style="margin:4px 0 0;color:var(--ink-secondary);font-size:0.85rem;">Identifica el término oficial a partir de su definición académica y su fotografía ilustrativa.</p>
      </div>
      <span style="font-size:0.85rem;color:var(--ink-secondary);">Disciplina: ${escapeHtml(target.discipline.toLowerCase())}</span>
    </div>
    <div class="visual-quiz-grid">
      <div class="quiz-image-box" style="min-height:240px;">
        <img src="${escapeHtml(target.image)}" alt="Fotografía ilustrativa del concepto PAU" />
      </div>
      <div>
        <h3 class="quiz-question-title">${escapeHtml(target.definition)}</h3>
        <div class="quiz-options" id="vocab-options">
          ${options.map((o) => `
            <button type="button" class="quiz-opt-btn" data-term="${escapeHtml(o.term)}">${escapeHtml(o.term)}</button>
          `).join("")}
        </div>
        <div id="vocab-feedback"></div>
      </div>
    </div>
  `;

  const btns = el("vocab-options").querySelectorAll(".quiz-opt-btn");
  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      btns.forEach((b) => (b.disabled = true));
      const ok = btn.dataset.term === target.term;
      btn.classList.add(ok ? "is-correct" : "is-wrong");
      if (!ok) {
        el("vocab-options").querySelector(`[data-term="${CSS.escape(target.term)}"]`).classList.add("is-correct");
      }
      recordResult(ok, ok ? "" : `Vocabulario (${target.discipline.toLowerCase()}). ${target.term} — ${target.definition}`);
      el("vocab-feedback").innerHTML = `
        <div class="quiz-feedback ${ok ? "ok" : "err"}">
          <p style="margin:0 0 6px;"><strong>${ok ? "Término correcto." : "Término buscado."} ${escapeHtml(target.term)}.</strong></p>
          <p style="margin:0;"><strong>Ejemplo en el catálogo PAU.</strong> ${escapeHtml(target.example)}</p>
        </div>
        <div class="quiz-next-row">
          <button type="button" id="vocab-next-btn" class="btn-primary">Siguiente término</button>
        </div>
      `;
      el("vocab-next-btn").addEventListener("click", () => {
        state.vocabIndex += 1;
        renderVocabTest();
      });
    });
  });
}

// Modalidad 4: Entrenador de comentario PAU paso a paso (Bloque II PAU Murcia = 1,50 puntos)
function renderCommentaryTrainer() {
  const pauWorks = ARTWORKS.filter((w) => w.category === "Obra PAU");
  const work = pauWorks.find((w) => w.id === state.trainerWorkId) || pauWorks[0];

  el("test-workspace").innerHTML = `
    <div class="test-controls-row">
      <div class="filter-field" style="min-width:320px;">
        <label for="trainer-work-select">Seleccionar obra oficial PAU para redactar comentario</label>
        <select id="trainer-work-select">
          ${pauWorks.map((w) => `<option value="${w.id}" ${w.id === work.id ? "selected" : ""}>${escapeHtml(w.title)} (${escapeHtml(w.pauRef.split("·")[0].trim())})</option>`).join("")}
        </select>
      </div>
      <button type="button" id="trainer-random" class="btn-primary">Proponer obra al azar</button>
    </div>

    <div class="trainer-grid">
      <div>
        <div class="quiz-image-box" style="margin-bottom:12px;">
          ${renderArtworkImage(work)}
        </div>
        <p style="font-size:0.84rem;color:var(--ink-secondary);margin:0;">
          <strong>Guion oficial PAU Región de Murcia (Bloque II · 1,50 puntos):</strong> redacta los tres apartados en orden cuidando la terminología y la ortografía (hasta −10 % por faltas graves) y contrasta después tu ejercicio con el comentario modelo.
        </p>
      </div>
      <div>
        <div class="trainer-step">
          <label for="tr-id">1. Identificación (0,25 puntos): título, autor, cronología, estilo y ubicación</label>
          <textarea id="tr-id" placeholder="Redacta aquí la clasificación completa de la obra..."></textarea>
        </div>
        <div class="trainer-step">
          <label for="tr-ctx">2. Relación con el contexto histórico-artístico (0,50 puntos): época, mecenazgo y función</label>
          <textarea id="tr-ctx" placeholder="Explica el marco histórico, cultural e ideológico de la obra..."></textarea>
        </div>
        <div class="trainer-step">
          <label for="tr-form">3. Tratamiento formal, estilístico e iconográfico (0,75 puntos): técnica, estructura, composición, luz e iconografía</label>
          <textarea id="tr-form" placeholder="Analiza los rasgos formales, técnicos, iconográficos y su trascendencia..."></textarea>
        </div>
        <div class="quiz-next-row">
          <button type="button" id="trainer-reveal" class="btn-primary">Contrastar con el comentario modelo</button>
        </div>
        <div id="trainer-model-box" class="trainer-model" hidden>
          <h4>Comentario modelo PAU — ${escapeHtml(work.title)}</h4>
          <p><strong>1. Identificación (0,25 p.).</strong> ${escapeHtml(work.identificacion)}</p>
          <p><strong>2. Contexto histórico-artístico (0,50 p.).</strong> ${escapeHtml(work.contexto)}</p>
          <p><strong>3. Análisis formal y técnico (0,75 p.).</strong> ${escapeHtml(work.analisisFormal)}</p>
          <p><strong>4. Iconografía e iconología.</strong> ${escapeHtml(work.iconografia)}</p>
          <p style="margin-bottom:0;"><strong>5. Función y trascendencia.</strong> ${escapeHtml(work.trascendencia)}</p>
        </div>
      </div>
    </div>
  `;

  el("trainer-work-select").addEventListener("change", (e) => {
    state.trainerWorkId = e.target.value;
    renderCommentaryTrainer();
  });

  el("trainer-random").addEventListener("click", () => {
    const rand = pauWorks[Math.floor(Math.random() * pauWorks.length)];
    state.trainerWorkId = rand.id;
    renderCommentaryTrainer();
  });

  el("trainer-reveal").addEventListener("click", () => {
    const box = el("trainer-model-box");
    box.hidden = false;
    box.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}

// Modalidad 5: Modelos completos de exámenes PAU resueltos (Región de Murcia · 10 puntos)
function renderSolvedExams() {
  const exam = SOLVED_EXAMS.find((e) => e.id === state.activeExamId) || SOLVED_EXAMS[0];
  const getWork = (id) => ARTWORKS.find((w) => w.id === id);

  const b1Html = exam.blocks.bloque1.options.map((opt, idx) => {
    const w = getWork(opt.workId);
    return `
      <div class="exam-item-card">
        <div class="exam-item-head">
          <span class="exam-tag">${escapeHtml(opt.label)}</span>
          <h5>${escapeHtml(opt.topicTitle)}</h5>
        </div>
        <div class="exam-media-row">
          ${w && w.image ? `<div class="exam-thumb" data-exam-zoom="${escapeHtml(w.image)}" data-exam-cap="${escapeHtml(w.title + " — " + w.author)}"><img src="${escapeHtml(w.image)}" alt="${escapeHtml(w.title)}" loading="lazy" /></div>` : ""}
          <p class="exam-prompt">${escapeHtml(opt.prompt)}</p>
        </div>
        <button type="button" class="text-action exam-toggle-btn" data-target="sol-b1-${idx}">Mostrar solución modelo</button>
        <div id="sol-b1-${idx}" class="exam-solution" hidden>
          <p>${escapeHtml(opt.solution.a)}</p>
          <p>${escapeHtml(opt.solution.b)}</p>
          <p style="margin-bottom:0;">${escapeHtml(opt.solution.c)}</p>
        </div>
      </div>
    `;
  }).join("");

  const b2Html = exam.blocks.bloque2.laminas.map((lam, idx) => {
    const w = getWork(lam.workId);
    return `
      <div class="exam-item-card">
        <div class="exam-item-head">
          <span class="exam-tag">${escapeHtml(lam.label)}</span>
          <h5>${w ? escapeHtml(w.title) : "Lámina PAU"}</h5>
        </div>
        ${w && w.image ? `<div class="exam-lamina-img" data-exam-zoom="${escapeHtml(w.image)}" data-exam-cap="${escapeHtml(w.title + " — " + w.author)}"><img src="${escapeHtml(w.image)}" alt="${escapeHtml(w.title)}" loading="lazy" /></div>` : ""}
        <button type="button" class="text-action exam-toggle-btn" data-target="sol-b2-${idx}">Mostrar comentario resuelto</button>
        <div id="sol-b2-${idx}" class="exam-solution" hidden>
          <p>${escapeHtml(lam.solution.a)}</p>
          <p>${escapeHtml(lam.solution.b)}</p>
          <p style="margin-bottom:0;">${escapeHtml(lam.solution.c)}</p>
        </div>
      </div>
    `;
  }).join("");

  const b3Html = exam.blocks.bloque3.options.map((opt, idx) => {
    const wl = getWork(opt.leftWorkId);
    const wr = getWork(opt.rightWorkId);
    return `
      <div class="exam-item-card">
        <div class="exam-item-head">
          <span class="exam-tag">${escapeHtml(opt.label)}</span>
          <h5>${escapeHtml(opt.title)}</h5>
        </div>
        <div class="exam-pair-grid">
          ${wl && wl.image ? `<div class="exam-pair-img" data-exam-zoom="${escapeHtml(wl.image)}" data-exam-cap="${escapeHtml(wl.title)}"><img src="${escapeHtml(wl.image)}" alt="${escapeHtml(wl.title)}" loading="lazy" /><span>Obra A</span></div>` : ""}
          ${wr && wr.image ? `<div class="exam-pair-img" data-exam-zoom="${escapeHtml(wr.image)}" data-exam-cap="${escapeHtml(wr.title)}"><img src="${escapeHtml(wr.image)}" alt="${escapeHtml(wr.title)}" loading="lazy" /><span>Obra B</span></div>` : ""}
        </div>
        <button type="button" class="text-action exam-toggle-btn" data-target="sol-b3-${idx}">Mostrar comparativa resuelta</button>
        <div id="sol-b3-${idx}" class="exam-solution" hidden>
          <p>${escapeHtml(opt.solution.a)}</p>
          <p style="margin-bottom:0;">${escapeHtml(opt.solution.b)}</p>
        </div>
      </div>
    `;
  }).join("");

  const b4Html = exam.blocks.bloque4.items.map((it, idx) => `
    <div class="exam-b4-item">
      <div class="exam-b4-head">
        <span class="exam-tag">${it.number}. ${escapeHtml(it.type)}</span>
      </div>
      ${it.image ? `<div class="exam-b4-img" data-exam-zoom="${escapeHtml(it.image)}" data-exam-cap="Cuestión ${it.number} · Bloque IV"><img src="${escapeHtml(it.image)}" alt="Imagen cuestión ${it.number}" loading="lazy" /></div>` : ""}
      <p class="exam-prompt">${escapeHtml(it.prompt)}</p>
      <button type="button" class="text-action exam-toggle-btn" data-target="sol-b4-${idx}">Mostrar respuesta</button>
      <div id="sol-b4-${idx}" class="exam-solution" hidden>
        <p style="margin:0;">${escapeHtml(it.answer)}</p>
      </div>
    </div>
  `).join("");

  el("test-workspace").innerHTML = `
    <div class="test-controls-row">
      <div class="segmented-control" id="exam-model-tabs" role="tablist" aria-label="Selector de modelo de examen PAU">
        ${SOLVED_EXAMS.map((m) => `
          <button type="button" class="seg-btn ${m.id === exam.id ? "is-active" : ""}" data-exam-id="${m.id}" role="tab" aria-selected="${m.id === exam.id}">
            ${escapeHtml(m.code)}
          </button>
        `).join("")}
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button type="button" id="exam-show-all" class="btn-primary">Mostrar todas las soluciones</button>
        <button type="button" id="exam-hide-all" class="text-action">Ocultar soluciones</button>
      </div>
    </div>

    <div class="exam-header-box">
      <h3>${escapeHtml(exam.code)} — ${escapeHtml(exam.title)}</h3>
      <p>${escapeHtml(exam.subtitle)}</p>
    </div>

    <section class="exam-block">
      <h4>${escapeHtml(exam.blocks.bloque1.title)}</h4>
      <p class="exam-instructions">${escapeHtml(exam.blocks.bloque1.instructions)}</p>
      <div class="exam-grid-2">${b1Html}</div>
    </section>

    <section class="exam-block">
      <h4>${escapeHtml(exam.blocks.bloque2.title)}</h4>
      <p class="exam-instructions">${escapeHtml(exam.blocks.bloque2.instructions)}</p>
      <div class="exam-grid-3">${b2Html}</div>
    </section>

    <section class="exam-block">
      <h4>${escapeHtml(exam.blocks.bloque3.title)}</h4>
      <p class="exam-instructions">${escapeHtml(exam.blocks.bloque3.instructions)}</p>
      <div class="exam-grid-2">${b3Html}</div>
    </section>

    <section class="exam-block">
      <h4>${escapeHtml(exam.blocks.bloque4.title)}</h4>
      <p class="exam-instructions">${escapeHtml(exam.blocks.bloque4.instructions)}</p>
      <div class="exam-b4-grid">${b4Html}</div>
    </section>
  `;

  el("exam-model-tabs").querySelectorAll("[data-exam-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeExamId = btn.dataset.examId;
      renderSolvedExams();
    });
  });

  el("test-workspace").querySelectorAll(".exam-toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const box = el(btn.dataset.target);
      if (!box) return;
      box.hidden = !box.hidden;
      btn.textContent = box.hidden ? "Mostrar solución" : "Ocultar solución";
    });
  });

  el("exam-show-all").addEventListener("click", () => {
    el("test-workspace").querySelectorAll(".exam-solution").forEach((box) => (box.hidden = false));
    el("test-workspace").querySelectorAll(".exam-toggle-btn").forEach((btn) => (btn.textContent = "Ocultar solución"));
  });

  el("exam-hide-all").addEventListener("click", () => {
    el("test-workspace").querySelectorAll(".exam-solution").forEach((box) => (box.hidden = true));
    el("test-workspace").querySelectorAll(".exam-toggle-btn").forEach((btn) => (btn.textContent = "Mostrar solución"));
  });

  el("test-workspace").querySelectorAll("[data-exam-zoom]").forEach((box) => {
    box.addEventListener("click", () => openLightbox(box.dataset.examZoom, box.dataset.examCap || "Lámina PAU"));
  });
}

// =========================================================
// ARRANQUE
// =========================================================
function boot() {
  initNavigation();
  renderPeriods();
  renderTopics();
  renderSchemas();
  initCatalog();
  initModalAndLightbox();
  initComparator();
  initGlossary();
  initTests();
}

boot();
