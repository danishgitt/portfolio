const PROJECTS = [
  {
    id: "calcuttarx",
    title: "CalcuttaRx — Pharmacy Billing CRM & Stock WebApp",
    domain: "pharmacybills.vercel.app",
    url: "https://pharmacybills.vercel.app/",
    repo: "https://github.com/danishgitt/pharmacy-billing",
    category: "webapp",
    status: "Live Production",
    statusType: "live",
    featured: true,
    summary:
      "Built directly from real medical-store operations: cuts manual billing & tax reconciliation time by 50%; automates GST 2.0 tax slabs (Nil/5%/18%/40%), end-to-end FEFO expiry picking & returns, party accounts & customer dues CRM, Schedule H logs, and GSTR-1/3B summaries.",
    stack: ["Next.js", "React", "Node.js", "Express", "MongoDB", "Vercel"],
    architecture: [
      { layer: "Frontend UI", detail: "Next.js Pages Router + React state-driven billing POS, responsive tables, and printable GST invoice templates." },
      { layer: "Backend & Data", detail: "Node.js / Express REST endpoints backed by MongoDB collections for batches, suppliers, invoices, returns, and Schedule H registers." },
      { layer: "Domain Compliance", detail: "Enforces FEFO expiry warnings, GST slab splitting, and attachment tracking for regulated prescriptions." },
      { layer: "Why This Stack", detail: "Flexible document schema in MongoDB handles varied pharma SKU attributes (salt, batch, MRP, HSN) cleanly while Next.js deploys fast on Vercel." }
    ]
  },
  {
    id: "nexterainterior",
    title: "NextEra Interiors — Residential & Commercial Design Studio",
    domain: "nexterainterior.co.in",
    url: "https://nexterainterior.co.in/",
    repo: null,
    category: "wordpress",
    status: "Live Production",
    statusType: "live",
    summary:
      "Full-service interior design showcase covering modular kitchens, bedrooms, kids' rooms, false ceilings, and living/dining spaces with multi-channel consultation capture.",
    stack: ["WordPress 6.9", "PHP 8.3", "LiteSpeed", "Astra", "Elementor Pro", "ElementsKit", "Forminator", "Popup Maker", "Chaty"],
    architecture: [
      { layer: "Server & CMS", detail: "WordPress 6.9 on PHP 8.3 with LiteSpeed Cache and Astra minified stylesheets for fast visual portfolio delivery." },
      { layer: "Page Builder", detail: "Elementor Pro + ElementsKit modular sections showcasing modular kitchens, bedrooms, false ceilings, and living/dining services." },
      { layer: "Lead & Consultation Flow", detail: "Forminator inquiry forms, Popup Maker modals, and Chaty floating call/WhatsApp routing capturing residential and commercial design leads." }
    ]
  },
  {
    id: "biswakarmaengineering",
    title: "Biswakarma Engineering Corporation — Plastic & Packaging Machinery",
    domain: "biswakarmaengineering.com",
    url: "https://biswakarmaengineering.com/",
    repo: null,
    category: "wordpress",
    status: "Live Production",
    statusType: "live",
    summary:
      "B2B manufacturing and export catalog for automatic bag sealing & cutting machines, PP/HM extruders, pouch-making lines, and biodegradable carry-bag machinery.",
    stack: ["WordPress 6.9", "PHP 8.3", "LiteSpeed", "Astra", "Elementor Pro", "ElementsKit", "Smart Slider 3", "Chaty"],
    architecture: [
      { layer: "Server & CMS", detail: "WordPress 6.9 on PHP 8.3 with LiteSpeed Cache and Astra theme delivering fast domestic and export B2B catalog browsing." },
      { layer: "Visual Presentation", detail: "Smart Slider 3 hero showcases paired with Elementor Pro + ElementsKit product grids and Swiper carousels for industrial machinery." },
      { layer: "Quote & Support Routing", detail: "Dedicated Quote / Order Now inquiry funnels and Chaty floating widget connecting buyers directly to sales and after-sales support." }
    ]
  },
  {
    id: "bbfw",
    title: "Budge Budge Fabricating Works (BBFW) — Industrial Tanks & Fabrication",
    domain: "bbfw.co.in",
    url: "https://bbfw.co.in/",
    repo: null,
    category: "wordpress",
    status: "Live Production",
    statusType: "live",
    summary:
      "Corporate and SEO-targeted web portal for a Kolkata metal fabricator established in 1943, manufacturing custom MS storage tanks, fuel/chemical tankers, trailers, and tipper bodies.",
    stack: ["WordPress 7", "PHP 8.3", "Hostinger CDN", "Astra", "Elementor Pro", "ElementsKit", "Forminator", "Popup Maker", "Chaty"],
    architecture: [
      { layer: "CMS & Edge Delivery", detail: "WordPress 7 on PHP 8.3 behind Hostinger CDN with Astra minified styles for fast nationwide B2B discovery." },
      { layer: "Industrial SEO", detail: "Targeted semantic headings and meta architecture ('Storage Tank Manufacturer in Kolkata') driving organic industrial RFQ traffic." },
      { layer: "Quote & Booking Funnels", detail: "Forminator RFQ forms with Select2 fields, Popup Maker booking modals, and Chaty call/WhatsApp triggers for instant quote capture." }
    ]
  },
  {
    id: "epcengg",
    title: "EPC Engineering — Turnkey Industrial Portal",
    domain: "epcengg.com",
    url: "https://epcengg.com/",
    repo: null,
    category: "wordpress",
    status: "Live Production",
    statusType: "live",
    summary:
      "Corporate website for an MSME-registered turnkey industrial engineering firm covering mechanical, electrical, structural, and pollution-control works.",
    stack: ["WordPress 7", "PHP 8.3", "LiteSpeed", "Astra", "Elementor", "Forminator", "Smart Slider 3"],
    architecture: [
      { layer: "Server & Caching", detail: "LiteSpeed web server with PHP 8.3 and Astra minified styles for fast B2B page loads." },
      { layer: "Lead & RFQ Forms", detail: "Forminator validation + Select2 dropdowns capturing structured project RFQs cleanly." },
      { layer: "Presentation", detail: "Smart Slider 3 + Elementor modular sections tailored for non-technical client handoff and editing." }
    ]
  },
  {
    id: "cinecrest",
    title: "Cinecrest Artist Management — Talent Booking Agency",
    domain: "cinecrestartist.com",
    url: "https://cinecrestartist.com/",
    repo: null,
    category: "wordpress",
    status: "Live Production",
    statusType: "live",
    summary:
      "Artist curation and live event booking website for a Mumbai entertainment agency managing singers, live bands, DJs, and celebrity talent.",
    stack: ["WordPress 7", "PHP 8.3", "Astra Theme", "Elementor", "WooCommerce", "Chaty"],
    architecture: [
      { layer: "CMS & Builder", detail: "WordPress 7 on PHP 8.3 with Astra + Elementor external CSS print method and font-display swap for Core Web Vitals." },
      { layer: "Lead Capture", detail: "Chaty floating multi-channel widget routing event inquiries straight to WhatsApp and booking desks." },
      { layer: "Extensibility", detail: "WooCommerce-ready foundation for structured talent packages and booking deposits." }
    ]
  },
  {
    id: "absmath",
    title: "Assam Bangiya Saraswat Math — Heritage Trust Portal",
    domain: "absmath.vercel.app",
    url: "https://absmath.vercel.app/",
    repo: "https://github.com/danishgitt/absmath",
    category: "frontend",
    status: "Live Production",
    statusType: "live",
    summary:
      "Official web portal for a historic monastic institution established in 1912 in Kokilamukh, Jorhat, combining heritage typography with cloud data sync and PWA installability.",
    stack: ["HTML5", "Tailwind CSS", "JavaScript", "Supabase", "PWA Manifest"],
    architecture: [
      { layer: "Frontend & Styling", detail: "Tailwind CSS utility system paired with custom heritage display fonts (Cinzel Decorative, Marcellus, Rozha One, Plus Jakarta Sans)." },
      { layer: "Backend-as-a-Service", detail: "Supabase JS client (supabase-client.js) for dynamic notices, event records, and structured content updates." },
      { layer: "Offline & Mobile", detail: "Web App Manifest (manifest.webmanifest) enabling mobile home-screen installation for visitors." }
    ]
  },
  {
    id: "implex",
    title: "Implex Engineering Works — Industrial B2B Showcase",
    domain: "implexengineeringworks.vercel.app",
    url: "https://implexengineeringworks.vercel.app/",
    repo: null,
    category: "frontend",
    status: "Live Production",
    statusType: "live",
    summary:
      "High-trust B2B manufacturing catalog for a Howrah-based producer of EOT crane spares, gearboxes, railway parts, and hydraulic cylinders.",
    stack: ["HTML5", "Bootstrap 5", "Swiper.js", "GLightbox", "AOS", "Vercel"],
    architecture: [
      { layer: "Responsive Grid", detail: "Bootstrap 5 grid system ensuring technical spec sections and product galleries stay legible across tablets and desktops." },
      { layer: "Interactive Media", detail: "Swiper.js carousels, GLightbox zoom inspection for heavy machinery parts, and AOS scroll reveal choreography." },
      { layer: "SEO & Performance", detail: "Zero runtime framework overhead; static asset delivery on Vercel edge CDN." }
    ]
  },
  {
    id: "alharam",
    title: "Al Haram Abaya & Boutique — Modest Fashion Storefront",
    domain: "alharamabaya.com",
    url: "https://alharamabaya.com/",
    repo: null,
    category: "frontend",
    status: "Live Production",
    statusType: "live",
    summary:
      "Lightweight product catalog and wholesale inquiry site for a modest-wear boutique offering imported Korean, Indonesian, and Turkish fabrics.",
    stack: ["HTML5", "Custom CSS3", "Modular Vanilla JS", "Hostinger CDN"],
    architecture: [
      { layer: "Catalog Engine", detail: "Data-driven catalog.js and main.js modules rendering collections cleanly without heavy e-commerce database latency." },
      { layer: "Asset Delivery", detail: "Cache-busted CSS/JS bundles and optimized product media served behind Hostinger CDN." },
      { layer: "Conversion Flow", detail: "Built for fast mobile browsing on cellular connections with direct retail & wholesale inquiry paths." }
    ]
  },
  {
    id: "calcuttanode",
    title: "Calcutta Node — IT Services & Growth Agency Portal",
    domain: "calcuttanode.vercel.app",
    url: "https://calcuttanode.vercel.app/",
    repo: "https://github.com/danishgitt/calcuttanode",
    category: "webapp",
    status: "Live Agency Portal",
    statusType: "live",
    summary:
      "Agency storefront & service portal for SMBs covering remote IT support, custom web engineering, UI/UX design, and digital growth retainers.",
    stack: ["React", "Vite", "Google Identity Services", "Modern CSS", "Vercel"],
    architecture: [
      { layer: "Frontend SPA", detail: "Vite-bundled React application with custom typography (Space Grotesk, Inter, JetBrains Mono) and PWA manifest." },
      { layer: "Authentication", detail: "Google Identity Services (GSI) client integration for low-friction user sign-in." },
      { layer: "Why This Stack", detail: "Vite + React keeps bundle sizes lean and instant-loading for B2B lead conversion." }
    ]
  },
  {
    id: "alvogrow",
    title: "Alvo Grow — Enterprise Services & Learning Hub",
    domain: "alvogrow-web.vercel.app",
    url: "https://alvogrow-web.vercel.app/",
    repo: null,
    category: "webapp",
    status: "Live Architecture Build",
    statusType: "live",
    summary:
      "Multi-service enterprise & academic learning hub structured with Next.js App Router and React Server Components.",
    stack: ["Next.js (App Router)", "React", "Server Components", "Vercel Edge"],
    architecture: [
      { layer: "Routing & Rendering", detail: "Next.js App Router architecture using React Server Components and RSC payload streaming." },
      { layer: "Platform Scope", detail: "Structured to separate corporate service landing funnels from modular learning pathways." }
    ]
  }
];

