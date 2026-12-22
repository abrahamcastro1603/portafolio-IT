const THEME_KEY = "portfolio_v7_theme";
const GITHUB_URL = "https://github.com/abrahamcastro1603/ProyectosAbraham";
const LINKEDIN_URL = "https://www.linkedin.com/in/jesus-abraham-castro-torres-6bb974411";

const PROJECTS = [
  {
    id: "mini-drive-multicloud",
    title: "Mini Drive — Amplify + IAM (OTP) + Worker + R2",
    category: "multicloud",
    categoryLabel: "Multicloud & Edge",
    status: "Producción personal",
    summary:
      "Separo frontend en AWS Amplify con IAM (Authenticator / OTP), API en Worker y objetos en R2 para aislar fallos y eliminar cobros por descarga.",
    lesson:
      "Aíslo autenticación, cómputo y almacenamiento entre nubes para reducir superficie de fallo y costos de egress.",
    evidence: [
      "Gestiono Servicios Serverless.",
      "Conecto Worker dedicado a R2 manteniendo el índice desacoplado de los binarios."
    ],
    lessons: [
      "Implementar rollback atómico entre carga en R2 .",
      "Automatizar rotación de credenciales y políticas CORS."
    ],
    tags: ["AWS Amplify", "IAM / OTP", "Cloudflare Worker", "R2"],
    url: GITHUB_URL
  },
  {
    id: "bitacora-privada-d1",
    title: "CloudFlare Pages + Functions + D1 + Zero Trust",
    category: "multicloud",
    categoryLabel: "Multicloud & Edge",
    status: "Control de acceso",
    summary:
      "Despliego CRUD sobre Cloudflare Pages, Functions y D1 detrás de Zero Trust.",
    lesson:
      "Resuelvo concurrencia de escritura por fecha y protejo el acceso en el borde antes de tocar la base.",
    evidence: [
      "Separo ID interno de D1 y folio visible para mantener trazabilidad retroactiva.",
      "Integro búsqueda por texto/folio y cancelación explícita de edición."
    ],
    lessons: [
      "Consolidar registros duplicados de pruebas históricas.",
      "Distinguir vaciado explícito de campos frente a altas parciales."
    ],
    tags: ["Cloudflare Pages", "D1", "Zero Trust", "SQLite"],
    url: GITHUB_URL
  },
  {
    id: "bot-analitico-azure",
    title: "Bot analítico — Docker + Azure scale-to-zero",
    category: "datos-cloud",
    categoryLabel: "Datos & Cómputo",
    status: "Serverless",
    summary:
      "Empaqueto el servicio analítico en Docker y configuro escalado a cero en Azure para eliminar gasto de cómputo en periodos sin tráfico.",
    lesson:
      "Optimizo FinOps con contenedores reproducibles y cero instancias activas en reposo.",
    evidence: [
      "Construyo imagenes Docker las cuales no cuentan con varibales de entorno.",
      "Configuro apagado automático en idle con manejo de timeouts en cliente."
    ],
    lessons: [
      "Instrumentar métricas de cold start por percentil.",
      "Establecer pruebas de carga para ráfagas iniciales."
    ],
    tags: ["Docker", "Azure", "Scale-to-0", "FinOps"],
    url: GITHUB_URL
  },
  {
    id: "crea-futuro-readonly",
    title: "Crea Futuro — Motor analítico y pronóstico (read-only)",
    category: "datos-cloud",
    categoryLabel: "Datos & Cómputo",
    status: "Titulación / Core",
    summary:
      "Ejecuto análisis y pronósticos históricos (rankings, tasas ajustadas, calibración y validación temporal) con FastAPI, Uvicorn y SQLite bajo regla estricta de solo lectura.",
    lesson:
      "Bloqueo mutaciones desde la interfaz conversacional para garantizar integridad de datos y reproducibilidad.",
    evidence: [
      "Separo pipelines de pronóstico y validación temporal del servicio de consulta.",
      "Restrinjo el endpoint a operaciones de lectura auditables."
    ],
    lessons: [
      "Automatizar suites de regresión sobre ventanas temporales."
    ],
    tags: ["FastAPI", "Uvicorn", "SQLite", "Read-Only", "Forecasting"],
    url: GITHUB_URL
  },
  {
    id: "seguridad-acceso-cliente",
    title: "AppSec cliente — Mitigación XSS, 401 y saneo R2",
    category: "seguridad",
    categoryLabel: "Seguridad & Confiabilidad",
    status: "AppSec",
    summary:
      "Endurezco el cliente web retirando claves de localStorage, escapando HTML en renderizado dinámico, saneando rutas en R2 y limpiando sesión ante HTTP 401.",
    lesson:
      "Reduzco exposición de credenciales en navegador y contengo inyección en vistas dinámicas.",
    evidence: [
      "Escapo celdas, atributos y controles generados en cliente.",
      "Valido nombres de objeto y cierro estado sensible ante 401."
    ],
    lessons: [
      "Migrar a tokens de corta duración emitidos en backend.",
      "Reforzar inspección MIME y límites de tamaño en Worker."
    ],
    tags: ["AppSec", "XSS", "HTTP 401", "R2", "IAM"],
    url: GITHUB_URL
  },
  {
    id: "confiabilidad-operativa",
    title: "Confiabilidad operativa — Estados y borrado en dos pasos",
    category: "seguridad",
    categoryLabel: "Seguridad & Confiabilidad",
    status: "Calidad / QA",
    summary:
      "Estandarizo confirmaciones previas, papelera reversible y reseteo de estado al editar para prevenir pérdida de datos y colisiones de UI.",
    lesson:
      "Elimino condiciones de carrera típicas entre edición, borrado y recargas de estado.",
    evidence: [
      "Exijo confirmación y paso por papelera antes del borrado definitivo en R2.",
      "Limpio el registro activo al cancelar o eliminar."
    ],
    lessons: [
      "Bloquear disparadores duplicados durante peticiones en vuelo."
    ],
    tags: ["Confiabilidad", "State Management", "QA", "UX Defensiva"],
    url: LINKEDIN_URL
  },
  {
    id: "tutor-ingles-cefr",
    title: "Tutor de Inglés CEFR — STT/TTS y esquemas tipados",
    category: "datos-cloud",
    categoryLabel: "Datos & Cómputo",
    status: "Desktop Python",
    summary:
      "Desarrollo aplicación desktop en Python (Tkinter) con captura de voz (SpeechRecognition), síntesis configurable (edge-tts + pygame), SQLite y validación Pydantic.",
    lesson:
      "Desacoplo captura de audio, inferencia y liberación de archivos para evitar bloqueos de UI y locks de disco.",
    evidence: [
      "Configuro acento (US/UK), nivel CEFR (A1-C1) y velocidad TTS con historial en SQLite.",
      "Valido salidas estructuradas con reintentos ante fallos transitorios."
    ],
    lessons: [
      "Exportar reportes de progreso por sesión.",
      "Añadir pruebas automatizadas de reconexión de audio."
    ],
    tags: ["Python", "Tkinter", "SQLite", "Pydantic", "STT/TTS"],
    url: GITHUB_URL
  },
  {
    id: "vision-computadora-yolo",
    title: "Visión por Computadora — Transfer learning (YOLO)",
    category: "datos-cloud",
    categoryLabel: "Datos & Cómputo",
    status: "ML",
    summary:
      "Realizo Transferlearning en modelos YOLO (Pose, Bounding Boxes, Segmentación) con Colab (Nvidia t4) y exporto a ONNX, OpenVINO para inferencia.",
    lesson:
      "Valido precisión y compatibilidad.",
    evidence: [
      "Estandarizo entrenamiento GPU y trazabilidad de pesos.",
      "Genero artefactos multi-runtime (ONNX y OpenVINO)."
    ],
    lessons: [
      "Publicar benchmarks de FPS y RAM.",
      "Aplicar cuantización calibrada en modelos críticos."
    ],
    tags: ["YOLO", "Computer Vision", "ONNX", "OpenVINO"],
    url: GITHUB_URL
  }
];

