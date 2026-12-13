/* ==========================================================================
   Work Archive Page (/en/work and /fa/work) with Category Filtering
   & Compact Auto-Rotating Case Studies Promo Banner
   ========================================================================== */

import { PROJECTS } from "../data/projects.js?v=20261213-1705";
import { renderProjectCard } from "../components/project-card.js?v=20261213-1705";
import {
  renderCaseStudiesPromoBanner,
  initCaseStudiesPromoBanners,
} from "../components/case-studies-banner.js?v=20261213-1705";
import { trackEvent } from "../lib/analytics.js?v=20261213-1705";

function getCategoryLabel(cat, content) {
  if (content.lang === "fa" && content.workPage.categoryLabels?.[cat]) {
    return content.workPage.categoryLabels[cat];
  }
  return cat;
}

function formatCount(n, isFa) {
  return isFa ? n.toLocaleString("fa-IR") : String(n);
}

export function renderWorkPage(content) {
  const filterButtons = [
    `<button type="button" class="filter-pill" data-category="ALL" aria-pressed="true">${content.workPage.allFilter}</button>`,
    ...content.workPage.categories.map(
      (cat) =>
        `<button type="button" class="filter-pill" data-category="${cat}" aria-pressed="false">${getCategoryLabel(cat, content)}</button>`
    ),
  ].join("");

  const isFa = content.lang === "fa";

  return `
    <section class="section work-archive-section">
      <div class="container">
        <div class="section-header work-archive-header">
          <div class="eyebrow">
            <span class="eyebrow__dot" aria-hidden="true"></span>
            <span>${content.workPage.eyebrow}</span>
          </div>
          <div class="work-archive-title-row">
            <h1 class="section-title work-archive-title">${content.workPage.heading}</h1>
            <span class="work-archive-count" id="work-archive-count">${formatCount(PROJECTS.length, isFa)} ${isFa ? "پروژه" : "Projects"}</span>
          </div>
          <p class="section-desc work-archive-desc">${content.workPage.description}</p>
        </div>

        ${renderCaseStudiesPromoBanner(content, "work-case-studies")}

        <div class="filter-bar" role="group" aria-label="Project categories">
          ${filterButtons}
        </div>

        <div class="projects-grid" id="work-projects-grid">
          ${PROJECTS.map((proj, idx) => renderProjectCard(proj, content, idx)).join("")}
        </div>
      </div>
    </section>
  `;
}

export function initWorkPage(content) {
  initCaseStudiesPromoBanners();

  const buttons = document.querySelectorAll("[data-category]");
  const grid = document.getElementById("work-projects-grid");
  const countEl = document.getElementById("work-archive-count");
  if (!buttons.length || !grid) return;

  const isFa = content.lang === "fa";

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-category");
      buttons.forEach((b) =>
        b.setAttribute("aria-pressed", String(b.getAttribute("data-category") === cat))
      );

      const filtered =
        cat === "ALL"
          ? PROJECTS
          : PROJECTS.filter((p) => p.categories.includes(cat));

      trackEvent("work_category_filtered", { category: cat, result_count: filtered.length });

      if (countEl) {
        countEl.textContent = `${formatCount(filtered.length, isFa)} ${isFa ? "پروژه" : filtered.length === 1 ? "Project" : "Projects"}`;
      }

      if (!filtered.length) {
        grid.innerHTML = `<p style="color:var(--ink-muted);">${content.workPage.emptyState}</p>`;
        return;
      }

      grid.innerHTML = filtered
        .map((proj, idx) => renderProjectCard(proj, content, idx))
        .join("");

      grid.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
    });
  });
}