const GITHUB_FALLBACK = [
  {
    name: "wifimerger",
    language: "Go",
    description: "Multi-link connection bonder combining Wi-Fi, Ethernet, and mobile hotspots locally via a userland TCP/IP stack (gVisor + tun2socks).",
    html_url: "https://github.com/danishgitt/wifimerger",
    stars: 0
  },
  {
    name: "pharmacy-billing",
    language: "JavaScript",
    description: "MERN Pharmacy Billing & Inventory System — GST 2.0 slabs, batch/expiry tracking, Schedule H compliance, and prescription attachments.",
    html_url: "https://github.com/danishgitt/pharmacy-billing",
    stars: 0
  },
  {
    name: "AI-ContentCreation",
    language: "Python",
    description: "Autonomous AI YouTube video studio: Gemini research & scripts, Azure neural TTS, audio ducking, SRT captions, and SEO.",
    html_url: "https://github.com/danishgitt/AI-ContentCreation",
    stars: 0
  },
  {
    name: "AI-FreeModels",
    language: "Web / Python",
    description: "Curated index of free LLMs, vector stores, agent frameworks & MCP tools with interactive dashboard and VRAM calculator.",
    html_url: "https://github.com/danishgitt/AI-FreeModels",
    stars: 2
  },
  {
    name: "n8n-automation-templates",
    language: "Automation",
    description: "Collection of 100+ ready-to-import n8n AI-native, business process, and DevOps automation workflows.",
    html_url: "https://github.com/danishgitt/n8n-automation-templates",
    stars: 0
  },
  {
    name: "D.Pharm-II-MasterPrep",
    language: "HTML / JS",
    description: "ER-2020 D.Pharm 2nd Year exam preparation web portal with roadmaps, past-year questions, and interactive quizzes.",
    html_url: "https://github.com/danishgitt/D.Pharm-II-MasterPrep",
    stars: 0
  }
];

