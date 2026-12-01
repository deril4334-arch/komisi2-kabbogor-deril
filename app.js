/**
 * Interactive controller for DPRD Secretariat — Commission II Portal.
 */
(function () {
  const DATA = window.PORTAL_DATA;
  if (!DATA) return;

  const LANG_STORAGE_KEY = "dprd_komisi2_lang_v1";
  let savedLang = "id";
  try {
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === "en" || stored === "id") savedLang = stored;
  } catch (_) {
    // Ignore storage errors in restricted contexts
  }

  const state = {
    lang: savedLang,
    briefingTab: "session",
    activeSector: DATA.sectors[0].id,
    agendaFilter: "all",
    agendaSearch: "",
    fiscalYear: "2026"
  };

  const ICONS = {
    landmark: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>`,
    building: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></svg>`,
    store: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l1-5h16l1 5"/><path d="M4 9v11h16V9"/><path d="M9 20v-6h6v6"/></svg>`,
    compass: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    sprout: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/></svg>`,
    briefcase: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`
  };

  function t(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[state.lang] ?? obj.en ?? "";
  }

  function applyStaticTranslations() {
    const dict = DATA.ui[state.lang];
    document.documentElement.lang = state.lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });

    document.getElementById("brand-title").textContent = t(DATA.meta.institutionShort);
    document.getElementById("brand-sub").textContent =
      state.lang === "en" ? "Economy, Finance & Regional Development" : "Bidang Perekonomian & Keuangan Daerah";
    document.getElementById("term-badge").textContent = t(DATA.meta.termBadge);
    document.getElementById("utility-hours").textContent = t(DATA.meta.hours);
    document.getElementById("footer-institution").textContent = t(DATA.meta.institutionFull);
    document.getElementById("footer-address").textContent = t(DATA.meta.address);
    document.getElementById("footer-hours").textContent =
      (state.lang === "en" ? "Service Hours: " : "Jam Layanan: ") + t(DATA.meta.hours);
    document.getElementById("footer-email").textContent = DATA.meta.email;
    document.getElementById("footer-phone").textContent = DATA.meta.phone;

    const docketHeaders = {
      en: { date: "Date / Type", topic: "Agenda & Partner Agencies", loc: "Venue", act: "Brief" },
      id: { date: "Tanggal / Jenis", topic: "Agenda & Mitra Kerja", loc: "Lokasi", act: "Rincian" }
    };
    const dh = docketHeaders[state.lang];
    ["date", "topic", "loc", "act"].forEach((k) => {
      const el = document.getElementById(`docket-col-${k}`);
      if (el) el.textContent = dh[k];
    });

    const mobileLangLabel = document.getElementById("mobile-lang-label");
    if (mobileLangLabel) {
      mobileLangLabel.textContent = state.lang === "en" ? "Language" : "Bahasa";
    }
    const footerNav1 = document.getElementById("footer-col-nav1");
    if (footerNav1) {
      footerNav1.textContent = state.lang === "en" ? "Commission II" : "Kelembagaan";
    }
    const footerNav2 = document.getElementById("footer-col-nav2");
    if (footerNav2) {
      footerNav2.textContent = state.lang === "en" ? "Public Services" : "Layanan Publik";
    }
    const footerHoursHeading = document.getElementById("footer-hours-heading");
    if (footerHoursHeading) {
      footerHoursHeading.textContent = state.lang === "en" ? "Service Hours & Publication" : "Jam Layanan & Publikasi";
    }
    document.title =
      state.lang === "en"
        ? "Sekretariat DPRD Kabupaten Bogor · Commission II (Economy & Finance)"
        : "Sekretariat DPRD Kabupaten Bogor · Komisi II (Perekonomian & Keuangan)";

    document.querySelectorAll(".lang-btn").forEach((b) => {
      const isActive = b.dataset.lang === state.lang;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-pressed", String(isActive));
    });

    const typeSelect = document.getElementById("inp-type");
    if (typeSelect) {
      const prevType = typeSelect.value;
      const typeOptions =
        state.lang === "en"
          ? [
              { value: "Policy Aspiration", label: "Policy Aspiration" },
              { value: "Public Hearing Request", label: "Public Hearing Request" },
              { value: "Budget & BUMD Inquiry", label: "Budget & BUMD Inquiry" }
            ]
          : [
              { value: "Masukan Kebijakan", label: "Masukan Kebijakan" },
              { value: "Permohonan Audiensi", label: "Permohonan Audiensi" },
              { value: "Informasi Anggaran & BUMD", label: "Informasi Anggaran & BUMD" }
            ];
      const prevIdx = Math.max(
        0,
        Array.from(typeSelect.options).findIndex((o) => o.value === prevType)
      );
      typeSelect.innerHTML = typeOptions
        .map((opt) => `<option value="${escapeHtml(opt.value)}">${escapeHtml(opt.label)}</option>`)
        .join("");
      typeSelect.selectedIndex = prevIdx;
    }

    const modalClose = document.getElementById("modal-close");
    if (modalClose) {
      modalClose.setAttribute("aria-label", state.lang === "en" ? "Close details dialog" : "Tutup jendela rincian");
    }

    const mobileBtnEl = document.getElementById("mobile-menu-btn");
    if (mobileBtnEl) {
      mobileBtnEl.setAttribute("aria-label", state.lang === "en" ? "Toggle navigation menu" : "Buka menu navigasi");
    }

    const mbbAgenda = document.getElementById("mbb-agenda");
    const mbbMitra = document.getElementById("mbb-mitra");
    const mbbAsp = document.getElementById("mbb-asp");
    if (mbbAgenda) mbbAgenda.textContent = state.lang === "en" ? "Agenda" : "Agenda";
    if (mbbMitra) mbbMitra.textContent = state.lang === "en" ? "Partners" : "Mitra";
    if (mbbAsp) mbbAsp.textContent = state.lang === "en" ? "Submit Aspiration" : "Ajukan Aspirasi";
    const waDirectBtn = document.getElementById("wa-direct-btn");
    const ticketWaBtn = document.getElementById("ticket-wa-btn");
    const waLabel = state.lang === "en" ? "Send via WhatsApp" : "Kirim via WhatsApp";
    if (waDirectBtn) waDirectBtn.textContent = waLabel;
    if (ticketWaBtn) ticketWaBtn.textContent = waLabel;
  }

  function renderBriefingCard() {
    const codeEl = document.getElementById("briefing-code");
    const headingEl = document.getElementById("briefing-heading");
    const bodyEl = document.getElementById("briefing-body");

    if (state.briefingTab === "session") {
      const s = DATA.nextSession;
      codeEl.textContent = s.code;
      headingEl.textContent = t(s.title);
      bodyEl.innerHTML = `
        <div class="briefing-meta-list">
          <div class="briefing-meta-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            <span>${t(s.date)}</span>
          </div>
          <div class="briefing-meta-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            <span>${t(s.room)}</span>
          </div>
        </div>
        <div class="spotlight-label">${state.lang === "en" ? "Invited Agencies" : "Mitra Kerja Terundang"}</div>
        <div class="chip-row">
          ${s.partners.map((p) => `<span class="chip">${p}</span>`).join("")}
        </div>
        <a href="#agenda" class="btn btn-secondary btn-sm" style="width:100%">${t(DATA.ui[state.lang].heroSecondaryBtn)}</a>
      `;
    } else {
      codeEl.textContent = "SETWAN · KOMISI II";
      headingEl.textContent =
        state.lang === "en"
          ? "Secretariat Administrative & Public Facilitation Desk"
          : "Meja Layanan Administrasi & Fasilitasi Publik Sekretariat";
      bodyEl.innerHTML = `
        <div class="desk-list">
          ${DATA.secretariatServices
            .map(
              (item) => `
              <div class="desk-item">
                <strong>${t(item.title)}</strong>
                <p>${t(item.desc)}</p>
              </div>`
            )
            .join("")}
        </div>
      `;
    }
  }

  function renderSectors() {
    const listEl = document.getElementById("sector-list");
    const spotlightEl = document.getElementById("sector-spotlight");
    const dict = DATA.ui[state.lang];

    listEl.innerHTML = DATA.sectors
      .map(
        (sec) => `
        <button type="button" class="sector-btn ${sec.id === state.activeSector ? "active" : ""}" data-sector="${sec.id}" role="tab" aria-selected="${sec.id === state.activeSector}">
          <div class="sector-icon">${ICONS[sec.icon] || ""}</div>
          <h3>${t(sec.name)}</h3>
          <p>${t(sec.shortDesc)}</p>
        </button>`
      )
      .join("");

    const current = DATA.sectors.find((s) => s.id === state.activeSector) || DATA.sectors[0];
    spotlightEl.innerHTML = `
      <div class="spotlight-head">
        <div>
          <h3 class="spotlight-title">${t(current.name)}</h3>
          <p style="margin:0;color:var(--text-secondary);font-size:0.9rem">${t(current.shortDesc)}</p>
        </div>
        <span class="kpi-pill">${t(current.kpi)}</span>
      </div>
      <div class="spotlight-block">
        <div class="spotlight-label">${dict.agenciesLabel}</div>
        <div class="agency-tags">
          ${current.agencies.map((a) => `<span class="agency-tag">${a}</span>`).join("")}
        </div>
      </div>
      <div class="spotlight-block">
        <div class="spotlight-label">${dict.prioritiesLabel}</div>
        <ul class="priority-list">
          ${t(current.priorities).map((p) => `<li>${p}</li>`).join("")}
        </ul>
      </div>
    `;

    // Sync aspiration sector dropdown
    const selectEl = document.getElementById("inp-sector");
    const prevVal = selectEl.value;
    selectEl.innerHTML = DATA.sectors
      .map((s) => `<option value="${s.id}">${t(s.name)}</option>`)
      .join("");
    if (prevVal) selectEl.value = prevVal;
  }

  function renderGovernance() {
    document.getElementById("secretariat-pillars").innerHTML = DATA.secretariatPillars
      .map(
        (p) => `
        <div class="pillar-card">
          <div class="pillar-num tabular">${p.code}</div>
          <h4>${t(p.title)}</h4>
          <p>${t(p.desc)}</p>
        </div>`
      )
      .join("");

    document.getElementById("leadership-grid").innerHTML = DATA.leadership
      .map(
        (person) => `
        <article class="leader-card">
          <div class="leader-head">
            <div class="leader-avatar" aria-hidden="true">${person.initials}</div>
            <div>
              <div class="leader-role">${t(person.role)}</div>
              <h4 class="leader-name">${person.name}</h4>
            </div>
          </div>
          <div>
            <span class="leader-faction-badge">${t(person.faction)}</span>
          </div>
          <p class="leader-bio">${t(person.bio)}</p>
        </article>`
      )
      .join("");
  }

  function renderAgendas() {
    const grid = document.getElementById("agenda-grid");
    const dict = DATA.ui[state.lang];
    const query = state.agendaSearch.trim().toLowerCase();

    const filtered = DATA.agendas.filter((item) => {
      const matchesType = state.agendaFilter === "all" || item.type === state.agendaFilter;
      if (!matchesType) return false;
      if (!query) return true;
      const haystack = `${item.id} ${t(item.title)} ${item.agency} ${t(item.room)}`.toLowerCase();
      return haystack.includes(query);
    });

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="docket-empty">
          <p style="margin:0;color:var(--text-muted)">
            ${state.lang === "en" ? "No matching sessions found for this filter." : "Tidak ada jadwal kegiatan yang sesuai dengan pencarian."}
          </p>
        </div>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (item) => `
        <article class="docket-row">
          <div class="docket-col-date">
            <div class="docket-date tabular">${t(item.dateDisplay)}</div>
            <span class="docket-badge status-${item.type}">${t(item.badge)}</span>
            <div class="docket-code tabular">${item.id}</div>
          </div>
          <div class="docket-col-topic">
            <h3 class="docket-title">${t(item.title)}</h3>
            <p class="docket-summary">${t(item.summary)}</p>
            <div class="docket-agency"><strong>${state.lang === "en" ? "Partner Agencies:" : "Mitra Kerja:"}</strong> ${item.agency}</div>
          </div>
          <div class="docket-col-loc">
            <span class="docket-loc">${t(item.room)}</span>
          </div>
          <div class="docket-col-act">
            <button type="button" class="btn btn-secondary btn-sm agenda-brief-btn" data-agenda-id="${item.id}">
              ${dict.viewBriefBtn}
            </button>
          </div>
        </article>`
      )
      .join("");
  }

  function renderFiscal() {
    const fiscal = DATA.fiscalData[state.fiscalYear];
    document.getElementById("fiscal-subtitle").textContent = t(fiscal.subtitle);
    document.getElementById("fiscal-headline").textContent = t(fiscal.headlineMetric);
    document.getElementById("fiscal-headline-label").textContent = t(fiscal.headlineLabel);
    document.getElementById("fiscal-note-title").textContent =
      state.lang === "en" ? "Official Structural Note" : "Catatan Kelembagaan Resmi";
    document.getElementById("fiscal-note-body").textContent =
      state.lang === "en"
        ? "Metrics reflect verified DPRD Kabupaten Bogor structural facts (55 members across 9 factions, 4 Commission II leaders, 28 leading sectors, and 12 partner SKPD/BUMD). Official Rupiah APBD documents are published via BPKAD & PPID Kabupaten Bogor."
        : "Data di atas memuat fakta struktural resmi DPRD Kabupaten Bogor (55 Anggota dari 9 Fraksi, 4 Unsur Pimpinan Komisi II, 28 Leading Sektor, dan 12 mitra SKPD/BUMD). Dokumen resmi APBD dalam nilai Rupiah dipublikasikan melalui BPKAD dan PPID Kabupaten Bogor.";
    document.getElementById("btn-struct-2026").textContent =
      state.lang === "en" ? "Structure & Scope" : "Struktur & Lingkup";
    document.getElementById("btn-struct-2025").textContent =
      state.lang === "en" ? "2026 Activity Log" : "Rekam 2026";

    document.getElementById("fiscal-bars").innerHTML = fiscal.items
      .map(
        (row) => `
        <div>
          <div class="progress-row-head">
            <span class="progress-label">${t(row.label)}</span>
            <span class="progress-val tabular">${row.value} (${row.percent}%)</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill tone-${row.tone}" style="width:${row.percent}%"></div>
          </div>
        </div>`
      )
      .join("");
  }

  function renderDocuments() {
    const dict = DATA.ui[state.lang];
    document.getElementById("docs-grid").innerHTML = DATA.documents
      .map(
        (doc) => `
        <article class="doc-card">
          <div>
            <div class="doc-head">
              <span class="doc-cat">${doc.category}</span>
              <span class="doc-code tabular">${doc.code}</span>
            </div>
            <h3>${t(doc.title)}</h3>
            <p>${t(doc.excerpt)}</p>
          </div>
          <div class="doc-foot">
            <span class="tabular">${doc.date} · ${doc.size}</span>
            <button type="button" class="btn btn-secondary btn-sm doc-preview-btn" data-doc-id="${doc.id}">
              ${dict.docPreviewBtn}
            </button>
          </div>
        </article>`
      )
      .join("");
  }

  let lastFocusedEl = null;

  function openModal(code, title, bodyHtml) {
    lastFocusedEl = document.activeElement;
    document.getElementById("modal-code").textContent = code;
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-body").innerHTML = bodyHtml;
    const modal = document.getElementById("detail-modal");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    const closeBtn = document.getElementById("modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    const modal = document.getElementById("detail-modal");
    if (!modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  function renderAll() {
    applyStaticTranslations();
    renderBriefingCard();
    renderSectors();
    renderGovernance();
    renderAgendas();
    renderFiscal();
    renderDocuments();
    renderTicketHistory();
    refreshMotionAnimations();
  }

  // Event Listeners
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.lang === "en" ? "en" : "id";
      try {
        localStorage.setItem(LANG_STORAGE_KEY, state.lang);
      } catch (_) {
        // Ignore storage errors
      }
      renderAll();
    });
  });

  document.querySelectorAll(".briefing-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.briefingTab = btn.dataset.tab;
      document.querySelectorAll(".briefing-tab").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderBriefingCard();
    });
  });

  document.getElementById("sector-list").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-sector]");
    if (!btn) return;
    state.activeSector = btn.dataset.sector;
    renderSectors();
  });

  document.getElementById("agenda-filters").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    state.agendaFilter = btn.dataset.filter;
    document.querySelectorAll("#agenda-filters .filter-pill").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    renderAgendas();
  });

  document.getElementById("agenda-search").addEventListener("input", (e) => {
    state.agendaSearch = e.target.value;
    renderAgendas();
  });

  document.querySelectorAll(".year-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.fiscalYear = btn.dataset.year;
      document.querySelectorAll(".year-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderFiscal();
    });
  });

  document.getElementById("agenda-grid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-agenda-id]");
    if (!btn) return;
    const item = DATA.agendas.find((a) => a.id === btn.dataset.agendaId);
    if (!item) return;

    const outcomesTitle = state.lang === "en" ? "Key Directives & Outcomes" : "Poin Kesimpulan & Tindak Lanjut";
    openModal(
      `${item.id} · ${t(item.dateDisplay)}`,
      t(item.title),
      `
        <p><strong>${state.lang === "en" ? "Partner Agencies" : "Mitra Kerja"}:</strong> ${item.agency}</p>
        <p><strong>${state.lang === "en" ? "Venue" : "Lokasi"}:</strong> ${t(item.room)}</p>
        <p>${t(item.summary)}</p>
        <div class="spotlight-label" style="margin-top:1.1rem">${outcomesTitle}</div>
        <ul class="priority-list">
          ${t(item.outcomes).map((o) => `<li>${o}</li>`).join("")}
        </ul>
      `
    );
  });

  document.getElementById("docs-grid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-doc-id]");
    if (!btn) return;
    const doc = DATA.documents.find((d) => d.id === btn.dataset.docId);
    if (!doc) return;

    openModal(
      `${doc.code} · ${doc.date} · ${doc.size}`,
      t(doc.title),
      `
        <p>${t(doc.excerpt)}</p>
        <div class="desk-item" style="margin:1rem 0">
          <strong>${state.lang === "en" ? "Secretariat Archival Note" : "Catatan Arsip Sekretariat"}</strong>
          <p>${t(doc.details)}</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" onclick="window.print()">
          ${state.lang === "en" ? "Print / Save PDF Summary" : "Cetak / Simpan Ringkasan PDF"}
        </button>
      `
    );
  });

  // Modal closing
  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.getElementById("detail-modal").addEventListener("click", (e) => {
    if (e.target.id === "detail-modal") closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // Mobile menu
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");

  function closeMobileMenu() {
    navLinks.classList.remove("open");
    mobileBtn.setAttribute("aria-expanded", "false");
  }

  mobileBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = navLinks.classList.toggle("open");
    mobileBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  document.addEventListener("click", (e) => {
    if (navLinks.classList.contains("open") && !e.target.closest(".site-header")) {
      closeMobileMenu();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMobileMenu();
  });

  // Aspiration form submission & persistent localStorage history
  const STORAGE_KEY = "dprd_komisi2_tickets_v1";
  const formEl = document.getElementById("aspiration-form");
  const submitBtn = document.getElementById("submit-aspiration-btn");
  const waDirectBtn = document.getElementById("wa-direct-btn");
  const ticketBox = document.getElementById("ticket-box");
  const ticketStatusBanner = document.getElementById("ticket-status-banner");
  const ticketWaBtn = document.getElementById("ticket-wa-btn");
  const ticketCodeEl = document.getElementById("ticket-code");
  const copyBtn = document.getElementById("copy-ticket-btn");
  const historyEl = document.getElementById("ticket-history");
  const historyTitleEl = document.getElementById("ticket-history-title");
  const historyCountEl = document.getElementById("ticket-history-count");
  const historyListEl = document.getElementById("ticket-history-list");
  const clearHistoryBtn = document.getElementById("clear-history-btn");

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeText(str, maxLen = 1500) {
    return String(str || "")
      .replace(/[\u0000-\u001F\u007F]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, maxLen);
  }

  function loadTickets() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter((item) => item && typeof item === "object" && typeof item.code === "string")
        .map((item) => ({
          code: sanitizeText(item.code, 32),
          name: sanitizeText(item.name, 120),
          sectorId: sanitizeText(item.sectorId, 40),
          sectorLabel: sanitizeText(item.sectorLabel, 120),
          type: sanitizeText(item.type, 80),
          summary: sanitizeText(item.summary, 1500),
          createdAt: sanitizeText(item.createdAt, 60)
        }));
    } catch (_) {
      return [];
    }
  }

  function saveTickets(tickets) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
    } catch (_) {
      // Ignore storage quota / privacy mode errors
    }
  }

  function renderTicketHistory() {
    const tickets = loadTickets();
    historyTitleEl.textContent =
      state.lang === "en" ? "Your Aspiration Ticket History" : "Riwayat Tiket Aspirasi Anda";
    clearHistoryBtn.textContent = state.lang === "en" ? "Clear History" : "Hapus Riwayat";
    historyCountEl.textContent = String(tickets.length);

    if (!tickets.length) {
      historyEl.hidden = true;
      historyListEl.innerHTML = "";
      return;
    }

    historyEl.hidden = false;
    historyListEl.innerHTML = tickets
      .map((item) => {
        const sectorObj = DATA.sectors.find((s) => s.id === item.sectorId);
        const sectorLabel = sectorObj ? t(sectorObj.name) : item.sectorLabel || item.sectorId;
        return `
          <div class="ticket-history-item">
            <div class="ticket-history-head">
              <span class="ticket-history-code tabular">${escapeHtml(item.code)}</span>
              <span class="ticket-history-date tabular">${escapeHtml(item.createdAt)}</span>
            </div>
            <div class="ticket-history-cat">${escapeHtml(sectorLabel)} · ${escapeHtml(item.type)}</div>
            <p class="ticket-history-msg"><strong>${escapeHtml(item.name)}:</strong> ${escapeHtml(item.summary)}</p>
          </div>`;
      })
      .join("");
  }

  function validateFormInputs() {
    const formErrorEl = document.getElementById("form-error");
    const name = sanitizeText(document.getElementById("inp-name").value, 120);
    const contact = sanitizeText(document.getElementById("inp-contact").value, 120);
    const sectorId = document.getElementById("inp-sector").value;
    const type = sanitizeText(document.getElementById("inp-type").value, 80);
    const summary = sanitizeText(document.getElementById("inp-message").value, 1500);

    let errMsg = "";
    if (name.length < 2) {
      errMsg =
        state.lang === "en"
          ? "Please enter your full name or organization (at least 2 characters)."
          : "Mohon isi nama lengkap atau instansi (minimal 2 karakter).";
    } else if (contact.length < 5) {
      errMsg =
        state.lang === "en"
          ? "Please enter a valid email address or phone/WhatsApp number."
          : "Mohon isi alamat email atau nomor telepon/WhatsApp yang valid.";
    } else if (!DATA.sectors.some((s) => s.id === sectorId)) {
      errMsg =
        state.lang === "en"
          ? "Please select a valid Commission II sector."
          : "Mohon pilih bidang tugas Komisi II yang sesuai.";
    } else if (summary.length < 10) {
      errMsg =
        state.lang === "en"
          ? "Please provide a brief aspiration summary (at least 10 characters)."
          : "Mohon uraikan ringkasan aspirasi atau maksud audiensi (minimal 10 karakter).";
    }

    if (errMsg) {
      if (formErrorEl) {
        formErrorEl.textContent = errMsg;
        formErrorEl.hidden = false;
      }
      return null;
    }

    if (formErrorEl) {
      formErrorEl.textContent = "";
      formErrorEl.hidden = true;
    }
    return { name, contact, sectorId, type, summary };
  }

  function buildWhatsAppUrl({ code, name, contact, sectorLabel, type, summary }) {
    const lines =
      state.lang === "en"
        ? [
            "*PUBLIC ASPIRATION · COMMISSION II DPRD KAB. BOGOR*",
            `Ticket ID: ${code}`,
            `Name/Organization: ${name}`,
            `Contact: ${contact}`,
            `Category: ${sectorLabel} (${type})`,
            `Message: ${summary}`
          ]
        : [
            "*ASPIRASI KOMISI II DPRD KAB. BOGOR*",
            `No. Tiket: ${code}`,
            `Nama/Instansi: ${name}`,
            `Kontak: ${contact}`,
            `Kategori: ${sectorLabel} (${type})`,
            `Pesan: ${summary}`
          ];
    return `https://wa.me/62895382135953?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  function recordTicket(validated) {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const code = `K2-2026-${randomNum}`;
    const { name, contact, sectorId, type, summary } = validated;
    const sectorObj = DATA.sectors.find((s) => s.id === sectorId);
    const sectorLabel = sectorObj ? t(sectorObj.name) : sectorId;
    const now = new Date();
    const createdAt = now.toLocaleDateString(state.lang === "en" ? "en-GB" : "id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });

    const tickets = loadTickets();
    tickets.unshift({ code, name, sectorId, sectorLabel, type, summary, createdAt });
    saveTickets(tickets.slice(0, 20));
    return { code, name, contact, sectorLabel, type, summary };
  }

  formEl.addEventListener("submit", async (e) => {
    e.preventDefault();
    const validated = validateFormInputs();
    if (!validated) return;

    const payload = recordTicket(validated);
    const origLabel = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = state.lang === "en" ? "Sending..." : "Mengirim...";

    let emailSent = false;
    const isOffline = typeof navigator !== "undefined" && navigator.onLine === false;

    if (!isOffline) {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          signal: controller.signal,
          body: JSON.stringify({
            access_key: "85cce03f-5e73-4751-80bb-65502fecc3e7",
            subject: "Aspirasi Baru Komisi II DPRD Kab. Bogor",
            from_name: "Portal Komisi II DPRD Kab. Bogor",
            ticket_id: payload.code,
            nama: payload.name,
            kontak: payload.contact,
            kategori: `${payload.sectorLabel} - ${payload.type}`,
            pesan: payload.summary
          })
        });
        if (res.ok) {
          const json = await res.json().catch(() => ({}));
          emailSent = Boolean(json && json.success);
        }
      } catch (_) {
        emailSent = false;
      } finally {
        clearTimeout(timeoutId);
      }
    }

    submitBtn.disabled = false;
    submitBtn.textContent = origLabel;

    if (emailSent) {
      ticketStatusBanner.textContent =
        state.lang === "en"
          ? "Delivered via email to Secretariat & saved to your browser history."
          : "Terkirim ke email Sekretariat & tersimpan di riwayat peramban Anda.";
    } else if (isOffline) {
      ticketStatusBanner.textContent =
        state.lang === "en"
          ? "You appear to be offline. Your ticket is saved locally and can be forwarded via WhatsApp below."
          : "Koneksi internet sedang luring. Tiket tetap tersimpan di peramban dan dapat dikirim via WhatsApp di bawah.";
    } else {
      ticketStatusBanner.textContent =
        state.lang === "en"
          ? "Ticket saved locally (email gateway unreachable). You may forward it directly via WhatsApp below."
          : "Tiket tersimpan di peramban (layanan email sedang tidak terjangkau). Anda dapat meneruskannya langsung via WhatsApp di bawah.";
    }

    ticketWaBtn.href = buildWhatsAppUrl(payload);
    ticketCodeEl.textContent = payload.code;
    formEl.hidden = true;
    ticketBox.hidden = false;
    renderTicketHistory();
    historyEl.open = true;
  });

  waDirectBtn.addEventListener("click", () => {
    const validated = validateFormInputs();
    if (!validated) return;
    const payload = recordTicket(validated);
    const waUrl = buildWhatsAppUrl(payload);
    ticketStatusBanner.textContent =
      state.lang === "en"
        ? "Ticket saved locally & WhatsApp message prepared."
        : "Tiket tersimpan & pesan WhatsApp telah disiapkan.";
    ticketWaBtn.href = waUrl;
    ticketCodeEl.textContent = payload.code;
    formEl.hidden = true;
    ticketBox.hidden = false;
    renderTicketHistory();
    historyEl.open = true;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });

  copyBtn.addEventListener("click", async () => {
    const code = ticketCodeEl.textContent;
    try {
      await navigator.clipboard.writeText(code);
    } catch (_) {
      // Fallback ignored in restricted contexts
    }
    copyBtn.textContent = DATA.ui[state.lang].copiedTicket;
    setTimeout(() => {
      copyBtn.textContent = DATA.ui[state.lang].copyTicket;
    }, 1800);
  });

  document.getElementById("reset-form-btn").addEventListener("click", () => {
    formEl.reset();
    ticketBox.hidden = true;
    formEl.hidden = false;
  });

  clearHistoryBtn.addEventListener("click", () => {
    saveTickets([]);
    renderTicketHistory();
  });

  // Frontend inspection deterrent (allows normal typing/pasting in inputs & textareas)
  document.addEventListener("contextmenu", (e) => {
    const tag = e.target && e.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    e.preventDefault();
  });

  document.addEventListener("keydown", (e) => {
    const key = (e.key || "").toUpperCase();
    const isInput = e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA");
    if (
      key === "F12" ||
      (e.ctrlKey && e.shiftKey && (key === "I" || key === "J" || key === "C")) ||
      (e.metaKey && e.altKey && key === "I") ||
      (!isInput && e.ctrlKey && key === "U")
    ) {
      e.preventDefault();
    }
  });

  // Smooth Scroll (Lenis) + GSAP ScrollTrigger Motion
  const prefersReducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  let lenisInstance = null;
  let headingTriggers = [];
  let cardTriggers = [];

  if (hasGsap) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }

  if (!prefersReducedMotion && typeof window.Lenis === "function") {
    lenisInstance = new window.Lenis({
      duration: 1.05,
      easing: (x) => Math.min(1, 1.001 - Math.pow(2, -10 * x)),
      smoothWheel: true
    });

    if (hasGsap) {
      lenisInstance.on("scroll", window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => {
        lenisInstance.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const rafLoop = (time) => {
        lenisInstance.raf(time);
        requestAnimationFrame(rafLoop);
      };
      requestAnimationFrame(rafLoop);
    }
  }

  function clearTriggers(list) {
    list.forEach((tr) => {
      if (tr && typeof tr.kill === "function") tr.kill();
    });
    list.length = 0;
  }

  function initHeadingReveals() {
    clearTriggers(headingTriggers);
    if (prefersReducedMotion || !hasGsap) return;

    document.querySelectorAll(".hero-title, .section-title").forEach((heading) => {
      const rawText = (heading.textContent || "").trim();
      if (!rawText) return;

      const words = rawText.split(/\s+/);
      heading.innerHTML = words
        .map((w) => `<span class="word-wrap"><span class="word">${escapeHtml(w)}</span></span>`)
        .join(" ");

      const wordEls = heading.querySelectorAll(".word");
      const tween = window.gsap.fromTo(
        wordEls,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.045,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: heading,
            start: "top 90%",
            once: true
          }
        }
      );
      if (tween && tween.scrollTrigger) {
        headingTriggers.push(tween.scrollTrigger);
      }
    });
  }

  function initCardEntrances() {
    clearTriggers(cardTriggers);
    if (prefersReducedMotion || !hasGsap) return;

    const groups = [
      { container: ".hero-stats", items: ".stat-card" },
      { container: "#leadership-grid", items: ".leader-card" },
      { container: "#agenda-grid", items: ".docket-row" }
    ];

    groups.forEach(({ container, items }) => {
      const rootEl = document.querySelector(container);
      if (!rootEl) return;
      const targets = rootEl.querySelectorAll(items);
      if (!targets.length) return;

      const tween = window.gsap.fromTo(
        targets,
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.07,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: rootEl,
            start: "top 88%",
            once: true
          }
        }
      );
      if (tween && tween.scrollTrigger) {
        cardTriggers.push(tween.scrollTrigger);
      }
    });
  }

  function refreshMotionAnimations() {
    initHeadingReveals();
    initCardEntrances();
    if (hasGsap && !prefersReducedMotion) {
      window.ScrollTrigger.refresh();
    }
  }

  // Route all internal anchor links (including mobile bottom bar) through Lenis
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    closeMobileMenu();
    if (lenisInstance) {
      lenisInstance.scrollTo(target, { offset: -72 });
    } else {
      target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  });

  // Initial Render
  renderAll();
})();
