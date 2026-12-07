// Aplicación editorial modular de Historia del arte (PAU Región de Murcia)
// 7 módulos: Periodos y estilos, Línea del tiempo, Temas PAU, Catálogo, Comparador visual, Glosario ilustrado y Tests PAU

import { PERIODS, CONCEPTUAL_SCHEMAS } from "./data/periods.js";
import { PAU_TOPICS } from "./data/pau_topics.js";
import { ARTWORKS } from "./data/artworks.js";
import { OFFICIAL_COMPARISONS } from "./data/comparisons.js";
import { GLOSSARY_TERMS } from "./data/glossary.js";
import { QUIZ_QUESTIONS } from "./data/tests.js";
import { SOLVED_EXAMS } from "./data/solved_exams.js";
import { TIMELINE_ERAS, PERIOD_TIMELINE_META, HISTORICAL_MILESTONES } from "./data/timeline.js";

const STORAGE_KEY = "ha_pau_murcia_progress_v2";

function loadSavedProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { score: { hits: 0, misses: 0 }, mistakes: [] };
    const parsed = JSON.parse(raw);
    return {
      score: {
        hits: Number(parsed?.score?.hits) || 0,
        misses: Number(parsed?.score?.misses) || 0
      },
      mistakes: Array.isArray(parsed?.mistakes) ? parsed.mistakes.slice(0, 60) : []
    };
  } catch {
    return { score: { hits: 0, misses: 0 }, mistakes: [] };
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      score: state.score,
      mistakes: state.mistakes.slice(0, 60)
    }));
  } catch {
    // Sin bloqueo si el navegador restringe almacenamiento local
  }
}

const saved = loadSavedProgress();

const state = {
  activeSection: "periodos",
  activePeriodId: PERIODS[0].id,
  activePeriodTab: "sintesis", // sintesis | disciplinas | obras
  periodSearch: "",
  activeTopicId: PAU_TOPICS[0].id,
  activeSchemaId: CONCEPTUAL_SCHEMAS[0].id,
  compareLeftId: "david_donatello",
  compareRightId: "david_bernini",
  activeOfficialCompId: "comp3",
  catalogBlindMode: false,
  revealedBlindIds: new Set(),
  glossaryLetter: "all",
  testMode: "visual",
  score: saved.score,
  mistakes: saved.mistakes,
  visualCurrent: null,
  quizFilter: "global-20",
  quizIndex: 0,
  quizPool: [],
  matchItems: [],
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

function normalizeLetter(str) {
  return String(str || "")
    .trim()
    .charAt(0)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase();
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
  return `<div class="placeholder-box"><strong>Imagen pendiente</strong></div>`;
}

// =========================================================
// NAVEGACIÓN PRINCIPAL Y MÉTRICAS SINCRONIZADAS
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

  // Cálculo dinámico sincronizado de todas las métricas en portada
  const pauCount = ARTWORKS.filter((w) => w.category === "Obra PAU").length;
  const embCount = ARTWORKS.filter((w) => w.category === "Obra destacada").length;
  const topicsCount = PAU_TOPICS.length;
  const glossCount = GLOSSARY_TERMS.length;
  const periodsCount = PERIODS.length;
  const compCount = OFFICIAL_COMPARISONS.length;

  el("metric-pau").textContent = String(pauCount);
  el("metric-emb").textContent = String(embCount);
  el("metric-topics").textContent = String(topicsCount);
  el("metric-gloss").textContent = String(glossCount);

  const lead = el("masthead-lead");
  if (lead) {
    lead.textContent = `Guía editorial de estudio para la PAU de la Región de Murcia con ${periodsCount} periodos detallados, línea del tiempo interactiva, ${topicsCount} temas desarrollados, ${pauCount} obras PAU, ${embCount} obras destacadas, ${compCount} comparativas oficiales, ${glossCount} términos ilustrados y ${QUIZ_QUESTIONS.length} preguntas tipo test.`;
  }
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
  if (sectionId === "temas") {
    requestAnimationFrame(updateTopicTocProgress);
  }
}

// =========================================================
// MÓDULO 1: PERIODOS Y ESTILOS (CON BUSCADOR, BANNER Y PESTAÑAS)
// =========================================================
function initPeriods() {
  const searchInput = el("period-search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.periodSearch = e.target.value.trim().toLowerCase();
      renderPeriodsList();
    });
  }
  renderPeriods();
}

function renderPeriodsList() {
  const listEl = el("periods-list");
  const q = state.periodSearch;

  const filtered = PERIODS.filter((p) => {
    if (!q) return true;
    const meta = PERIOD_TIMELINE_META[p.id] || {};
    const hay = `${p.name} ${p.chronology} ${meta.shortArc || ""} ${p.focuses} ${p.pauTopic}`.toLowerCase();
    return hay.includes(q);
  });

  if (!filtered.length) {
    listEl.innerHTML = `<p style="padding:14px 8px;font-size:0.85rem;color:var(--ink-secondary);margin:0;">Sin coincidencias para «${escapeHtml(q)}».</p>`;
    return;
  }

  listEl.innerHTML = filtered.map((p) => {
    const meta = PERIOD_TIMELINE_META[p.id] || { num: "—", shortArc: p.chronology };
    const pauWorksCount = ARTWORKS.filter((w) => w.periodId === p.id && w.category === "Obra PAU").length;
    const totalWorksCount = ARTWORKS.filter((w) => w.periodId === p.id).length;
    const countLabel = pauWorksCount > 0 ? `${pauWorksCount} PAU` : `${totalWorksCount} ${totalWorksCount === 1 ? "obra" : "obras"}`;
    return `
      <button type="button" class="period-item ${p.id === state.activePeriodId ? "is-active" : ""}" data-period="${p.id}">
        <span class="period-item-num">${escapeHtml(meta.num)}</span>
        <span class="period-item-main">
          <span class="period-item-name">${escapeHtml(p.name)}</span>
          <span class="period-item-dates">${escapeHtml(meta.shortArc)}</span>
        </span>
        <span class="period-item-count">${escapeHtml(countLabel)}</span>
      </button>
    `;
  }).join("");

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
}