const WORKFLOW_STAGES = [
  {
    kicker: "Stage 01 — Architecture First",
    title: "System Blueprint Before Syntax",
    summary: "Every project starts with clear boundaries: user journey, database schema, CMS vs. custom framework tradeoffs, and hosting footprint.",
    points: [
      "Choose the right tool: WordPress + Elementor for client self-editing, Next.js for SEO + SaaS logic, or static HTML/JS for zero-latency B2B catalogs.",
      "Map entity relationships (e.g., GST slabs, batch expiry, Schedule H logs) before writing UI code.",
      "Design mobile-first layouts and Core Web Vitals budgets upfront."
    ]
  },
  {
    kicker: "Stage 02 — Accelerated Engineering",
    title: "AI-Accelerated Modular Delivery",
    summary: "I direct GPT, Claude, and Gemini with strict architectural specs—component boundaries, API contracts, and edge cases—then inspect, debug, and verify every build live.",
    points: [
      "Break features into modular components, REST endpoints, and schema validations.",
      "Audit generated code for responsive breakpoints, state integrity, and clean semantics.",
      "Ship production updates to Vercel or Hostinger CDN rapidly and reliably."
    ]
  },
  {
    kicker: "Stage 03 — Systems to Analytics",
    title: "Connecting Web Apps to Data Pipelines",
    summary: "Combining B.Com commercial training with Data Engineering, Data Science & Data Analytics, I bridge front-end applications with structured SQL models and ETL reporting.",
    points: [
      "Extract operational events from billing apps, RFQ forms, and Google Analytics.",
      "Transform and normalize records using SQL and Python (Pandas) for clean reporting.",
      "Turn raw retail and campaign logs into clear KPIs for decision-makers."
    ]
  },
  {
    kicker: "Stage 04 — Growth & Compliance",
    title: "Growth Execution & Regulatory Discipline",
    summary: "Over five years running retail pharmacy and family business operations—alongside D.Pharm hospital training—shaped my balance between shipping speed and audit-ready accuracy.",
    points: [
      "Technical & on-page SEO: schema markup, canonical URLs, fast CDN assets, and clear CTAs.",
      "WhatsApp, Forminator, and CRM lead-routing built for real client conversion.",
      "Compliance discipline grounded in GST 2.0 accounting, Schedule H logs, and 2027 PCI pharmacist registration."
    ]
  }
];

