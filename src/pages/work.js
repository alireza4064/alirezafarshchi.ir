/* ==========================================================================
   Work Archive Page (/en/work and /fa/work) with Category Filtering
   ========================================================================== */

import { PROJECTS } from "../data/projects.js?v=20261213-1602";
import { renderProjectCard } from "../components/project-card.js?v=20261213-1602";
import { dirArrow } from "../components/icons.js?v=20261213-1602";
import { trackEvent } from "../lib/analytics.js?v=20261213-1602";

const CASE_STUDY_BANNERS = [
  {
    slug: "signal",
    accent: "teal",
    cover: "/assets/project-signal.svg?v=20261213-1602",
    protected: true,
    en: {
      eyebrow: "FINTECH · 5M+ USERS",
      title: "Signal — Usability, UX Writing & WCAG Audit",
      desc: "One year of product design work: homepage architecture redesign, content user testing, and WCAG AAA contrast overhaul.",
      metric: "2m 08s → 18m 07s Engagement · 7.94 Contrast",
      cta: "Open Case Study",
      href: "/en/case-study/signal/",
    },
    fa: {
      eyebrow: "فینتک · +۵ میلیون کاربر",
      title: "Signal — بازطراحی، UX Writing و دسترس‌پذیری",
      desc: "گزارش یک سال اقدامات تیم محصول: بازطراحی صفحه اصلی، تست محتوای میکروکپی و ارتقای کنتراست WCAG به سطح AAA.",
      metric: "رشد تعامل ۲:۰۸ ← ۱۸:۰۷ · کنتراست 7.94",
      cta: "مشاهده کیس‌استادی",
      href: "/fa/case-study/signal/",
    },
  },
  {
    slug: "iranserver",
    accent: "blue",
    cover: "/assets/project-iranserver.svg?v=20261213-1602",
    protected: false,
    en: {
      eyebrow: "INFRASTRUCTURE · UX RESEARCH HUB",
      title: "IranServer — UX Research & Funnel Optimization",
      desc: "Quarterly GA4 & Clarity analysis, Nielsen heuristic audits, and competitive benchmarks across domain, cloud, and checkout flows.",
      metric: "+22% Users · -18.5pt Bounce Rate",
      cta: "Explore Research Hub",
      href: "/en/work/iranserver/research/",
    },
    fa: {
      eyebrow: "زیرساخت دیجیتال · مرکز پژوهش UX",
      title: "IranServer — پژوهش UX و بهینه‌سازی قیف خرید",
      desc: "تحلیل فصلی GA4 و Clarity، ارزیابی اکتشافی نیلسن و بنچمارک رقبا در فلوهای دامنه، سرویس ابری و سبد خرید.",
      metric: "۲۲٪+ رشد کاربر · ۱۸.۵٪- کاهش نرخ پرش",
      cta: "مشاهده مرکز پژوهش",
      href: "/fa/work/iranserver/research/",
    },
  },
  {
    slug: "merat-ara",
    accent: "cyan",
    cover: "/assets/project-merat-ara.svg?v=20261213-1602",
    protected: true,
    en: {
      eyebrow: "BANKING · HEURISTIC AUDIT",
      title: "Merat (Ara) — Nielsen 10-Heuristic Evaluation",
      desc: "In-depth usability audit of the Resalat Bank credit assessment portal with severity scoring and actionable UI/UX fixes.",
      metric: "10 Nielsen Principles · Severity-Ranked Audit",
      cta: "Open Case Study",
      href: "/en/case-study/merat-ara/",
    },
    fa: {
      eyebrow: "بانکداری · ارزیابی هیوریستیک",
      title: "Merat (Ara) — ممیزی کاربردپذیری ۱۰ اصل نیلسن",
      desc: "ارزیابی تخصصی سامانه کارشناسان مرآت (بانک رسالت) همراه با درجه‌بندی شدت خطاها، اسکرین‌شات‌ها و راهکارهای اجرایی.",
      metric: "ممیزی ۱۰ اصل نیلسن · تحلیل شدت خطا",
      cta: "مشاهده کیس‌استادی",
      href: "/fa/case-study/merat-ara/",
    },
  },
  {
    slug: "part-crm-hr",
    accent: "indigo",
    cover: "/assets/project-part-crm.svg?v=20261213-1602",
    protected: true,
    en: {
      eyebrow: "ENTERPRISE B2B · PART SOFTWARE",
      title: "Part CRM & HR Management — Enterprise UX",
      desc: "Streamlining internal HR & CRM workflows, role-based dashboards, and high-density data tables at Part Software Group.",
      metric: "CRM & HR Flows · Role-Based Enterprise UI",
      cta: "Open Case Study",
      href: "/en/case-study/part-crm-hr/",
    },
    fa: {
      eyebrow: "سازمانی B2B · گروه نرم‌افزاری پارت",
      title: "CRM و مدیریت منابع انسانی پارت — تجربه سازمانی",
      desc: "طراحی فلوهای یکپارچه CRM و منابع انسانی، داشبوردهای نقش‌محور و جداول داده پرتراکم در Part Software Group.",
      metric: "فلوهای CRM و HR · طراحی سیستم سازمانی",
      cta: "مشاهده کیس‌استادی",
      href: "/fa/case-study/part-crm-hr/",
    },
  },
  {
    slug: "gol-ya-pooch",
    accent: "warm",
    cover: "/assets/project-gol-ya-pooch.svg?v=20261213-1602",
    protected: true,
    en: {
      eyebrow: "MOBILE GAME · FULL FIGMA ACCESS",
      title: "Gol ya Pooch — Game UX Flows & Card System",
      desc: "End-to-end multiplayer flows, 6-card ability mechanics, and full 24-screen interactive Figma board (unreleased by investor decision).",
      metric: "24 Game Screens · Interactive Full-View Figma",
      cta: "Open Case Study",
      href: "/en/case-study/gol-ya-pooch/",
    },
    fa: {
      eyebrow: "بازی موبایل · دسترسی به فایل کامل فیگما",
      title: "گل یا پوچ — دیزاین فلو بازی و سیستم کارت‌ها",
      desc: "فلوهای سرتاسری گیم‌پلی آنلاین، مکانیک ۶ کارت قابلیت و بوم تمام‌صفحه ۲۴ اسکرین (منتشرنشده با تصمیم سرمایه‌گذار).",
      metric: "۲۴ صفحه کامل · نمای تمام‌صفحه فیگما",
      cta: "مشاهده کیس‌استادی",
      href: "/fa/case-study/gol-ya-pooch/",
    },
  },
];