function renderPeriods() {
  renderPeriodsList();

  const active = PERIODS.find((x) => x.id === state.activePeriodId) || PERIODS[0];
  const meta = PERIOD_TIMELINE_META[active.id] || {};
  const works = ARTWORKS.filter((w) => w.periodId === active.id).sort((a, b) => a.sortYear - b.sortYear);
  const linkedTopics = (active.linkedTopicIds || [])
    .map((tid) => PAU_TOPICS.find((t) => t.id === tid))
    .filter(Boolean);

  let tabContentHtml = "";
  if (state.activePeriodTab === "sintesis") {
    tabContentHtml = `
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
        <strong>Temas PAU completos vinculados</strong>
        ${linkedTopics.map((t) => `<button type="button" class="text-action" style="align-self:flex-start;" data-open-topic="${t.id}">Estudiar ${escapeHtml(t.code)}: ${escapeHtml(t.title)}</button>`).join("")}
      </div>` : ""}
    `;
  } else if (state.activePeriodTab === "disciplinas") {
    tabContentHtml = `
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
    `;
  } else {
    tabContentHtml = `
      <div class="period-block">
        <h4>Obras PAU y obras destacadas del periodo (${works.length})</h4>
        <div class="period-works-grid">
          ${works.map((w) => `
            <button type="button" class="period-work-card" data-open-work="${w.id}">
              <span class="period-work-thumb">${renderArtworkImage(w)}</span>
              <span class="period-work-info">
                <strong>${escapeHtml(w.title)}</strong>
                <span>${escapeHtml(w.author)} · ${escapeHtml(w.yearShort)}</span>
                <span class="${w.category === "Obra PAU" ? "period-work-pau" : ""}">${escapeHtml(w.category)} · ${escapeHtml(w.discipline)}</span>
              </span>
            </button>
          `).join("")}
        </div>
      </div>
      ${linkedTopics.length ? `
      <div class="period-topics-strip">
        <strong>Temas PAU vinculados a este repertorio</strong>
        ${linkedTopics.map((t) => `<button type="button" class="text-action" style="align-self:flex-start;" data-open-topic="${t.id}">Abrir ${escapeHtml(t.code)}: ${escapeHtml(t.title)}</button>`).join("")}
      </div>` : ""}
    `;
  }

  el("period-detail").innerHTML = `
    ${meta.bannerImage ? `
    <figure class="period-banner-wrap">
      <div class="period-banner-img-box" id="period-banner-zoom">
        <img src="${escapeHtml(meta.bannerImage)}" alt="${escapeHtml(meta.bannerCaption || active.name)}" />
      </div>
      <figcaption class="period-banner-caption">${escapeHtml(meta.bannerCaption || active.name)}</figcaption>
    </figure>` : ""}
    <div class="period-body-pad">
      <h3>${escapeHtml(active.name)}</h3>
      <p class="period-meta-line">${escapeHtml(active.chronology)} · ${escapeHtml(active.pauTopic)}</p>
      <div class="period-subtabs" role="tablist" aria-label="Apartados del periodo">
        <button type="button" class="period-subtab ${state.activePeriodTab === "sintesis" ? "is-active" : ""}" data-ptab="sintesis" role="tab" aria-selected="${state.activePeriodTab === "sintesis"}">Síntesis y contexto</button>
        <button type="button" class="period-subtab ${state.activePeriodTab === "disciplinas" ? "is-active" : ""}" data-ptab="disciplinas" role="tab" aria-selected="${state.activePeriodTab === "disciplinas"}">Características por disciplina</button>
        <button type="button" class="period-subtab ${state.activePeriodTab === "obras" ? "is-active" : ""}" data-ptab="obras" role="tab" aria-selected="${state.activePeriodTab === "obras"}">Obras PAU y destacadas (${works.length})</button>
      </div>
      ${tabContentHtml}
    </div>
  `;

  const bannerZoom = el("period-banner-zoom");
  if (bannerZoom && meta.bannerImage) {
    bannerZoom.addEventListener("click", () => openLightbox(meta.bannerImage, meta.bannerCaption || active.name));
  }

  el("period-detail").querySelectorAll("[data-ptab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activePeriodTab = btn.dataset.ptab;
      renderPeriods();
    });
  });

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
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.label + " · " + item.monument)}" loading="lazy" />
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
      frame.addEventListener("click", () => openLightbox(item.image, `${item.label} · ${item.monument}`));
    }
  });
}

// =========================================================
// MÓDULO 2: LÍNEA DEL TIEMPO INTERACTIVA (3 CAPAS)
// =========================================================
function initTimeline() {
  const eraBox = el("timeline-era-jumps");
  eraBox.innerHTML = TIMELINE_ERAS.map((era, idx) => `
    <button type="button" class="seg-btn ${idx === 0 ? "is-active" : ""}" data-era-period="${era.startPeriod}">${escapeHtml(era.label)}</button>
  `).join("");

  eraBox.querySelectorAll("[data-era-period]").forEach((btn) => {
    btn.addEventListener("click", () => {
      eraBox.querySelectorAll("[data-era-period]").forEach((b) => b.classList.toggle("is-active", b === btn));
      // Restablecer filtros si el periodo destino está oculto
      if (el("tl-filter-period").value !== "all") {
        el("tl-filter-period").value = "all";
        renderTimeline();
      }
      const targetCol = el("timeline-track").querySelector(`[data-tl-period="${btn.dataset.eraPeriod}"]`);
      const vp = el("timeline-viewport");
      if (targetCol && vp) {
        vp.scrollTo({ left: Math.max(0, targetCol.offsetLeft - 24), behavior: "smooth" });
      }
    });
  });

  const periodSel = el("tl-filter-period");
  periodSel.innerHTML = `<option value="all">Todos los periodos (14)</option>` +
    PERIODS.map((p) => {
      const m = PERIOD_TIMELINE_META[p.id] || {};
      return `<option value="${p.id}">${escapeHtml(m.num || "")} · ${escapeHtml(p.name)}</option>`;
    }).join("");

  const centuries = Array.from(new Set(ARTWORKS.map((w) => w.century)));
  const centSel = el("tl-filter-century");
  centSel.innerHTML = `<option value="all">Todos los siglos</option>` +
    centuries.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");

  ["tl-filter-period", "tl-filter-discipline", "tl-filter-century"].forEach((id) => {
    el(id).addEventListener("change", renderTimeline);
  });

  el("tl-reset").addEventListener("click", () => {
    el("tl-filter-period").value = "all";
    el("tl-filter-discipline").value = "all";
    el("tl-filter-century").value = "all";
    renderTimeline();
    el("timeline-viewport").scrollTo({ left: 0, behavior: "smooth" });
  });

  const vp = el("timeline-viewport");
  el("tl-scroll-left").addEventListener("click", () => {
    vp.scrollBy({ left: -520, behavior: "smooth" });
  });
  el("tl-scroll-right").addEventListener("click", () => {
    vp.scrollBy({ left: 520, behavior: "smooth" });
  });

  // Desplazamiento horizontal suave con la rueda del ratón sobre el eje
  vp.addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      const maxScroll = vp.scrollWidth - vp.clientWidth;
      if (maxScroll > 0) {
        e.preventDefault();
        vp.scrollLeft += e.deltaY * 1.15;
      }
    }
  }, { passive: false });

  // Arrastre táctil / ratón sobre la pista horizontal
  let isDown = false;
  let startX = 0;
  let scrollStart = 0;
  vp.addEventListener("mousedown", (e) => {
    if (e.target.closest("button")) return;
    isDown = true;
    vp.classList.add("is-dragging");
    startX = e.pageX - vp.offsetLeft;
    scrollStart = vp.scrollLeft;
  });
  window.addEventListener("mouseup", () => {
    isDown = false;
    vp.classList.remove("is-dragging");
  });
  vp.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - vp.offsetLeft;
    vp.scrollLeft = scrollStart - (x - startX) * 1.3;
  });

  renderTimeline();
}

function renderTimeline() {
  const periodVal = el("tl-filter-period").value;
  const discVal = el("tl-filter-discipline").value;
  const centVal = el("tl-filter-century").value;

  const visiblePeriods = PERIODS.filter((p) => periodVal === "all" || p.id === periodVal);
  let totalShownWorks = 0;
  const colsHtml = [];

  visiblePeriods.forEach((p) => {
    const meta = PERIOD_TIMELINE_META[p.id] || { num: "—", shortArc: p.chronology };
    const works = ARTWORKS
      .filter((w) => {
        if (w.periodId !== p.id) return false;
        if (discVal !== "all" && w.discipline !== discVal) return false;
        if (centVal !== "all" && w.century !== centVal) return false;
        return true;
      })
      .sort((a, b) => a.sortYear - b.sortYear);

    // Si hay filtro de disciplina o siglo activo y este periodo no tiene obras, omitirlo para mayor claridad
    if ((discVal !== "all" || centVal !== "all") && !works.length) return;

    totalShownWorks += works.length;
    const milestones = HISTORICAL_MILESTONES.filter((m) => m.periodId === p.id);

    colsHtml.push(`
      <div class="tl-period-column" data-tl-period="${p.id}">
        <div class="tl-period-band">
          <h3>${escapeHtml(meta.num)} · ${escapeHtml(p.name)}</h3>
          <span class="tl-period-arc">${escapeHtml(meta.shortArc)}</span>
        </div>

        <div class="tl-milestones-row" aria-label="Hitos históricos del periodo">
          ${milestones.map((m) => `
            <div class="tl-milestone">
              <span class="tl-milestone-year">${escapeHtml(m.yearLabel)}</span>
              <strong>${escapeHtml(m.title)}</strong>
              <p>${escapeHtml(m.note)}</p>
            </div>
          `).join("")}
        </div>

        <div class="tl-axis-line" aria-hidden="true"></div>

        <div class="tl-works-row">
          ${works.map((w) => `
            <button type="button" class="tl-work-card" data-tl-work="${w.id}">
              <span class="tl-work-thumb">${renderArtworkImage(w)}</span>
              <span class="tl-work-body">
                <span class="tl-date">${escapeHtml(w.yearShort)}</span>
                <strong>${escapeHtml(w.title)}</strong>
                <span class="tl-work-author">${escapeHtml(w.author)}</span>
                <span class="tl-work-disc">${escapeHtml(w.discipline)} · ${escapeHtml(w.category)}</span>
              </span>
            </button>
          `).join("")}
        </div>
      </div>
    `);
  });

  el("tl-count").textContent = `Mostrando ${totalShownWorks} obras en ${colsHtml.length} periodos sincronizados con ${HISTORICAL_MILESTONES.length} hitos históricos`;

  if (!colsHtml.length) {
    el("timeline-track").innerHTML = `<p style="padding:18px;color:var(--ink-secondary);margin:0;">No hay obras que coincidan con esa combinación de filtros cronológicos.</p>`;
    return;
  }

  el("timeline-track").innerHTML = colsHtml.join("");
  el("timeline-track").querySelectorAll("[data-tl-work]").forEach((btn) => {
    btn.addEventListener("click", () => openArtworkModal(btn.dataset.tlWork));
  });
}

// =========================================================
// MÓDULO 3: TEMAS PAU (CON ÍNDICE LATERAL FLOTANTE Y PROGRESO)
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
    <p class="topics-group-label">Temas complementarios (${extraTopics.length})</p>
    ${extraTopics.map(renderBtn).join("")}
  `;

  listEl.querySelectorAll("[data-topic]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeTopicId = btn.dataset.topic;
      renderTopics();
      if (window.innerWidth <= 960) {
        el("topic-detail").scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  const active = PAU_TOPICS.find((t) => t.id === state.activeTopicId) || PAU_TOPICS[0];
  const linkedWorks = (active.linkedWorkIds || [])
    .map((id) => ARTWORKS.find((w) => w.id === id))
    .filter(Boolean);

  el("topic-detail").innerHTML = `
    <div class="topic-detail-top">
      <span class="topic-kicker-line">${active.official ? "Tema oficial PAU Región de Murcia · Bloque I (3 puntos)" : "Tema complementario del temario PAU · Bloque I"}</span>
      <button type="button" id="topic-print-btn" class="text-action">Imprimir tema (A4)</button>
    </div>
    <h3>${escapeHtml(active.code)}: ${escapeHtml(active.title)}</h3>
    <p class="topic-meta">${escapeHtml(active.chronology)} · ${escapeHtml(getPeriodName(active.periodId))}</p>

    <div class="topic-prompt-box">
      <strong>Enunciado tipo examen PAU.</strong> ${escapeHtml(active.examPrompt)}
    </div>

    <div class="topic-section" id="topic-sec-a">
      <h4>${escapeHtml(active.partA.heading)}</h4>
      ${active.partA.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
    </div>

    <div class="topic-section" id="topic-sec-b">
      <h4>${escapeHtml(active.partB.heading)}</h4>
      ${active.partB.subsections.map((sub) => `
        <h5>${escapeHtml(sub.title)}</h5>
        <p>${escapeHtml(sub.text)}</p>
      `).join("")}
    </div>

    <div class="topic-section" id="topic-sec-c">
      <h4>${escapeHtml(active.partC.heading)}</h4>
      ${active.partC.subsections.map((sub) => `
        <h5>${escapeHtml(sub.title)}</h5>
        <p>${escapeHtml(sub.text)}</p>
      `).join("")}
      <div class="topic-conclusion">
        <p><strong>Conclusión y trascendencia.</strong> ${escapeHtml(active.partC.conclusion)}</p>
      </div>
    </div>

    ${linkedWorks.length ? `
    <div class="topic-linked-works" id="topic-sec-works">
      <h4>Obras fundamentales integradas (${linkedWorks.length})</h4>
      <div class="topic-works-row">
        ${linkedWorks.map((w) => `
          <button type="button" class="topic-work-chip" data-open-work="${w.id}">
            ${renderArtworkImage(w)}
            <strong>${escapeHtml(w.title)}</strong>
            <span>${escapeHtml(w.author)} · ${escapeHtml(w.yearShort)}</span>
          </button>
        `).join("")}
      </div>
    </div>` : ""}

    <div class="topic-checklist" id="topic-sec-keys">
      <h4>Claves imprescindibles de evaluación PAU</h4>
      <ol>
        ${active.examChecklist.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}
      </ol>
    </div>
  `;

  el("topic-print-btn").addEventListener("click", () => window.print());
  el("topic-detail").querySelectorAll("[data-open-work]").forEach((btn) => {
    btn.addEventListener("click", () => openArtworkModal(btn.dataset.openWork));
  });

  // Renderizar índice lateral flotante (TOC) con enlaces de salto instantáneo
  const tocItems = [
    { id: "topic-sec-a", label: "1. Marco histórico y contexto (1,50 p.)" },
    { id: "topic-sec-b", label: "2. Características y técnica (1,00 p.)" },
    { id: "topic-sec-c", label: "3. Evolución, tipologías y síntesis (0,50 p.)" }
  ];
  if (linkedWorks.length) {
    tocItems.push({ id: "topic-sec-works", label: `4. Obras vinculadas (${linkedWorks.length})` });
  }
  tocItems.push({ id: "topic-sec-keys", label: "5. Claves de examen PAU" });

  el("topic-toc-rail").innerHTML = `
    <p class="topic-toc-title">Índice del tema</p>
    <div class="toc-progress-bar" aria-hidden="true"><div id="toc-progress-fill" class="toc-progress-fill"></div></div>
    <ul class="topic-toc-links">
      ${tocItems.map((it, idx) => `<li><a href="#${it.id}" class="${idx === 0 ? "is-active" : ""}" data-toc-link="${it.id}">${escapeHtml(it.label)}</a></li>`).join("")}
    </ul>
  `;

  updateTopicTocProgress();
}

function updateTopicTocProgress() {
  if (state.activeSection !== "temas") return;
  const detail = el("topic-detail");
  const fill = el("toc-progress-fill");
  if (!detail || !fill) return;

  const rect = detail.getBoundingClientRect();
  const totalScrollable = Math.max(1, detail.offsetHeight - window.innerHeight * 0.55);
  const passed = Math.min(totalScrollable, Math.max(0, -rect.top + 90));
  const pct = Math.round((passed / totalScrollable) * 100);
  fill.style.width = `${pct}%`;

  const links = el("topic-toc-rail").querySelectorAll("[data-toc-link]");
  let currentId = links[0]?.dataset.tocLink || "";
  links.forEach((a) => {
    const target = el(a.dataset.tocLink);
    if (target && target.getBoundingClientRect().top <= 140) {
      currentId = a.dataset.tocLink;
    }
  });
  links.forEach((a) => a.classList.toggle("is-active", a.dataset.tocLink === currentId));
}

window.addEventListener("scroll", updateTopicTocProgress, { passive: true });

// =========================================================
// MÓDULO 4: CATÁLOGO DE OBRAS (MODO CIEGO + MODAL 5 APARTADOS)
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

  el("catalog-blind-toggle").addEventListener("change", (e) => {
    state.catalogBlindMode = e.target.checked;
    state.revealedBlindIds.clear();
    renderCatalog();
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
      const hay = `${w.title} ${w.author} ${w.style} ${w.chronology} ${w.location} ${w.pauRef} ${w.identificacion} ${w.iconografia}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  el("catalog-count").textContent = `Mostrando ${filtered.length} de ${ARTWORKS.length} obras catalogadas`;

  if (!filtered.length) {
    el("catalog-grid").innerHTML = `<p style="color:var(--ink-secondary);grid-column:1/-1;">No se encontraron obras con los criterios seleccionados.</p>`;
    return;
  }

  el("catalog-grid").innerHTML = filtered.map((w) => {
    const isHidden = state.catalogBlindMode && !state.revealedBlindIds.has(w.id);
    return `
      <article class="artwork-card" data-work-id="${w.id}" tabindex="0" role="button" aria-label="${isHidden ? "Obra en modo repaso ciego" : "Abrir ficha de " + escapeHtml(w.title)}">
        <div class="artwork-thumb">
          ${renderArtworkImage(w)}
        </div>
        <div class="artwork-card-body">
          ${isHidden ? `
            <div class="blind-cover-box">
              <p>Identifica título, autor, cronología y estilo antes de revelar la ficha.</p>
              <button type="button" class="text-action" data-reveal-blind="${w.id}">Revelar datos</button>
            </div>
          ` : `
            <span class="card-meta-top">${escapeHtml(w.category)} · ${escapeHtml(w.discipline)}</span>
            <h3>${escapeHtml(w.title)}</h3>
            <p class="card-meta">${escapeHtml(w.author)} · ${escapeHtml(w.yearShort)}</p>
            <p class="card-meta">${escapeHtml(w.style)}</p>
          `}
        </div>
      </article>
    `;
  }).join("");

  el("catalog-grid").querySelectorAll("[data-reveal-blind]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      state.revealedBlindIds.add(btn.dataset.revealBlind);
      renderCatalog();
    });
  });

  el("catalog-grid").querySelectorAll(".artwork-card").forEach((card) => {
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

// =========================================================
// MODAL DE FICHA MUSEOGRÁFICA + 5 APARTADOS Y LIGHTBOX
// =========================================================
function initModalAndLightbox() {
  const modal = el("artwork-modal");
  el("modal-close").addEventListener("click", closeArtworkModal);
  el("modal-print-btn").addEventListener("click", () => window.print());
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeArtworkModal();
  });

  el("modal-compare-btn").addEventListener("click", () => {
    if (!state.modalWorkId) return;
    const work = ARTWORKS.find((w) => w.id === state.modalWorkId);
    state.compareLeftId = work.id;
    state.compareRightId = (work.comparables && work.comparables[0]) || "partenon";
    state.activeOfficialCompId = "";
    closeArtworkModal();
    syncComparatorSelectors();
    renderComparator();
    switchSection("comparador");
  });

  const lb = el("zoom-lightbox");
  el("lightbox-close").addEventListener("click", closeLightbox);
  lb.addEventListener("click", (e) => {
    if (e.target === lb || e.target === el("lightbox-canvas")) closeLightbox();
  });
  lb.querySelectorAll("[data-zoom]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const z = Number(btn.dataset.zoom);
      el("lightbox-img").style.transform = `scale(${z})`;
      lb.querySelectorAll("[data-zoom]").forEach((b) => b.classList.toggle("is-active", b === btn));
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!lb.hidden) closeLightbox();
      else if (!modal.hidden) closeArtworkModal();
    }
  });
}

function openArtworkModal(workId) {
  const w = ARTWORKS.find((x) => x.id === workId);
  if (!w) return;
  state.modalWorkId = w.id;

  el("modal-pau-ref").textContent = `${w.category} · ${w.pauRef}`;
  const creditLine = w.visualUrl
    ? `${escapeHtml(w.visualCredit)} (<a href="${escapeHtml(w.visualUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent);">fuente verificada</a>)`
    : escapeHtml(w.visualCredit);

  el("modal-body").innerHTML = `
    <div class="detail-header">
      <div>
        <div class="detail-image-frame" id="modal-image-zoom" title="Haz clic para ampliar en alta resolución">
          ${renderArtworkImage(w)}
        </div>
        <p class="detail-caption">${escapeHtml(w.title)} (${escapeHtml(w.author)}, ${escapeHtml(w.chronology)}). ${creditLine}</p>
        ${w.image ? `<button type="button" id="modal-open-zoom" class="text-action" style="margin-top:6px;">Ampliar en alta resolución (lupa)</button>` : ""}
      </div>
      <div class="detail-title-col">
        <h2 id="modal-title">${escapeHtml(w.title)}</h2>
        <dl class="detail-meta-list">
          <dt>Autor</dt><dd>${escapeHtml(w.author)}</dd>
          <dt>Cronología</dt><dd>${escapeHtml(w.chronology)}</dd>
          <dt>Estilo o periodo</dt><dd>${escapeHtml(w.style)} · ${escapeHtml(getPeriodName(w.periodId))}</dd>
          <dt>Disciplina</dt><dd>${escapeHtml(w.discipline)}</dd>
          <dt>Ubicación actual</dt><dd>${escapeHtml(w.location)}</dd>
          <dt>Técnica y materiales</dt><dd>${escapeHtml(w.technique)}</dd>
          <dt>Dimensiones</dt><dd>${escapeHtml(w.dimensions)}</dd>
        </dl>
      </div>
    </div>

    <div class="commentary-sections">
      <div class="commentary-block">
        <h3>1. Contexto histórico-artístico y función</h3>
        <p>${escapeHtml(w.identificacion)} ${escapeHtml(w.contexto)}</p>
      </div>
      <div class="commentary-block">
        <h3>2. Análisis formal y técnico</h3>
        <p>${escapeHtml(w.analisisFormal)}</p>
      </div>
      <div class="commentary-block">
        <h3>3. Iconografía e iconología</h3>
        <p>${escapeHtml(w.iconografia)}</p>
      </div>
      <div class="commentary-block">
        <h3>4. Antecedentes e influencias posteriores</h3>
        <p>${escapeHtml(w.antecedentes)} ${escapeHtml(w.trascendencia)}</p>
      </div>
      <div class="commentary-block is-pau-keys">
        <h3>5. Claves de examen PAU</h3>
        <p>${escapeHtml(w.clavesPau)}</p>
      </div>
    </div>
  `;

  if (w.image) {
    const triggerZoom = () => openLightbox(w.image, `${w.title} · ${w.author} (${w.chronology})`);
    el("modal-image-zoom").addEventListener("click", triggerZoom);
    el("modal-open-zoom").addEventListener("click", triggerZoom);
  }

  el("artwork-modal").hidden = false;
  document.body.style.overflow = "hidden";
}

function closeArtworkModal() {
  el("artwork-modal").hidden = true;
  document.body.style.overflow = "";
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

function closeLightbox() {
  el("zoom-lightbox").hidden = true;
}

// =========================================================
// MÓDULO 5: COMPARADOR VISUAL EN PROFUNDIDAD
// =========================================================
function initComparator() {
  const compSel = el("official-comp-select");
  compSel.innerHTML = OFFICIAL_COMPARISONS.map((c) =>
    `<option value="${c.id}">${escapeHtml(c.code)}: ${escapeHtml(c.title)}</option>`
  ).join("");
  compSel.value = state.activeOfficialCompId;

  const leftSel = el("compare-left");
  const rightSel = el("compare-right");
  const opts = ARTWORKS.map((w) => `<option value="${w.id}">${escapeHtml(w.title)} (${escapeHtml(w.author)})</option>`).join("");
  leftSel.innerHTML = opts;
  rightSel.innerHTML = opts;

  el("load-official-comp").addEventListener("click", () => {
    const found = OFFICIAL_COMPARISONS.find((c) => c.id === compSel.value);
    if (!found) return;
    state.activeOfficialCompId = found.id;
    state.compareLeftId = found.leftId;
    state.compareRightId = found.rightId;
    syncComparatorSelectors();
    renderComparator();
  });

  leftSel.addEventListener("change", () => {
    state.compareLeftId = leftSel.value;
    state.activeOfficialCompId = "";
    renderComparator();
  });

  rightSel.addEventListener("change", () => {
    state.compareRightId = rightSel.value;
    state.activeOfficialCompId = "";
    renderComparator();
  });

  syncComparatorSelectors();
  renderComparator();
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
  const official = OFFICIAL_COMPARISONS.find(
    (c) => (c.leftId === left.id && c.rightId === right.id) || (c.leftId === right.id && c.rightId === left.id)
  );

  const tableRows = official
    ? official.rows.map(([crit, a, b]) => `
        <tr>
          <th scope="row">${escapeHtml(crit)}</th>
          <td>${escapeHtml(a)}</td>
          <td>${escapeHtml(b)}</td>
        </tr>
      `).join("")
    : `
      <tr><th scope="row">Contexto y función</th><td>${escapeHtml(left.contexto)}</td><td>${escapeHtml(right.contexto)}</td></tr>
      <tr><th scope="row">Tipología y composición</th><td>${escapeHtml(left.discipline)} · ${escapeHtml(left.style)} (${escapeHtml(left.chronology)}).</td><td>${escapeHtml(right.discipline)} · ${escapeHtml(right.style)} (${escapeHtml(right.chronology)}).</td></tr>
      <tr><th scope="row">Tratamiento de la luz y el color</th><td>${escapeHtml(left.technique)}</td><td>${escapeHtml(right.technique)}</td></tr>
      <tr><th scope="row">Anatomía y espacio</th><td>${escapeHtml(left.analisisFormal)}</td><td>${escapeHtml(right.analisisFormal)}</td></tr>
      <tr><th scope="row">Significado e iconografía</th><td>${escapeHtml(left.iconografia)}</td><td>${escapeHtml(right.iconografia)}</td></tr>
    `;

  const thirdNote = official && official.thirdId
    ? `<p style="margin:8px 0 0;font-size:0.85rem;">Esta comparativa PAU incluye también el <strong>David de Miguel Ángel</strong> (1501–1504). <button type="button" class="text-action" id="swap-michelangelo">Cargar David de Miguel Ángel a la derecha</button></p>`
    : "";

  const essayHtml = official && official.essayParagraphs
    ? `
      <div class="compare-essay">
        <h3>Ensayo comparativo desarrollado</h3>
        ${official.essayParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
      </div>
    `
    : `
      <div class="compare-essay">
        <h3>Síntesis comparada entre ambas obras</h3>
        <p>El cotejo entre ${escapeHtml(left.title)} (${escapeHtml(left.author)}, ${escapeHtml(left.chronology)}) y ${escapeHtml(right.title)} (${escapeHtml(right.author)}, ${escapeHtml(right.chronology)}) permite contrastar dos soluciones históricas distintas: mientras la primera responde a las claves de ${escapeHtml(left.style.toLowerCase())}, la segunda materializa la sensibilidad y recursos técnicos de ${escapeHtml(right.style.toLowerCase())}.</p>
        <p>${escapeHtml(left.trascendencia)} En paralelo, ${escapeHtml(right.trascendencia)}</p>
      </div>
    `;

  el("comparator-stage").innerHTML = `
    <div style="display:flex;justify-content:flex-end;margin-bottom:12px;">
      <button type="button" id="compare-print-btn" class="text-action">Imprimir comparativa (A4)</button>
    </div>
    ${official ? `<div class="compare-synthesis"><p style="margin:0;"><strong>${escapeHtml(official.code)}: síntesis comparativa.</strong> ${escapeHtml(official.synthesis)}</p>${thirdNote}</div>` : ""}
    <div class="compare-visual-pair">
      <div class="compare-pane">
        <div class="compare-pane-img" data-zoom-work="${left.id}">${renderArtworkImage(left)}</div>
        <h3>${escapeHtml(left.title)}</h3>
        <p>${escapeHtml(left.author)} · ${escapeHtml(left.chronology)} · ${escapeHtml(left.style)}</p>
        <div style="display:flex;gap:14px;flex-wrap:wrap;">
          <button type="button" class="text-action" data-zoom-work="${left.id}">Ampliar detalle</button>
          <button type="button" class="text-action" data-open-comp-work="${left.id}">Abrir ficha completa</button>
        </div>
      </div>
      <div class="compare-pane">
        <div class="compare-pane-img" data-zoom-work="${right.id}">${renderArtworkImage(right)}</div>
        <h3>${escapeHtml(right.title)}</h3>
        <p>${escapeHtml(right.author)} · ${escapeHtml(right.chronology)} · ${escapeHtml(right.style)}</p>
        <div style="display:flex;gap:14px;flex-wrap:wrap;">
          <button type="button" class="text-action" data-zoom-work="${right.id}">Ampliar detalle</button>
          <button type="button" class="text-action" data-open-comp-work="${right.id}">Abrir ficha completa</button>
        </div>
      </div>
    </div>
    <table class="compare-table">
      <thead>
        <tr>
          <th scope="col">Criterio evaluable PAU</th>
          <th scope="col">${escapeHtml(left.title)}</th>
          <th scope="col">${escapeHtml(right.title)}</th>
        </tr>
      </thead>
      <tbody>${tableRows}</tbody>
    </table>
    ${essayHtml}
  `;

  el("compare-print-btn").addEventListener("click", () => window.print());

  el("comparator-stage").querySelectorAll("[data-zoom-work]").forEach((box) => {
    const work = ARTWORKS.find((w) => w.id === box.dataset.zoomWork);
    if (work && work.image) {
      box.addEventListener("click", () => openLightbox(work.image, `${work.title} · ${work.author}`));
    }
  });

  el("comparator-stage").querySelectorAll("[data-open-comp-work]").forEach((btn) => {
    btn.addEventListener("click", () => openArtworkModal(btn.dataset.openCompWork));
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
// MÓDULO 6: GLOSARIO ILUSTRADO (CON ÍNDICE ALFABÉTICO A–Z)
// =========================================================
function initGlossary() {
  el("glossary-search").addEventListener("input", renderGlossary);
  el("glossary-discipline").addEventListener("change", renderGlossary);
  el("glossary-reset").addEventListener("click", () => {
    el("glossary-search").value = "";
    el("glossary-discipline").value = "all";
    state.glossaryLetter = "all";
    renderGlossaryAlphaBar();
    renderGlossary();
  });
  renderGlossaryAlphaBar();
  renderGlossary();
}

function renderGlossaryAlphaBar() {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const present = new Set(GLOSSARY_TERMS.map((t) => normalizeLetter(t.term)));

  el("glossary-alpha-bar").innerHTML =
    `<button type="button" class="alpha-btn ${state.glossaryLetter === "all" ? "is-active" : ""}" data-letter="all">Todas</button>` +
    letters.map((l) => `
      <button type="button" class="alpha-btn ${state.glossaryLetter === l ? "is-active" : ""}" data-letter="${l}" ${present.has(l) ? "" : "disabled"}>${l}</button>
    `).join("");

  el("glossary-alpha-bar").querySelectorAll("[data-letter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.glossaryLetter = btn.dataset.letter;
      renderGlossaryAlphaBar();
      renderGlossary();
    });
  });
}

function renderGlossary() {
  const q = el("glossary-search").value.trim().toLowerCase();
  const disc = el("glossary-discipline").value;

  const filtered = GLOSSARY_TERMS.filter((t) => {
    if (disc !== "all" && t.discipline !== disc) return false;
    if (state.glossaryLetter !== "all" && normalizeLetter(t.term) !== state.glossaryLetter) return false;
    if (q) {
      const hay = `${t.term} ${t.definition} ${t.example} ${t.discipline}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  el("glossary-count").textContent = `Mostrando ${filtered.length} de ${GLOSSARY_TERMS.length} términos oficiales del vocabulario PAU`;

  if (!filtered.length) {
    el("glossary-grid").innerHTML = `<p style="color:var(--ink-secondary);grid-column:1/-1;">No se encontraron términos con ese filtro.</p>`;
    return;
  }

  el("glossary-grid").innerHTML = filtered.map((t, idx) => `
    <article class="glossary-entry">
      <div class="glossary-media" data-gloss-idx="${idx}" title="Ampliar fotografía">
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
      box.addEventListener("click", () => openLightbox(item.image, `${item.term} · ${item.imageCaption || item.example}`));
    }
  });
}

// =========================================================
// MÓDULO 7: TESTS PAU (6 MODALIDADES + PERSISTENCIA LOCALSTORAGE)
// =========================================================
function initTests() {
  state.vocabPool = shuffle(GLOSSARY_TERMS);
  updateScoreStrip();
  renderMistakes();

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
    saveProgress();
    updateScoreStrip();
  });

  el("clear-mistakes").addEventListener("click", () => {
    state.mistakes = [];
    saveProgress();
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
  saveProgress();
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
  else if (state.testMode === "match") renderMatchingTest();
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
        <strong>Identificación visual rápida</strong>
        <p style="margin:4px 0 0;color:var(--ink-secondary);font-size:0.85rem;">Observa la obra sin ficha e identifica correctamente su título, autoría y cronología.</p>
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
              <strong>${escapeHtml(opt.title)}</strong> · ${escapeHtml(opt.author)} (${escapeHtml(opt.yearShort)})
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
      recordResult(isOk, isOk ? "" : `Identificación visual: ${work.title} (${work.author}, ${work.chronology} · ${work.style}).`);
      el("visual-feedback").innerHTML = `
        <div class="quiz-feedback ${isOk ? "ok" : "err"}">
          <p style="margin:0 0 6px;"><strong>${isOk ? "Identificación correcta." : "Respuesta incorrecta."}</strong></p>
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
      recordResult(ok, ok ? "" : `Test (${q.styleLabel}): ${q.question} Respuesta correcta: ${q.options[q.correctIndex]}`);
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

// Modalidad 3: Emparejamiento de autor, obra y periodo (nueva)
function buildMatchSet() {
  // Seleccionar 5 obras de autores distintos para evitar ambigüedades
  const shuffled = shuffle(ARTWORKS.filter((w) => w.image));
  const picked = [];
  const usedAuthors = new Set();
  for (const w of shuffled) {
    if (!usedAuthors.has(w.author)) {
      picked.push(w);
      usedAuthors.add(w.author);
    }
    if (picked.length === 5) break;
  }
  state.matchItems = picked;
}

function renderMatchingTest() {
  if (!state.matchItems.length) buildMatchSet();
  const items = state.matchItems;
  const authorChoices = shuffle(items.map((w) => w.author));
  const periodChoices = Array.from(new Set(items.map((w) => w.periodId)))
    .map((pid) => ({ id: pid, name: getPeriodName(pid) }));

  // Añadir 2 periodos distractores para mayor rigor si hay pocos distintos
  for (const p of shuffle(PERIODS)) {
    if (periodChoices.length >= 6) break;
    if (!periodChoices.some((x) => x.id === p.id)) {
      periodChoices.push({ id: p.id, name: p.name });
    }
  }
  const sortedPeriods = shuffle(periodChoices);

  el("test-workspace").innerHTML = `
    <div class="test-controls-row">
      <div>
        <strong>Emparejamiento de autor, obra y periodo</strong>
        <p style="margin:4px 0 0;color:var(--ink-secondary);font-size:0.85rem;">Asocia cada obra del repertorio con su autoría y su periodo artístico correspondiente y pulsa corregir.</p>
      </div>
      <button type="button" id="match-new-set" class="btn-secondary">Nueva serie de 5 obras</button>
    </div>

    <div class="match-board" id="match-board">
      ${items.map((w, i) => `
        <div class="match-row" data-match-row="${i}">
          <div class="match-thumb">${renderArtworkImage(w)}</div>
          <div class="match-title">${escapeHtml(w.title)}</div>
          <select data-match-author="${i}" aria-label="Autor de ${escapeHtml(w.title)}">
            <option value="">Seleccionar autor...</option>
            ${authorChoices.map((a) => `<option value="${escapeHtml(a)}">${escapeHtml(a)}</option>`).join("")}
          </select>
          <select data-match-period="${i}" aria-label="Periodo de ${escapeHtml(w.title)}">
            <option value="">Seleccionar periodo...</option>
            ${sortedPeriods.map((p) => `<option value="${p.id}">${escapeHtml(p.name)}</option>`).join("")}
          </select>
        </div>
      `).join("")}
    </div>

    <div class="quiz-next-row" style="margin-top:18px;">
      <button type="button" id="match-check-btn" class="btn-primary">Corregir emparejamiento</button>
    </div>
    <div id="match-feedback"></div>
  `;

  el("match-new-set").addEventListener("click", () => {
    buildMatchSet();
    renderMatchingTest();
  });

  el("match-check-btn").addEventListener("click", () => {
    let okCount = 0;
    const details = [];
    items.forEach((w, i) => {
      const aSel = el("match-board").querySelector(`[data-match-author="${i}"]`);
      const pSel = el("match-board").querySelector(`[data-match-period="${i}"]`);
      const row = el("match-board").querySelector(`[data-match-row="${i}"]`);
      aSel.disabled = true;
      pSel.disabled = true;

      const isOk = aSel.value === w.author && pSel.value === w.periodId;
      row.classList.add(isOk ? "is-ok" : "is-err");
      if (isOk) {
        okCount += 1;
        recordResult(true);
      } else {
        recordResult(false, `Emparejamiento: ${w.title} corresponde a ${w.author} (${getPeriodName(w.periodId)}).`);
        details.push(`<li><strong>${escapeHtml(w.title)}:</strong> ${escapeHtml(w.author)} · ${escapeHtml(getPeriodName(w.periodId))} (${escapeHtml(w.yearShort)}).</li>`);
      }
    });

    el("match-check-btn").disabled = true;
    el("match-feedback").innerHTML = `
      <div class="quiz-feedback ${okCount === items.length ? "ok" : "err"}">
        <p style="margin:0 0 6px;"><strong>Resultado: ${okCount} de ${items.length} emparejamientos exactos.</strong></p>
        ${details.length ? `<ul style="margin:0;padding-left:18px;">${details.join("")}</ul>` : `<p style="margin:0;">Excelente dominio de autores y periodos del repertorio PAU.</p>`}
      </div>
      <div class="quiz-next-row">
        <button type="button" id="match-next-btn" class="btn-primary">Practicar otra serie</button>
      </div>
    `;
    el("match-next-btn").addEventListener("click", () => {
      buildMatchSet();
      renderMatchingTest();
    });
  });
}

// Modalidad 4: Test de vocabulario artístico y arquitectónico (Bloque IV PAU)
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
        <strong>Vocabulario artístico y arquitectónico (Bloque IV PAU)</strong>
        <p style="margin:4px 0 0;color:var(--ink-secondary);font-size:0.85rem;">Identifica el término oficial a partir de su definición académica y fotografía ilustrativa.</p>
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
      recordResult(ok, ok ? "" : `Vocabulario (${target.discipline.toLowerCase()}): ${target.term}. ${target.definition}`);
      el("vocab-feedback").innerHTML = `
        <div class="quiz-feedback ${ok ? "ok" : "err"}">
          <p style="margin:0 0 6px;"><strong>${ok ? "Término correcto:" : "Término buscado:"} ${escapeHtml(target.term)}.</strong></p>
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

// Modalidad 5: Entrenador de comentario PAU paso a paso
function renderCommentaryTrainer() {
  const pauWorks = ARTWORKS.filter((w) => w.category === "Obra PAU");
  const work = pauWorks.find((w) => w.id === state.trainerWorkId) || pauWorks[0];

  el("test-workspace").innerHTML = `
    <div class="test-controls-row">
      <div class="filter-field" style="min-width:300px;flex:1;">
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
        <p style="font-size:0.85rem;color:var(--ink-secondary);margin:0;">
          <strong>Guion oficial PAU Región de Murcia (Bloque II · 1,50 puntos):</strong> redacta los tres apartados cuidando la terminología técnica y la ortografía, y contrasta después tu ejercicio con el comentario modelo completo.
        </p>
      </div>
      <div>
        <div class="trainer-step">
          <label for="tr-id">1. Identificación (0,25 puntos): título, autor, cronología, estilo y ubicación</label>
          <textarea id="tr-id" placeholder="Redacta aquí la clasificación completa de la obra..."></textarea>
        </div>
        <div class="trainer-step">
          <label for="tr-ctx">2. Contexto histórico-artístico y función (0,50 puntos)</label>
          <textarea id="tr-ctx" placeholder="Explica el marco histórico, cultural, mecenazgo y función de la obra..."></textarea>
        </div>
        <div class="trainer-step">
          <label for="tr-form">3. Análisis formal, técnico, iconográfico y trascendencia (0,75 puntos)</label>
          <textarea id="tr-form" placeholder="Analiza técnica, espacio, composición, luz, color, iconografía e influencias..."></textarea>
        </div>
        <div class="quiz-next-row">
          <button type="button" id="trainer-reveal" class="btn-primary">Contrastar con el comentario modelo</button>
        </div>
        <div id="trainer-model-box" class="trainer-model" hidden>
          <h4>Comentario modelo PAU: ${escapeHtml(work.title)}</h4>
          <p><strong>1. Contexto histórico-artístico y función.</strong> ${escapeHtml(work.identificacion)} ${escapeHtml(work.contexto)}</p>
          <p><strong>2. Análisis formal y técnico.</strong> ${escapeHtml(work.analisisFormal)}</p>
          <p><strong>3. Iconografía e iconología.</strong> ${escapeHtml(work.iconografia)}</p>
          <p><strong>4. Antecedentes e influencias posteriores.</strong> ${escapeHtml(work.antecedentes)}</p>
          <p style="margin-bottom:0;"><strong>5. Claves de examen PAU.</strong> ${escapeHtml(work.clavesPau)}</p>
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

// Modalidad 6: Modelos completos de exámenes PAU resueltos (Región de Murcia · 10 puntos)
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
          ${w && w.image ? `<div class="exam-thumb" data-exam-zoom="${escapeHtml(w.image)}" data-exam-cap="${escapeHtml(w.title + " · " + w.author)}"><img src="${escapeHtml(w.image)}" alt="${escapeHtml(w.title)}" loading="lazy" /></div>` : ""}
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
        ${w && w.image ? `<div class="exam-lamina-img" data-exam-zoom="${escapeHtml(w.image)}" data-exam-cap="${escapeHtml(w.title + " · " + w.author)}"><img src="${escapeHtml(w.image)}" alt="${escapeHtml(w.title)}" loading="lazy" /></div>` : ""}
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
      <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;">
        <button type="button" id="exam-show-all" class="btn-primary">Mostrar todas las soluciones</button>
        <button type="button" id="exam-hide-all" class="text-action">Ocultar soluciones</button>
        <button type="button" id="exam-print-btn" class="text-action">Imprimir examen (A4)</button>
      </div>
    </div>

    <div class="exam-header-box">
      <h3>${escapeHtml(exam.code)}: ${escapeHtml(exam.title)}</h3>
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

  el("exam-print-btn").addEventListener("click", () => window.print());

  el("test-workspace").querySelectorAll("[data-exam-zoom]").forEach((box) => {
    box.addEventListener("click", () => openLightbox(box.dataset.examZoom, box.dataset.examCap || "Lámina PAU"));
  });
}

// =========================================================
// ARRANQUE
// =========================================================
function boot() {
  initNavigation();
  initPeriods();
  initTimeline();
  renderTopics();
  renderSchemas();
  initCatalog();
  initModalAndLightbox();
  initComparator();
  initGlossary();
  initTests();
}

boot();