const gridEl = document.getElementById("projectsGrid");
const ghGridEl = document.getElementById("githubGrid");
const ghSyncEl = document.getElementById("ghSyncStatus");
const searchInput = document.getElementById("searchInput");
const filterTabs = document.querySelectorAll(".tab");
const wfTabs = document.querySelectorAll(".wf-tab");
const wfPanel = document.getElementById("workflowPanel");
const toastEl = document.getElementById("toast");

let activeFilter = "all";
let searchQuery = "";
let toastTimer = null;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2400);
}

async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`Copied ${label}: ${text}`);
  } catch {
    showToast(text);
  }
}

function renderProjects() {
  const q = searchQuery.trim().toLowerCase();
  const filtered = PROJECTS.filter((p) => {
    const matchesCat = activeFilter === "all" || p.category === activeFilter;
    const haystack = `${p.title} ${p.domain} ${p.summary} ${p.stack.join(" ")}`.toLowerCase();
    const matchesQuery = !q || haystack.includes(q);
    return matchesCat && matchesQuery;
  });

  if (!filtered.length) {
    gridEl.innerHTML = `<p style="color:var(--text-muted)">No matching projects found for "${searchQuery}".</p>`;
    return;
  }

  gridEl.innerHTML = filtered
    .map((p) => {
      const isFeatured = p.featured && activeFilter === "all" && !q;
      return `
      <article class="project-card spotlight-card${isFeatured ? " featured" : ""}">
        <div>
          <div class="card-top">
            <span class="domain-pill">${p.domain}</span>
            <span class="status-badge ${p.statusType === "live" ? "status-live" : "status-hold"}">${p.status}</span>
          </div>
          <h3>${p.title}</h3>
          <p>${p.summary}</p>
        </div>
        <div>
          <div class="tag-row" style="margin-bottom:0.85rem;">
            ${p.stack.map((s) => `<span class="tag">${s}</span>`).join("")}
          </div>
          <div class="card-actions">
            <a href="${p.url}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Visit Live Site &nearr;</a>
            <button type="button" class="btn btn-secondary btn-sm" data-inspect="${p.id}">Inspect Architecture</button>
            ${p.repo ? `<a href="${p.repo}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm">GitHub</a>` : ""}
          </div>
        </div>
      </article>
    `;
    })
    .join("");
}

