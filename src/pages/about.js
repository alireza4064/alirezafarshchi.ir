/* ==========================================================================
   About Page (/en/about and /fa/about)
   Full narrative, real portrait chip, career timeline, transparent freelance
   engagements, skills matrix, education, and real certifications.
   ========================================================================== */

import { PROFILE } from "../data/content-en.js?v=20261213-0959";
import { ICON_ARROW_UP_RIGHT } from "../components/icons.js?v=20261213-0959";

export function renderAboutPage(content) {
  const a = content.aboutPage;
  const isFa = content.lang === "fa";

  return `
    <!-- Full-Width Interactive Falling-Code Portrait Hero Banner -->
    <section class="about-page-hero">
      <div class="about-page-hero__canvas-wrap" id="about-portrait-stage" aria-label="${PROFILE.name} interactive code portrait">
        <div class="about-matrix-modes" role="group" aria-label="${isFa ? "رنگ پس‌زمینه پورتریت" : "Portrait code color mode"}">
          <button type="button" class="about-matrix-dot about-matrix-dot--blue is-active" data-matrix-color="blue" title="${isFa ? "آبی کبالت" : "Cobalt Blue"}"></button>
          <button type="button" class="about-matrix-dot about-matrix-dot--green" data-matrix-color="green" title="${isFa ? "سبز ماتریکس" : "Matrix Green"}"></button>
          <button type="button" class="about-matrix-dot about-matrix-dot--mono" data-matrix-color="mono" title="${isFa ? "سیاه‌وسفید" : "Monochrome"}"></button>
        </div>
        <canvas class="about-portrait-canvas" id="about-portrait-canvas"></canvas>
        <div class="about-page-hero__veil" aria-hidden="true"></div>
      </div>

      <div class="container container--narrow about-page-hero__content">
        <div class="eyebrow">
          <span class="eyebrow__dot" aria-hidden="true"></span>
          <span>${a.eyebrow}</span>
        </div>
        <h1 class="section-title" style="font-size:clamp(2.2rem,4.4vw,3.5rem);">${a.heading}</h1>
        <p class="section-desc" style="margin-bottom:20px;">${a.lead}</p>
        <div class="about-body">
          ${content.about.paragraphs.map((p) => `<p>${p}</p>`).join("")}
        </div>
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:26px;">
          <a class="btn btn--primary" href="${PROFILE.resumeUrl}" data-open-resume="true">
            <span>${content.experience.cta}</span>
            ${ICON_ARROW_UP_RIGHT}
          </a>
          <button type="button" class="btn btn--secondary" data-open-contact="true">
            <span>${content.nav.cta}</span>
          </button>
        </div>
      </div>
    </section>

    <!-- Full Professional Timeline -->
    <section class="section section--bordered">
      <div class="container container--narrow">
        <h2 class="section-title" style="margin-bottom:32px;">${a.experienceHeading}</h2>
        <div style="display:grid;gap:20px;">
          ${content.experience.entries
            .map(
              (entry) => `
            <article class="overview-block reveal">
              <div style="display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:10px;">
                <div>
                  <h3 style="font-size:1.25rem;font-weight:700;">${entry.company}</h3>
                  <div style="color:var(--primary-text-on-soft);font-weight:600;font-size:var(--text-sm);">${entry.role}</div>
                </div>
                <div style="text-align:end;">
                  <div style="font-weight:600;font-size:var(--text-sm);">${entry.period}</div>
                  <div style="color:var(--ink-subtle);font-size:var(--text-caption);">${entry.domain} · ${entry.location}</div>
                </div>
              </div>
              <ul>
                ${entry.highlights.map((h) => `<li>${h}</li>`).join("")}
              </ul>
            </article>
          `
            )
            .join("")}
        </div>
      </div>
    </section>

    <!-- Transparent Overlapping Freelance Work -->
    <section class="section section--bordered">
      <div class="container container--narrow">
        <h2 class="section-title" style="margin-bottom:12px;">${a.freelanceHeading}</h2>
        <p class="section-desc" style="margin-bottom:28px;">${content.experience.additionalNote}</p>
        <div style="display:grid;gap:16px;">
          ${content.experience.freelanceEntries
            .map(
              (item) => `
            <article class="overview-block reveal">
              <div style="display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:8px;">
                <div>
                  <h3 style="font-size:1.1rem;font-weight:700;">${item.company}</h3>
                  <div style="color:var(--primary-text-on-soft);font-size:var(--text-sm);font-weight:500;">${item.role}</div>
                </div>
                <div style="font-size:var(--text-sm);color:var(--ink-muted);">${item.period}</div>
              </div>
              <p style="margin-bottom:10px;">${item.summary}</p>
              <div class="pill">${item.overlapNote}</div>
            </article>
          `
            )
            .join("")}
        </div>
      </div>
    </section>

    <!-- Skills Matrix -->
    <section class="section section--bordered">
      <div class="container container--narrow">
        <h2 class="section-title" style="margin-bottom:28px;">${a.skillsHeading}</h2>
        <div class="skills-grid">
          ${a.skillGroups
            .map(
              (group) => `
            <div class="skill-group reveal">
              <h3>${group.title}</h3>
              <div class="skill-tags">
                ${group.items.map((skill) => `<span class="pill">${skill}</span>`).join("")}
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    </section>

    <!-- Education & Certifications -->
    <section class="section section--bordered">
      <div class="container container--narrow">
        <h2 class="section-title" style="margin-bottom:28px;">${a.educationHeading}</h2>

        <div class="overview-block reveal" style="margin-bottom:20px;">
          <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;">
            <div>
              <h3 style="font-size:1.15rem;font-weight:700;">${a.education.school}</h3>
              <p style="color:var(--primary-text-on-soft);font-weight:500;">${a.education.degree}</p>
            </div>
            <div style="color:var(--ink-muted);font-size:var(--text-sm);">
              ${a.education.period} · ${a.education.location}
            </div>
          </div>
        </div>

        <div class="skills-grid">
          ${a.certifications
            .map(
              (cert) => `
            <article class="cert-card reveal">
              <div class="cert-card__org">${cert.org}</div>
              <h3 style="font-size:1rem;font-weight:600;line-height:1.4;">${cert.title}</h3>
              ${
                cert.url
                  ? `<a href="${cert.url}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:5px;color:var(--primary-text-on-soft);font-size:var(--text-sm);font-weight:600;margin-top:6px;"><span>${isFa ? "استعلام و مشاهده مدرک" : "Verify credential"}</span>${ICON_ARROW_UP_RIGHT}</a>`
                  : ""
              }
              ${
                cert.image
                  ? `<img src="${cert.image}" alt="${cert.title}" loading="lazy" style="margin-top:12px;border-radius:10px;border:1px solid var(--border);" />`
                  : ""
              }
            </article>
          `
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}
