/* ==========================================================================
   IranServer Research Hub Page (/fa/work/iranserver/research/)
   Pattern inspired by sji-design.vercel.app Hub · Styled with alirezafarshchi.ir tokens
   ========================================================================== */

import { IRANSERVER_REPORTS, IRANSERVER_HUB_META } from "../data/iranserver-research/index.js?v=20261210-1338";

const FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
const toFa = (v) => String(v).replace(/\d/g, (d) => FA_DIGITS[d]);

function renderCard(report) {
  const href = `/fa/work/iranserver/research/${report.slug}/`;
  const kpisHtml = (report.hubKpis || [])
    .map(
      (k) => `
      <div class="rr-kpi">
        <b>${k.value}</b>
        <span>${k.label}</span>
      </div>`
    )
    .join("");

  return `
    <a class="rr-rcard" href="${href}" style="--a:${report.accent}">
      <div class="rr-rc-head">
        <span class="rr-date-badge">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          <span>${report.dateFa}</span>
          <span class="en">${report.dateEn}</span>
        </span>
        <span class="rr-cat-pill">${report.categoryTag}</span>
      </div>

      <h2>${report.title}</h2>
      <p>${report.subtitle}</p>

      <div class="rr-kpis">${kpisHtml}</div>

      <div class="rr-rc-foot">
        <div class="rr-author" style="padding:4px 12px 4px 5px;box-shadow:none;background:var(--surface-subtle);">
          <img class="rr-author__av" src="/assets/alireza-portrait-cutout.jpg" alt="${report.author}" width="24" height="24" />
          <strong>${report.author}</strong>
        </div>
        <span class="rr-rc-cta">
          <span>مشاهده گزارش</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
        </span>
      </div>
    </a>
  `;
}

export function renderResearchHubPage() {
  const filtersHtml = IRANSERVER_HUB_META.filters
    .map((f, idx) => {
      const count = f.id === "all" ? IRANSERVER_REPORTS.length : f.slugs.length;
      return `<button type="button" class="rr-pill${idx === 0 ? " on" : ""}" data-hub-filter="${f.id}">${f.label} <small>(${toFa(count)})</small></button>`;
    })
    .join("");

  return `
    <div class="rr-shell">
      <div class="rr-aura" aria-hidden="true"></div>
      <div class="rr-wrap rr-wrap--hub">
        <div class="rr-top-bar">
          <div class="rr-breadcrumb-links">
            <a class="rr-back" href="/fa/work/iranserver/">→ بازگشت به صفحه پروژه ایران‌سرور</a>
            <a class="rr-back" href="/fa/work/">همه پروژه‌ها</a>
          </div>
          <span class="rr-meta-chip">ایران‌سرور · ۴ گزارش مستند</span>
        </div>

        <header>
          <div class="rr-eyebrow">
            <span class="rr-eyebrow__dot" aria-hidden="true"></span>
            <span>${IRANSERVER_HUB_META.eyebrow}</span>
          </div>
          <h1 class="rr-h1">${IRANSERVER_HUB_META.title}</h1>
          <p class="rr-sub">${IRANSERVER_HUB_META.subtitle}</p>

          <div class="rr-hub-meta">
            <div class="rr-hub-pills" id="rr-hub-filters">${filtersHtml}</div>
            <span id="rr-hub-count" style="font-size:0.8rem;font-weight:600;color:var(--ink-muted);">نمایش ${toFa(IRANSERVER_REPORTS.length)} از ${toFa(IRANSERVER_REPORTS.length)} گزارش · مرتب‌شده بر اساس جدیدترین</span>
          </div>
        </header>

        <section class="rr-hub-grid" id="rr-hub-grid" aria-label="فهرست گزارش‌های تحقیق ایران‌سرور">
          ${IRANSERVER_REPORTS.map(renderCard).join("")}
        </section>
      </div>
    </div>
  `;
}

export function initResearchHubPage() {
  const filtersWrap = document.getElementById("rr-hub-filters");
  const grid = document.getElementById("rr-hub-grid");
  const countEl = document.getElementById("rr-hub-count");
  if (!filtersWrap || !grid) return;

  const bindSpotlight = () => {
    grid.querySelectorAll(".rr-rcard").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  };

  bindSpotlight();

  filtersWrap.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-hub-filter]");
    if (!btn) return;
    const filterId = btn.getAttribute("data-hub-filter");
    filtersWrap.querySelectorAll("[data-hub-filter]").forEach((b) => {
      b.classList.toggle("on", b === btn);
    });

    const filterObj = IRANSERVER_HUB_META.filters.find((f) => f.id === filterId);
    const list =
      !filterObj || filterId === "all"
        ? IRANSERVER_REPORTS
        : IRANSERVER_REPORTS.filter((r) => filterObj.slugs.includes(r.slug));

    grid.innerHTML = list.map(renderCard).join("");
    if (countEl) {
      countEl.textContent = `نمایش ${toFa(list.length)} از ${toFa(IRANSERVER_REPORTS.length)} گزارش · مرتب‌شده بر اساس جدیدترین`;
    }
    bindSpotlight();
  });
}