function renderGithub(repos) {
  ghGridEl.innerHTML = repos
    .map(
      (r) => `
      <a href="${r.html_url}" target="_blank" rel="noopener" class="gh-card spotlight-card">
        <div>
          <div class="gh-head">
            <span class="gh-name">${r.name}</span>
            <span class="gh-lang">${r.language || "Project"}${r.stargazers_count || r.stars ? ` &bull; ★ ${r.stargazers_count ?? r.stars}` : ""}</span>
          </div>
          <p class="gh-desc">${r.description || "Open-source project on GitHub."}</p>
        </div>
        <span style="font-size:0.8rem;color:var(--accent);font-weight:600;">View Repository &rarr;</span>
      </a>
    `
    )
    .join("");
}

async function syncGithub() {
  renderGithub(GITHUB_FALLBACK);
  try {
    const res = await fetch("https://api.github.com/users/danishgitt/repos?per_page=100");
    if (!res.ok) throw new Error("GitHub API limit");
    const data = await res.json();
    const preferred = new Set([
      "wifimerger",
      "pharmacy-billing",
      "AI-ContentCreation",
      "AI-FreeModels",
      "n8n-automation-templates",
      "D.Pharm-II-MasterPrep",
      "calcuttamachinery-billing",
      "absmath",
      "calcuttanode"
    ]);
    const picked = data
      .filter((r) => preferred.has(r.name))
      .sort((a, b) => (b.stargazers_count - a.stargazers_count) || a.name.localeCompare(b.name))
      .slice(0, 6);
    if (picked.length) {
      renderGithub(picked);
      ghSyncEl.textContent = `Synced live (${data.length} repos)`;
    } else {
      ghSyncEl.textContent = "Curated @danishgitt lab";
    }
  } catch {
    ghSyncEl.textContent = "Curated @danishgitt lab";
  }
}

