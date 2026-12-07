/**
 * DEJOEOCEAN LIMITED — Core Site Interactions & UI Modules
 */

(function () {
  "use strict";

  const company = window.DEJOEOCEAN_COMPANY || {};
  const services = window.DEJOEOCEAN_SERVICES || [];
  const categories = window.DEJOEOCEAN_CATEGORIES || [];

  /* ---------- Utilities ---------- */
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let toastTimer = null;
  function showToast(message) {
    let el = document.getElementById("site-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "site-toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 3200);
  }

  /* ---------- Sticky Header Scroll State ---------- */
  function initStickyHeader() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 14);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Mobile Navigation Drawer ---------- */
  function initMobileMenu() {
    const toggleBtn = document.querySelector("[data-menu-open]");
    const drawer = document.getElementById("mobile-drawer");
    if (!toggleBtn || !drawer) return;

    const closeBtns = drawer.querySelectorAll("[data-menu-close]");
    const open = () => {
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      toggleBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    };
    const close = () => {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      toggleBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    };

    toggleBtn.addEventListener("click", open);
    closeBtns.forEach((btn) => btn.addEventListener("click", close));
    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) close();
    });
  }

  /* ---------- Safe Scroll Reveal ---------- */
  function initScrollReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("js-reveal-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    els.forEach((el) => observer.observe(el));

    // Safety fallback: ensure nothing ever remains hidden after 1.6s if already scrolled past or short viewport
    setTimeout(() => {
      els.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 120) {
          el.classList.add("is-visible");
        }
      });
    }, 650);
  }

  /* ---------- Copy-to-Clipboard Chips ---------- */
  function initCopyChips() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-copy]");
      if (!btn) return;
      const text = btn.getAttribute("data-copy");
      if (!text) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          () => showToast(`Copied ${text}`),
          () => fallbackCopy(text)
        );
      } else {
        fallbackCopy(text);
      }
    });
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(`Copied ${text}`);
    } catch (_) {
      showToast(text);
    }
    document.body.removeChild(ta);
  }

  /* ---------- Render Helpers for Services ---------- */
  function buildServiceOptionsHtml(selectedTitle) {
    const opts = [
      `<option value="Multiple Services / General Maritime Inquiry">Multiple Services / General Maritime Inquiry</option>`
    ];
    services.forEach((s) => {
      const sel = selectedTitle && selectedTitle === s.title ? " selected" : "";
      opts.push(`<option value="${escapeHtml(s.title)}"${sel}>${s.number} — ${escapeHtml(s.title)}</option>`);
    });
    return opts.join("");
  }

  function buildPortOptionsHtml() {
    if (Array.isArray(company.portGroups) && company.portGroups.length) {
      return company.portGroups
        .map(
          (group) => `
          <optgroup label="${escapeHtml(group.label)}">
            ${group.ports.map((p) => `<option value="${escapeHtml(p)}">${escapeHtml(p)}</option>`).join("")}
          </optgroup>
        `
        )
        .join("");
    }
    return (company.ports || []).map((p) => `<option value="${escapeHtml(p)}">${escapeHtml(p)}</option>`).join("");
  }

  /* ---------- Homepage Featured 3 Services ---------- */
  function renderFeaturedServices() {
    const container = document.getElementById("featured-services-grid");
    if (!container) return;
    const featured = services.filter((s) => s.featured);
    container.innerHTML = featured
      .map(
        (s) => `
      <article class="service-card reveal">
        <div class="service-card__media">
          <img src="${escapeHtml(s.image)}" alt="${escapeHtml(s.imageAlt)}" loading="lazy" width="640" height="400">
          <span class="service-card__num">${escapeHtml(s.number)}</span>
          <span class="service-card__cat">${escapeHtml(s.categoryLabel)}</span>
        </div>
        <div class="service-card__body">
          <h3 class="service-card__title">${escapeHtml(s.title)}</h3>
          <p class="service-card__desc">${escapeHtml(s.fullDesc)}</p>
          <div class="service-card__footer">
            <a class="text-link" href="services.html#${escapeHtml(s.id)}">
              View Details
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
            <button type="button" class="btn btn--outline btn--sm" data-open-quote="${escapeHtml(s.title)}">Request Quote</button>
          </div>
        </div>
      </article>
    `
      )
      .join("");
  }

  /* ---------- Homepage Complete 13-Service Interactive Showcase ---------- */
  function renderHomeDirectory() {
    const grid = document.getElementById("home-directory-grid");
    const pillsWrap = document.getElementById("home-directory-filters");
    if (!grid || !pillsWrap) return;

    let activeCat = "all";

    function drawPills() {
      pillsWrap.innerHTML = categories
        .map(
          (cat) => `
        <button type="button" class="filter-pill ${cat.id === activeCat ? "is-active" : ""}" data-cat="${escapeHtml(cat.id)}">
          ${escapeHtml(cat.label)} (${cat.count})
        </button>
      `
        )
        .join("");
    }

    function drawCards() {
      const list = activeCat === "all" ? services : services.filter((s) => s.category === activeCat);
      grid.innerHTML = list
        .map(
          (s) => `
        <button type="button" class="directory-card" data-open-service-detail="${escapeHtml(s.id)}" aria-label="View full details for ${escapeHtml(s.title)}">
          <div class="directory-card__img">
            <img src="${escapeHtml(s.image)}" alt="${escapeHtml(s.imageAlt)}" loading="lazy" width="520" height="325">
          </div>
          <div class="directory-card__body">
            <div class="directory-card__meta">
              <span>SERVICE ${escapeHtml(s.number)}</span>
              <span>${escapeHtml(s.categoryLabel)}</span>
            </div>
            <h3 class="directory-card__title">${escapeHtml(s.title)}</h3>
            <p class="directory-card__text">${escapeHtml(s.shortDesc)}</p>
          </div>
        </button>
      `
        )
        .join("");
    }

    pillsWrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      activeCat = btn.getAttribute("data-cat");
      drawPills();
      drawCards();
    });

    drawPills();
    drawCards();
  }

  /* ---------- Services Page Full 13-Service Catalog ---------- */
  function renderFullCatalog() {
    const grid = document.getElementById("full-catalog-grid");
    const pillsWrap = document.getElementById("catalog-filters");
    const searchInput = document.getElementById("catalog-search");
    const countLabel = document.getElementById("catalog-count");
    if (!grid || !pillsWrap) return;

    const params = new URLSearchParams(window.location.search);
    let activeCat = params.get("category") || "all";
    if (!categories.some((c) => c.id === activeCat)) activeCat = "all";
    let query = "";

    function drawPills() {
      pillsWrap.innerHTML = categories
        .map(
          (cat) => `
        <button type="button" class="filter-pill ${cat.id === activeCat ? "is-active" : ""}" data-cat="${escapeHtml(cat.id)}">
          ${escapeHtml(cat.label)} (${cat.count})
        </button>
      `
        )
        .join("");
    }

    function drawCards() {
      const q = query.trim().toLowerCase();
      const filtered = services.filter((s) => {
        const matchCat = activeCat === "all" || s.category === activeCat;
        const matchQuery =
          !q ||
          s.title.toLowerCase().includes(q) ||
          s.fullDesc.toLowerCase().includes(q) ||
          s.categoryLabel.toLowerCase().includes(q) ||
          s.highlights.some((h) => h.toLowerCase().includes(q));
        return matchCat && matchQuery;
      });

      if (countLabel) {
        countLabel.textContent = `Showing ${filtered.length} of ${services.length} maritime & logistics services`;
      }

      if (!filtered.length) {
        grid.innerHTML = `
          <div class="catalog-empty">
            <h3>No matching service found</h3>
            <p style="margin: 0.5rem 0 1.2rem; color: var(--ink-secondary);">Try clearing your search filter or send us a custom vessel requirement directly.</p>
            <button type="button" class="btn btn--primary btn--sm" id="reset-catalog-filters">Show All 13 Services</button>
          </div>
        `;
        const resetBtn = document.getElementById("reset-catalog-filters");
        if (resetBtn) {
          resetBtn.addEventListener("click", () => {
            activeCat = "all";
            query = "";
            if (searchInput) searchInput.value = "";
            drawPills();
            drawCards();
          });
        }
        return;
      }

      grid.innerHTML = filtered
        .map(
          (s) => `
        <article class="service-card" id="${escapeHtml(s.id)}">
          <div class="service-card__media">
            <img src="${escapeHtml(s.image)}" alt="${escapeHtml(s.imageAlt)}" loading="lazy" width="680" height="425">
            <span class="service-card__num">SERVICE ${escapeHtml(s.number)}</span>
            <span class="service-card__cat">${escapeHtml(s.categoryLabel)}</span>
          </div>
          <div class="service-card__body">
            <h3 class="service-card__title">${escapeHtml(s.title)}</h3>
            <p class="service-card__desc">${escapeHtml(s.fullDesc)}</p>
            <ul class="service-card__highlights">
              ${s.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
            <div class="service-card__footer">
              <button type="button" class="btn btn--primary btn--sm" data-open-quote="${escapeHtml(s.title)}">
                Request This Service
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </button>
              <a class="text-link" href="tel:+2349017976721">24/7 Dispatch</a>
            </div>
          </div>
        </article>
      `
        )
        .join("");
    }

    pillsWrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      activeCat = btn.getAttribute("data-cat");
      drawPills();
      drawCards();
    });

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        query = e.target.value;
        drawCards();
      });
    }

    drawPills();
    drawCards();

    // Scroll to hash anchor if arriving from Homepage Featured Service link
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 180);
      }
    }
  }

  /* ---------- Service Detail Quick-View Modal ---------- */
  function ensureDetailModal() {
    let modal = document.getElementById("service-detail-modal");
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = "service-detail-modal";
    modal.className = "modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "detail-modal-title");
    modal.innerHTML = `
      <div class="modal__backdrop" data-modal-close></div>
      <div class="modal__dialog">
        <div class="modal__header">
          <div>
            <p id="detail-modal-eyebrow" style="text-transform: uppercase; letter-spacing: 0.12em; font-size: 0.74rem; color: var(--gold-light); font-weight: 700;"></p>
            <h3 id="detail-modal-title"></h3>
          </div>
          <button type="button" class="modal__close" data-modal-close aria-label="Close service details">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
        <div class="modal__body" id="detail-modal-body"></div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.addEventListener("click", (e) => {
      if (e.target.closest("[data-modal-close]")) closeModal(modal);
    });
    return modal;
  }

  function openServiceDetail(serviceId) {
    const svc = services.find((s) => s.id === serviceId);
    if (!svc) return;
    const modal = ensureDetailModal();
    modal.querySelector("#detail-modal-eyebrow").textContent = `Service ${svc.number} • ${svc.categoryLabel}`;
    modal.querySelector("#detail-modal-title").textContent = svc.title;
    modal.querySelector("#detail-modal-body").innerHTML = `
      <img class="detail-modal__img" src="${escapeHtml(svc.image)}" alt="${escapeHtml(svc.imageAlt)}">
      <p style="font-size: 0.98rem; color: var(--ink-secondary); line-height: 1.72; margin-bottom: 1.25rem;">${escapeHtml(svc.fullDesc)}</p>
      <h4 style="font-size: 0.92rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--navy-900); margin-bottom: 0.75rem;">Key Capabilities &amp; Deliverables</h4>
      <ul class="service-card__highlights" style="border-top: none; padding-top: 0; margin-bottom: 1.5rem;">
        ${svc.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
      </ul>
      <div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
        <button type="button" class="btn btn--primary" data-detail-to-quote="${escapeHtml(svc.title)}">Request Quote for This Service</button>
        <a class="btn btn--outline" href="services.html#${escapeHtml(svc.id)}">Open in Services Page</a>
      </div>
    `;

    const quoteTrigger = modal.querySelector("[data-detail-to-quote]");
    if (quoteTrigger) {
      quoteTrigger.addEventListener("click", () => {
        closeModal(modal);
        openQuoteModal(svc.title);
      });
    }

    openModal(modal);
  }

  /* ---------- Global Quote / Vessel Call RFQ Modal ---------- */
  function ensureQuoteModal() {
    let modal = document.getElementById("quote-modal");
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = "quote-modal";
    modal.className = "modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "quote-modal-title");
    modal.innerHTML = `
      <div class="modal__backdrop" data-modal-close></div>
      <div class="modal__dialog">
        <div class="modal__header">
          <div>
            <h3 id="quote-modal-title">Request a Maritime Quote / Vessel Call</h3>
            <p>Dispatched directly to DejoeOcean Operations (${escapeHtml(company.primaryEmail)} &amp; ${escapeHtml(company.supplyEmail)})</p>
          </div>
          <button type="button" class="modal__close" data-modal-close aria-label="Close quote modal">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
        <div class="modal__body">
          <form class="rfq-form" data-rfq-form novalidate>
            <div class="form-grid">
              <div class="form-field">
                <label for="mq-name">Full Name / Rank *</label>
                <input id="mq-name" name="name" type="text" required placeholder="e.g. Capt. John Adeyemi / Procurement Officer">
              </div>
              <div class="form-field">
                <label for="mq-company">Company / Vessel Name *</label>
                <input id="mq-company" name="company" type="text" required placeholder="e.g. MV Atlantic Star / Logistics Corp">
              </div>
              <div class="form-field">
                <label for="mq-email">Email Address *</label>
                <input id="mq-email" name="email" type="email" required placeholder="you@company.com">
              </div>
              <div class="form-field">
                <label for="mq-phone">Phone / WhatsApp *</label>
                <input id="mq-phone" name="phone" type="tel" required placeholder="+234 ...">
              </div>
              <div class="form-field">
                <label for="mq-service">Required Service *</label>
                <select id="mq-service" name="service" required>
                  ${buildServiceOptionsHtml("")}
                </select>
              </div>
              <div class="form-field">
                <label for="mq-port">West Africa &amp; Cameroon Port / Terminal</label>
                <select id="mq-port" name="port">
                  ${buildPortOptionsHtml()}
                </select>
              </div>
              <div class="form-field form-field--full">
                <label for="mq-details">Scope, Quantities &amp; Vessel ETA *</label>
                <textarea id="mq-details" name="details" required placeholder="Share vessel ETA, berth/anchorage status, items/quantities required, or clearing documentation notes..."></textarea>
              </div>
            </div>
            <div class="form-actions">
              <button type="submit" class="btn btn--primary">Prepare Dispatch Inquiry</button>
              <a class="btn btn--whatsapp" href="https://wa.me/${escapeHtml(company.whatsappNumber)}?text=Hello%20DejoeOcean%20Limited%2C%20I%20would%20like%20to%20request%20a%20quote." target="_blank" rel="noopener">Direct WhatsApp Desk</a>
            </div>
            <div class="form-feedback" data-rfq-feedback></div>
          </form>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.addEventListener("click", (e) => {
      if (e.target.closest("[data-modal-close]")) closeModal(modal);
    });

    bindRfqForm(modal.querySelector("[data-rfq-form]"));
    return modal;
  }

  function openQuoteModal(preselectedService) {
    const modal = ensureQuoteModal();
    const select = modal.querySelector("#mq-service");
    if (select && preselectedService) {
      select.value = preselectedService;
    }
    const feedback = modal.querySelector("[data-rfq-feedback]");
    if (feedback) feedback.classList.remove("is-visible");
    openModal(modal);
  }

  function openModal(modal) {
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeModal(modal) {
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  /* ---------- RFQ Form Submission (Email + WhatsApp + Copy) ---------- */
  function bindRfqForm(form) {
    if (!form || form.dataset.bound === "true") return;
    form.dataset.bound = "true";

    // Populate select options if placeholders exist (Contact Page form)
    const serviceSelect = form.querySelector("select[name='service']");
    if (serviceSelect && serviceSelect.options.length <= 1) {
      serviceSelect.innerHTML = buildServiceOptionsHtml("");
    }
    const portSelect = form.querySelector("select[name='port']");
    if (portSelect && portSelect.options.length <= 1) {
      portSelect.innerHTML = buildPortOptionsHtml();
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const data = new FormData(form);
      const name = (data.get("name") || "").toString().trim();
      const org = (data.get("company") || "").toString().trim();
      const email = (data.get("email") || "").toString().trim();
      const phone = (data.get("phone") || "").toString().trim();
      const service = (data.get("service") || "General Maritime Inquiry").toString().trim();
      const port = (data.get("port") || "West Africa / Cameroon Port").toString().trim();
      const details = (data.get("details") || "").toString().trim();

      const subject = `[DejoeOcean RFQ] ${service} — ${org || name}`;
      const bodyLines = [
        "Dear DejoeOcean Limited Operations Team,",
        "",
        "Please find my service inquiry / quotation request below:",
        "",
        `Name / Contact: ${name}`,
        `Company / Vessel: ${org || "N/A"}`,
        `Email: ${email}`,
        `Phone / WhatsApp: ${phone}`,
        `Requested Service: ${service}`,
        `Port / Location: ${port}`,
        "",
        "Details / Requirements:",
        details,
        "",
        "Sent via DejoeOcean Limited Website"
      ];
      const plainSummary = bodyLines.join("\n");

      const mailtoHref = `mailto:${company.primaryEmail}?cc=${company.supplyEmail}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(plainSummary)}`;
      const whatsappHref = `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(plainSummary)}`;

      const feedback = form.querySelector("[data-rfq-feedback]");
      if (feedback) {
        feedback.innerHTML = `
          <h4>Inquiry Ready for Immediate Dispatch</h4>
          <p>Choose your preferred instant channel below to send directly to <strong>${escapeHtml(company.primaryEmail)}</strong> (CC: <strong>${escapeHtml(company.supplyEmail)}</strong>) or our 24/7 WhatsApp operations line (<strong>${escapeHtml(company.phoneDisplay)}</strong>).</p>
          <div class="form-feedback__btns">
            <a class="btn btn--primary btn--sm" href="${mailtoHref}">Send via Email App</a>
            <a class="btn btn--whatsapp btn--sm" href="${whatsappHref}" target="_blank" rel="noopener">Send via WhatsApp</a>
            <button type="button" class="btn btn--outline btn--sm" data-copy-summary>Copy Summary</button>
          </div>
        `;
        feedback.classList.add("is-visible");
        const copyBtn = feedback.querySelector("[data-copy-summary]");
        if (copyBtn) {
          copyBtn.addEventListener("click", () => {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(plainSummary).then(() => showToast("Inquiry summary copied to clipboard"));
            } else {
              fallbackCopy(plainSummary);
            }
          });
        }
        feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      showToast("Inquiry prepared — choose Email or WhatsApp to dispatch!");
    });
  }

  /* ---------- Global Event Delegation ---------- */
  function initGlobalDelegation() {
    document.addEventListener("click", (e) => {
      const quoteBtn = e.target.closest("[data-open-quote]");
      if (quoteBtn) {
        e.preventDefault();
        openQuoteModal(quoteBtn.getAttribute("data-open-quote") || "");
        return;
      }

      const detailBtn = e.target.closest("[data-open-service-detail]");
      if (detailBtn) {
        e.preventDefault();
        openServiceDetail(detailBtn.getAttribute("data-open-service-detail"));
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal.is-open").forEach((m) => closeModal(m));
      }
    });
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initStickyHeader();
    initMobileMenu();
    renderFeaturedServices();
    renderHomeDirectory();
    renderFullCatalog();
    document.querySelectorAll("[data-rfq-form]").forEach(bindRfqForm);
    initCopyChips();
    initGlobalDelegation();
    initScrollReveal();

    // Update copyright year automatically
    document.querySelectorAll("[data-year]").forEach((el) => {
      el.textContent = new Date().getFullYear();
    });
  });
})();