const state = {
  filter: "todos",
  query: "",
  theme: document.documentElement.getAttribute("data-theme") || "light"
};

const els = {
  grid: document.getElementById("projectsGrid"),
  search: document.getElementById("searchInput"),
  chips: document.querySelectorAll(".chip"),
  themeBtn: document.getElementById("btnThemeToggle"),
  modal: document.getElementById("caseModal"),
  closeModal: document.getElementById("btnCloseModal"),
  modalMeta: document.getElementById("modalMeta"),
  modalTitle: document.getElementById("modalTitle"),
  modalSummary: document.getElementById("modalSummary"),
  modalEvidence: document.getElementById("modalEvidence"),
  modalLessons: document.getElementById("modalLessons"),
  modalTags: document.getElementById("modalTags"),
  modalLink: document.getElementById("modalLink")
};

function escapeHTML(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function applyTheme(theme) {
  const next = theme === "dark" ? "dark" : "light";
  state.theme = next;
  document.documentElement.setAttribute("data-theme", next);
  try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
  if (els.themeBtn) {
    const isDark = next === "dark";
    els.themeBtn.textContent = isDark ? "Tema claro" : "Tema oscuro";
    els.themeBtn.setAttribute("aria-pressed", String(isDark));
  }
}

function getFiltered() {
  const q = state.query.trim().toLowerCase();
  return PROJECTS.filter((p) => {
    const okFilter = state.filter === "todos" || p.category === state.filter;
    if (!okFilter) return false;
    if (!q) return true;
    const hay = [
      p.title,
      p.categoryLabel,
      p.status,
      p.summary,
      p.lesson,
      ...p.evidence,
      ...p.lessons,
      ...p.tags
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}

function renderProjects() {
  const list = getFiltered();
  if (!list.length) {
    els.grid.innerHTML = `
      <div class="card">
        <div>
          <h3 class="card__title">Sin resultados</h3>
          <p class="card__desc">No hay proyectos que coincidan con "${escapeHTML(state.query)}" en este filtro.</p>
        </div>
        <button type="button" class="btn btn--secondary btn--sm" id="btnResetFilters">Restablecer</button>
      </div>
    `;
    return;
  }

  els.grid.innerHTML = list
    .map(
      (p) => `
      <article class="card">
        <div>
          <div class="card__top">
            <span class="eyebrow">${escapeHTML(p.categoryLabel)}</span>
            <span class="card__badge">${escapeHTML(p.status)}</span>
          </div>
          <h3 class="card__title">${escapeHTML(p.title)}</h3>
          <p class="card__desc">${escapeHTML(p.summary)}</p>
          <p class="card__lesson">${escapeHTML(p.lesson)}</p>
        </div>
        <div>
          <div class="tags" style="margin-bottom:12px;">
            ${p.tags.map((t) => `<span>${escapeHTML(t)}</span>`).join("")}
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn--secondary btn--sm" data-open-id="${escapeHTML(p.id)}">
              Ver detalle
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function openModal(id) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p || !els.modal) return;
  els.modalMeta.textContent = `${p.categoryLabel} · ${p.status}`;
  els.modalTitle.textContent = p.title;
  els.modalSummary.textContent = p.summary;
  els.modalEvidence.innerHTML = p.evidence.map((e) => `<li>${escapeHTML(e)}</li>`).join("");
  els.modalLessons.innerHTML = p.lessons.map((l) => `<li>${escapeHTML(l)}</li>`).join("");
  els.modalTags.innerHTML = p.tags.map((t) => `<span>${escapeHTML(t)}</span>`).join("");
  els.modalLink.href = p.url;
  if (typeof els.modal.showModal === "function") {
    els.modal.showModal();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(state.theme);
  renderProjects();

  els.themeBtn?.addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  els.chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      state.filter = chip.dataset.filter;
      els.chips.forEach((c) => c.classList.toggle("is-active", c === chip));
      renderProjects();
    });
  });

  els.search?.addEventListener("input", (e) => {
    state.query = e.target.value;
    renderProjects();
  });

  els.grid?.addEventListener("click", (e) => {
    const resetBtn = e.target.closest("#btnResetFilters");
    if (resetBtn) {
      state.filter = "todos";
      state.query = "";
      if (els.search) els.search.value = "";
      els.chips.forEach((c) => c.classList.toggle("is-active", c.dataset.filter === "todos"));
      renderProjects();
      return;
    }
    const openBtn = e.target.closest("[data-open-id]");
    if (openBtn) openModal(openBtn.dataset.openId);
  });

  els.closeModal?.addEventListener("click", () => els.modal?.close());
  els.modal?.addEventListener("click", (e) => {
    if (e.target === els.modal) els.modal.close();
  });
});