function renderWorkflowStage(index) {
  const s = WORKFLOW_STAGES[index] || WORKFLOW_STAGES[0];
  wfPanel.innerHTML = `
    <div>
      <span class="eyebrow">${s.kicker}</span>
      <h3>${s.title}</h3>
      <p style="margin-top:0.45rem;">${s.summary}</p>
    </div>
    <ul class="wf-points">
      ${s.points.map((pt) => `<li>${pt}</li>`).join("")}
    </ul>
  `;
}

// Modal handling
const modal = document.getElementById("archModal");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalSummary = document.getElementById("modalSummary");
const modalStack = document.getElementById("modalStack");
const modalMechanism = document.getElementById("modalMechanism");
const modalLiveLink = document.getElementById("modalLiveLink");
const modalRepoLink = document.getElementById("modalRepoLink");
const modalCopyUrlBtn = document.getElementById("modalCopyUrlBtn");
const closeModalBtn = document.getElementById("closeModalBtn");

let currentModalUrl = "";

function openArchitectureModal(projectId) {
  const p = PROJECTS.find((item) => item.id === projectId);
  if (!p) return;
  currentModalUrl = p.url;
  modalCategory.textContent = `${p.status}  •  ${p.domain}`;
  modalTitle.textContent = p.title;
  modalSummary.textContent = p.summary;
  modalStack.innerHTML = p.stack.map((s) => `<span class="tag">${s}</span>`).join("");
  modalMechanism.innerHTML = p.architecture
    .map(
      (step) => `
      <div class="arch-step">
        <strong>${step.layer}</strong>
        <span>${step.detail}</span>
      </div>
    `
    )
    .join("");
  modalLiveLink.href = p.url;
  if (p.repo) {
    modalRepoLink.href = p.repo;
    modalRepoLink.hidden = false;
  } else {
    modalRepoLink.hidden = true;
  }
  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");
}

gridEl.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-inspect]");
  if (btn) openArchitectureModal(btn.getAttribute("data-inspect"));
});
closeModalBtn.addEventListener("click", closeModal);
modalCopyUrlBtn.addEventListener("click", () => copyText(currentModalUrl, "URL"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

// Keyboard shortcuts (/ to search, Esc to close modal)
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) {
    closeModal();
  } else if (e.key === "/" && document.activeElement !== searchInput && modal.hidden) {
    e.preventDefault();
    searchInput.focus();
  }
});

// Filters & search
filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    filterTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    activeFilter = tab.getAttribute("data-filter");
    renderProjects();
  });
});
searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProjects();
});

// Workflow interactive tabs
wfTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    wfTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    renderWorkflowStage(Number(tab.getAttribute("data-stage")));
  });
});

// Theme cycling: Obsidian Dark -> Midnight Night -> Daylight Studio
const THEMES = [
  { id: "dark", label: "Obsidian", icon: "◈" },
  { id: "night", label: "Night", icon: "☾" },
  { id: "light", label: "Daylight", icon: "☀" }
];
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");

function applyTheme(themeId) {
  const idx = THEMES.findIndex((t) => t.id === themeId);
  const chosen = THEMES[idx >= 0 ? idx : 0];
  document.documentElement.setAttribute("data-theme", chosen.id);
  if (themeIcon) themeIcon.textContent = chosen.icon;
  if (themeLabel) themeLabel.textContent = chosen.label;
  try { localStorage.setItem("ds_portfolio_theme", chosen.id); } catch {}
}

let savedTheme = "dark";
try { savedTheme = localStorage.getItem("ds_portfolio_theme") || "dark"; } catch {}
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const cur = document.documentElement.getAttribute("data-theme") || "dark";
  const nextIdx = (THEMES.findIndex((t) => t.id === cur) + 1) % THEMES.length;
  applyTheme(THEMES[nextIdx].id);
});