function renderCaseStudiesBannerSection(content) {
  const isFa = content.lang === "fa";
  const total = CASE_STUDY_BANNERS.length;

  const slidesHtml = CASE_STUDY_BANNERS.map((item, idx) => {
    const d = item[content.lang];
    return `
      <div class="work-promo-slide ${idx === 0 ? "is-active" : ""}" data-promo-slide="${idx}" aria-hidden="${idx === 0 ? "false" : "true"}">
        <a class="work-promo-card" href="${d.href}">
          <div class="work-promo-card__media">
            <img src="${item.cover}" alt="${d.title}" loading="${idx === 0 ? "eager" : "lazy"}" decoding="async" />
          </div>
          <div class="work-promo-card__body">
            <div class="work-promo-card__meta">
              <span class="work-promo-card__badge">${isFa ? "کیس‌استادی" : "CASE STUDY"} · 0${idx + 1}/0${total}</span>
              <span class="work-promo-card__lock ${item.protected ? "is-locked" : "is-open"}">
                ${item.protected ? (isFa ? "🔒 نیازمند تأیید" : "🔒 Protected") : (isFa ? "✦ آزاد" : "✦ Open")}
              </span>
              <span class="work-promo-card__metric">${d.metric}</span>
            </div>
            <h2 class="work-promo-card__title">${d.title}</h2>
            <p class="work-promo-card__desc">${d.desc}</p>
          </div>
          <div class="work-promo-card__action">
            <span class="btn btn--primary btn--sm">
              <span>${d.cta}</span>
              <span aria-hidden="true">${dirArrow(content.lang)}</span>
            </span>
          </div>
        </a>
      </div>
    `;
  }).join("");

  const dotsHtml = CASE_STUDY_BANNERS.map(
    (item, idx) => `
      <button
        type="button"
        class="work-promo-dot ${idx === 0 ? "is-active" : ""}"
        data-promo-dot="${idx}"
        aria-label="${item[content.lang].title}"
      ></button>
    `
  ).join("");

  return `
    <section class="work-promo" id="case-studies" aria-label="${isFa ? "کیس‌استادی‌های منتخب" : "Featured Case Studies"}">
      <div class="work-promo__viewport" id="work-promo-viewport">
        ${slidesHtml}
      </div>
      <div class="work-promo__bar">
        <div class="work-promo__dots" role="tablist">${dotsHtml}</div>
        <div class="work-promo__nav" dir="ltr">
          <button type="button" class="work-promo__btn" id="work-cs-prev" aria-label="Previous case study">‹</button>
          <button type="button" class="work-promo__btn" id="work-cs-next" aria-label="Next case study">›</button>
        </div>
      </div>
    </section>
  `;
}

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
          <p class="section-desc">${content.workPage.description}</p>
        </div>

        ${renderCaseStudiesBannerSection(content)}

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
  // Compact auto-rotating Case Studies promo banner with manual controls & swipe
  const promo = document.getElementById("case-studies");
  if (promo) {
    const slides = Array.from(promo.querySelectorAll("[data-promo-slide]"));
    const dots = Array.from(promo.querySelectorAll("[data-promo-dot]"));
    const prevBtn = document.getElementById("work-cs-prev");
    const nextBtn = document.getElementById("work-cs-next");
    let active = 0;
    let timer = null;

    const show = (nextIdx) => {
      active = (nextIdx + slides.length) % slides.length;
      slides.forEach((s, i) => {
        const on = i === active;
        s.classList.toggle("is-active", on);
        s.setAttribute("aria-hidden", String(!on));
      });
      dots.forEach((d, i) => d.classList.toggle("is-active", i === active));
    };

    const stop = () => {
      if (timer) { clearInterval(timer); timer = null; }
    };
    const start = () => {
      stop();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      timer = setInterval(() => show(active + 1), 4800);
    };

    prevBtn?.addEventListener("click", () => { show(active - 1); start(); });
    nextBtn?.addEventListener("click", () => { show(active + 1); start(); });
    dots.forEach((d, i) => d.addEventListener("click", () => { show(i); start(); }));

    promo.addEventListener("mouseenter", stop);
    promo.addEventListener("mouseleave", start);
    promo.addEventListener("focusin", stop);
    promo.addEventListener("focusout", start);

    // Touch swipe support on mobile
    let touchStartX = 0;
    promo.addEventListener("touchstart", (e) => {
      touchStartX = e.touches[0]?.clientX || 0;
      stop();
    }, { passive: true });
    promo.addEventListener("touchend", (e) => {
      const dx = (e.changedTouches[0]?.clientX || 0) - touchStartX;
      if (Math.abs(dx) > 40) show(active + (dx < 0 ? 1 : -1));
      start();
    }, { passive: true });

    start();
  }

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