// Interactive Vibe-Coder Console
const CONSOLE_VIEWS = {
  overview: {
    cmd: "$ danish inspect --overview",
    rows: [
      ["Primary Track", "App & Full-Stack Web Dev (Next.js / MERN / WP)"],
      ["Secondary Track", "MIS, Financial & Non-Financial Recordkeeping"],
      ["AI & Cloud Lab", "LLM/RAG Pipelines, MCP, n8n, Docker & K8s"],
      ["Design & Growth", "AI Image/Video Gen, Figma, Canva, Technical SEO"],
      ["Availability", "Exams Done • ~2 Mo Hospital Training • Relocate Ready"]
    ]
  },
  ai: {
    cmd: "$ danish inspect --ai-rag --cloud",
    rows: [
      ["AI Orchestration", "Multi-Model (GPT, Claude, Gemini) + Prompt Specs"],
      ["RAG & Agents", "LLM/RAG Pipelines, MCP Tools, AI-FreeModels"],
      ["Workflow Engine", "n8n-automation-templates (100+ Workflows)"],
      ["Containers (Lab)", "Docker & Kubernetes Foundational Deployments"],
      ["Creative AI", "Python + Gemini + Azure TTS Video & Graphics Gen"]
    ]
  },
  mis: {
    cmd: "$ danish inspect --mis-data --commerce",
    rows: [
      ["Degree & Ops", "B.Com + 5+ Yrs Retail & Family Business Ops"],
      ["Financial Records", "Cash/Credit Ledgers, Reconciliation, GST 2.0"],
      ["Compliance Logs", "GSTR-1/3B Summaries, FEFO, Schedule H Registers"],
      ["Analytics Stack", "Excel KPI Dashboards, SQL, Python (Pandas/NumPy)"],
      ["Custom System", "CalcuttaRx MERN CRM (pharmacybills.vercel.app)"]
    ]
  },
  status: {
    cmd: "$ danish status --timeline --relocation",
    rows: [
      ["D.Pharm Exams", "Completed (Passed Final Exams)"],
      ["Hospital Training", "~2 Months Remaining (Active)"],
      ["Retail Store Ops", "Transitioned to Younger Brother / Family Team"],
      ["PCI Registration", "Expected 2027 (Attachable to Owned Pharmacy)"],
      ["Work Mode", "Full-Time Ready • Relocation & Global Remote"]
    ]
  }
};

const vibeConsole = document.getElementById("vibeConsole");
const consoleBtns = document.querySelectorAll(".console-btn");

function renderConsole(key) {
  if (!vibeConsole) return;
  const view = CONSOLE_VIEWS[key] || CONSOLE_VIEWS.overview;
  vibeConsole.innerHTML = `
    <div class="console-line-cmd">${view.cmd}</div>
    <div class="console-kv">
      ${view.rows.map(([k, v]) => `<div><span>${k}</span><strong>${v}</strong></div>`).join("")}
    </div>
  `;
}

consoleBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    consoleBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderConsole(btn.getAttribute("data-console"));
  });
});

// Copy email buttons
document.getElementById("copyEmailBtn").addEventListener("click", () => copyText("dnsh00786@gmail.com", "Email"));
document.getElementById("heroCopyEmail").addEventListener("click", () => copyText("dnsh00786@gmail.com", "Email"));

// Scroll progress hairline
const scrollProgress = document.getElementById("scrollProgress");
window.addEventListener(
  "scroll",
  () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    scrollProgress.style.width = max > 0 ? `${(doc.scrollTop / max) * 100}%` : "0%";
  },
  { passive: true }
);

// Cursor spotlight tracking (desktop pointer only)
document.addEventListener("pointermove", (e) => {
  const card = e.target.closest(".spotlight-card");
  if (!card) return;
  const rect = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  card.style.setProperty("--my", `${e.clientY - rect.top}px`);
});

renderProjects();
renderWorkflowStage(0);
syncGithub();
