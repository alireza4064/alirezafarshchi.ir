/* ==========================================================================
   Dedicated Full-View Gated Interactive Figma Page
   Routes: /fa/figma/gol-ya-pooch/ and /en/figma/gol-ya-pooch/
   - Access-limited by default: visitors request access (Name + Email -> Telegram
     alert + optional auto-email via Cloudflare Worker) OR unlock via personal
     ?key=... link / access code verified via SHA-256 (zero plaintext code in JS).
   - Unlocked view: Full-viewport interactive Figma canvas with all 24 screens,
     zoom (25%-250%), free drag-panning, section jump sidebar, and lightbox.
   ========================================================================== */

import { SITE_CONFIG } from "../config.js?v=20261213-1552";
import { backDirArrow } from "../components/icons.js?v=20261213-1552";
import { trackEvent } from "../lib/analytics.js?v=20261213-1552";

const ASSET_V = "20261213-1552";

// SHA-256 hash of the private access code (no plaintext code in public source)
const ACCESS_HASH_MAP = {
  "gol-ya-pooch": "76a5283433fad9cdbd74ca5d21302dab8916bf7f441bbaa4ca46ac17db5edf56",
};

const FULL_FIGMA_PROJECTS = {
  "gol-ya-pooch": {
    slug: "gol-ya-pooch",
    cover: `/assets/project-gol-ya-pooch.svg?v=${ASSET_V}`,
    en: {
      title: "Gol ya Pooch — Full Figma File",
      subtitle: "24 high-resolution game screens across onboarding, card mechanics, online gameplay, and result states.",
      badge: "Unreleased Mobile Game · Access Required",
      gateTitle: "Request Full Figma Access",
      gateDesc:
        "This game was not launched due to an investor decision. Submit your email to request access — once approved, you'll receive an email with your private link to open the full 24-screen interactive Figma view.",
      tabRequest: "Request Access",
      tabUnlock: "I Have an Access Code",
      nameLabel: "Your Name",
      namePlaceholder: "e.g. Sara Karimi",
      emailLabel: "Work or Personal Email",
      emailPlaceholder: "you@company.com",
      noteLabel: "Role / Context (optional)",
      notePlaceholder: "e.g. Hiring Manager at ..., Product Lead",
      submitBtn: "Send Access Request",
      codeLabel: "Access Code",
      codePlaceholder: "Enter the access code from your email",
      unlockBtn: "Unlock Full Figma View",
      backLabel: "Back to Project Overview",
      sentOk: "Request sent! Once Alireza approves it, your private full-view link will be emailed to you.",
      sentErr: "Could not send right now. Please try again or email farshchi78@gmail.com directly.",
      invalidCode: "That access code doesn't match. Please check the email you received.",
      emptyFields: "Please enter both your name and a valid email address.",
      toolbarHint: "Drag to pan · Ctrl + Scroll to zoom · Click any screen to focus",
    },
    fa: {
      title: "گل یا پوچ — نمای تمام‌صفحه فایل فیگما",
      subtitle: "۲۴ اسکرین کامل از فلو ورود، انتخاب حالت بازی، سیستم کارت‌ها، گیم‌پلی آنلاین و صفحات نتیجه.",
      badge: "بازی منتشرنشده · نیازمند تأیید دسترسی",
      gateTitle: "درخواست دسترسی به فایل کامل فیگما",
      gateDesc:
        "این بازی با تصمیم سرمایه‌گذار لانچ نشد. برای مشاهده کامل تمام ۲۴ صفحه و فلوهای بازی در نمای تمام‌صفحه، ایمیل خود را ثبت کنید تا پس از تأیید، لینک اختصاصی مشاهده برایتان ایمیل شود.",
      tabRequest: "درخواست دسترسی",
      tabUnlock: "کد دسترسی دارم",
      nameLabel: "نام و نام خانوادگی",
      namePlaceholder: "مثلاً سارا کریمی",
      emailLabel: "ایمیل شما (برای ارسال لینک دسترسی)",
      emailPlaceholder: "you@company.com",
      noteLabel: "سمت یا توضیح کوتاه (اختیاری)",
      notePlaceholder: "مثلاً مدیر محصول در شرکت ...",
      submitBtn: "ثبت درخواست دسترسی",
      codeLabel: "کد دسترسی",
      codePlaceholder: "کد ارسال‌شده به ایمیل خود را وارد کنید",
      unlockBtn: "باز کردن نمای کامل فیگما",
      backLabel: "بازگشت به صفحه پروژه",
      sentOk: "درخواست شما با موفقیت ثبت شد! پس از تأیید علیرضا، لینک اختصاصی مشاهده تمام‌صفحه به ایمیلتان ارسال می‌شود.",
      sentErr: "ارسال با خطا مواجه شد. لطفاً دوباره تلاش کنید یا به farshchi78@gmail.com ایمیل بزنید.",
      invalidCode: "کد دسترسی معتبر نیست. لطفاً کد ارسال‌شده در ایمیل را بررسی کنید.",
      emptyFields: "لطفاً نام و یک ایمیل معتبر وارد کنید.",
      toolbarHint: "برای جابه‌جایی بکشید · Ctrl + اسکرول برای زوم · روی هر صفحه کلیک کنید",
    },
    sections: [
      {
        id: "sec-core",
        labelEn: "01 · Core & Onboarding (6)",
        labelFa: "۰۱ · ورود، منو و انتخاب حالت (۶)",
        frames: [
          { id: "f01", label: "01 / Main Screen", src: `/assets/figma/gol-ya-pooch/01-main-screen.jpg?v=${ASSET_V}` },
          { id: "f02", label: "02 / Login — Default", src: `/assets/figma/gol-ya-pooch/09-login-default.jpg?v=${ASSET_V}` },
          { id: "f03", label: "03 / Login — Avatar Selected", src: `/assets/figma/gol-ya-pooch/02-login-avatar.jpg?v=${ASSET_V}` },
          { id: "f04", label: "04 / Login — Input Error", src: `/assets/figma/gol-ya-pooch/10-login-error.jpg?v=${ASSET_V}` },
          { id: "f05", label: "05 / Choose Mode (1v1 & 3v3)", src: `/assets/figma/gol-ya-pooch/03-choose-mode.jpg?v=${ASSET_V}` },
          { id: "f06", label: "06 / Matchmaking — Find Competitor", src: `/assets/figma/gol-ya-pooch/04-matchmaking.jpg?v=${ASSET_V}` },
        ],
      },
      {
        id: "sec-cards",
        labelEn: "02 · Card System & Abilities (6)",
        labelFa: "۰۲ · سیستم کارت‌ها و قابلیت‌ها (۶)",
        frames: [
          { id: "f07", label: "07 / Card — Farib (فریب)", src: `/assets/figma/gol-ya-pooch/13-card-farib.jpg?v=${ASSET_V}` },
          { id: "f08", label: "08 / Card — Joft Pooch (جفت پوچ)", src: `/assets/figma/gol-ya-pooch/14-card-joft-pooch.jpg?v=${ASSET_V}` },
          { id: "f09", label: "09 / Card — Khonsa Saz (خنثی‌ساز)", src: `/assets/figma/gol-ya-pooch/15-card-khonsa-saz.jpg?v=${ASSET_V}` },
          { id: "f10", label: "10 / Card — Sargije (سرگیجه)", src: `/assets/figma/gol-ya-pooch/16-card-sargije.jpg?v=${ASSET_V}` },
          { id: "f11", label: "11 / Card — Separ Bala (سپر بالا)", src: `/assets/figma/gol-ya-pooch/17-card-separeh-bala.jpg?v=${ASSET_V}` },
          { id: "f12", label: "12 / Card — Zaman (زمان)", src: `/assets/figma/gol-ya-pooch/18-card-zaman.jpg?v=${ASSET_V}` },
        ],
      },
      {
        id: "sec-gameplay",
        labelEn: "03 · Online Gameplay Flows (7)",
        labelFa: "۰۳ · فلوهای گیم‌پلی آنلاین (۷)",
        frames: [
          { id: "f13", label: "13 / Gameplay — Guesser Online", src: `/assets/figma/gol-ya-pooch/05-gameplay-online.jpg?v=${ASSET_V}` },
          { id: "f14", label: "14 / Gameplay — Select Hand", src: `/assets/figma/gol-ya-pooch/06-select-hand.jpg?v=${ASSET_V}` },
          { id: "f15", label: "15 / Gameplay — 10s Countdown", src: `/assets/figma/gol-ya-pooch/19-gameplay-timer.jpg?v=${ASSET_V}` },
          { id: "f16", label: "16 / Gameplay — No-Pooch Notice", src: `/assets/figma/gol-ya-pooch/20-gameplay-nopooch.jpg?v=${ASSET_V}` },
          { id: "f17", label: "17 / Gameplay — After Separ Bala", src: `/assets/figma/gol-ya-pooch/22-gameplay-separ-bala.jpg?v=${ASSET_V}` },
          { id: "f18", label: "18 / Gameplay — Joft Pooch Active", src: `/assets/figma/gol-ya-pooch/23-gameplay-joft-pooch.jpg?v=${ASSET_V}` },
          { id: "f19", label: "19 / Gameplay — Player Report", src: `/assets/figma/gol-ya-pooch/21-gameplay-report.jpg?v=${ASSET_V}` },
        ],
      },
      {
        id: "sec-results",
        labelEn: "04 · Results, Info & Edge States (5)",
        labelFa: "۰۴ · برد، باخت و حالات خطا (۵)",
        frames: [
          { id: "f20", label: "20 / Match Win Screen", src: `/assets/figma/gol-ya-pooch/07-win-state.jpg?v=${ASSET_V}` },
          { id: "f21", label: "21 / Match Lose Screen", src: `/assets/figma/gol-ya-pooch/08-lose-state.jpg?v=${ASSET_V}` },
          { id: "f22", label: "22 / Opponent Left Match", src: `/assets/figma/gol-ya-pooch/24-opponent-left.jpg?v=${ASSET_V}` },
          { id: "f23", label: "23 / About Us & Credits", src: `/assets/figma/gol-ya-pooch/11-about-us.jpg?v=${ASSET_V}` },
          { id: "f24", label: "24 / Changelogs Modal", src: `/assets/figma/gol-ya-pooch/12-changelogs.jpg?v=${ASSET_V}` },
        ],
      },
    ],
  },
};

async function sha256Hex(str) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str.trim()));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function renderFullBoard(proj, copy, lang) {
  const isFa = lang === "fa";
  const rowsHtml = proj.sections
    .map(
      (sec) => `
      <div class="ff-section-group" data-sec-id="${sec.id}">
        <div class="ff-section-title" dir="${isFa ? "rtl" : "ltr"}">${isFa ? sec.labelFa : sec.labelEn}</div>
        <div class="ff-section-row">
          ${sec.frames
            .map(
              (fr) => `
            <figure class="ff-frame" data-frame-src="${fr.src}" data-frame-label="${fr.label}">
              <figcaption class="ff-frame__cap">
                <span>${fr.label}</span>
                <span>1280 × 720</span>
              </figcaption>
              <img src="${fr.src}" alt="${fr.label}" loading="lazy" decoding="async" draggable="false" />
            </figure>
          `
            )
            .join("")}
        </div>
      </div>
    `
    )
    .join("");

  const sidebarHtml = proj.sections
    .map(
      (sec, i) => `
      <button type="button" class="ff-nav-btn ${i === 0 ? "is-active" : ""}" data-jump-sec="${sec.id}">
        <span>${isFa ? sec.labelFa : sec.labelEn}</span>
      </button>
    `
    )
    .join("");

  return `
    <div class="ff-workspace" id="ff-workspace" dir="ltr">
      <div class="ff-topbar">
        <div class="ff-topbar__left">
          <a class="ff-back-btn" href="/${lang}/work/${proj.slug}/">
            <span aria-hidden="true">${backDirArrow(lang)}</span>
            <span>${copy.backLabel}</span>
          </a>
          <span class="ff-topbar__title">${copy.title}</span>
        </div>
        <div class="ff-topbar__controls">
          <button type="button" class="ff-ctrl-btn" id="ff-zoom-out" aria-label="Zoom out">−</button>
          <span class="ff-zoom-readout" id="ff-zoom-val">42%</span>
          <button type="button" class="ff-ctrl-btn" id="ff-zoom-in" aria-label="Zoom in">+</button>
          <button type="button" class="ff-ctrl-btn ff-ctrl-btn--text" id="ff-zoom-fit">${isFa ? "تنظیم نما" : "Reset View"}</button>
        </div>
      </div>

      <div class="ff-body">
        <aside class="ff-sidebar" dir="${isFa ? "rtl" : "ltr"}">
          <div class="ff-sidebar__head">${isFa ? "بخش‌های فایل (۲۴ صفحه)" : "File Sections (24 Screens)"}</div>
          <div class="ff-sidebar__list">${sidebarHtml}</div>
          <div class="ff-sidebar__hint">${copy.toolbarHint}</div>
        </aside>

        <div class="ff-viewport" id="ff-viewport">
          <div class="ff-canvas" id="ff-canvas">
            ${rowsHtml}
          </div>
        </div>
      </div>

      <div class="ff-lightbox" id="ff-lightbox" hidden>
        <div class="ff-lightbox__backdrop" id="ff-lb-close"></div>
        <div class="ff-lightbox__dialog">
          <div class="ff-lightbox__bar">
            <span id="ff-lb-label"></span>
            <button type="button" class="ff-ctrl-btn" id="ff-lb-x" aria-label="Close">✕</button>
          </div>
          <img id="ff-lb-img" src="" alt="" />
        </div>
      </div>
    </div>
  `;
}

function initFullBoardInteractions() {
  const viewport = document.getElementById("ff-viewport");
  const canvas = document.getElementById("ff-canvas");
  const zoomVal = document.getElementById("ff-zoom-val");
  const zoomIn = document.getElementById("ff-zoom-in");
  const zoomOut = document.getElementById("ff-zoom-out");
  const zoomFit = document.getElementById("ff-zoom-fit");
  if (!viewport || !canvas) return;

  let zoom = 0.42;
  let panX = 36;
  let panY = 28;
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let moved = false;

  const apply = () => {
    canvas.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${zoom})`;
    if (zoomVal) zoomVal.textContent = `${Math.round(zoom * 100)}%`;
  };
  apply();

  const setZoom = (next) => {
    zoom = Math.max(0.2, Math.min(2.2, next));
    apply();
  };

  zoomIn?.addEventListener("click", () => setZoom(zoom + 0.14));
  zoomOut?.addEventListener("click", () => setZoom(zoom - 0.14));
  zoomFit?.addEventListener("click", () => {
    zoom = 0.42;
    panX = 36;
    panY = 28;
    apply();
  });

  viewport.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    dragging = true;
    moved = false;
    startX = e.clientX - panX;
    startY = e.clientY - panY;
    viewport.classList.add("is-dragging");
  });

  window.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const nx = e.clientX - startX;
    const ny = e.clientY - startY;
    if (Math.abs(nx - panX) > 4 || Math.abs(ny - panY) > 4) moved = true;
    panX = nx;
    panY = ny;
    apply();
  });

  window.addEventListener("pointerup", () => {
    dragging = false;
    viewport.classList.remove("is-dragging");
  });

  viewport.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) {
        setZoom(zoom + (e.deltaY < 0 ? 0.1 : -0.1));
      } else {
        panX -= e.deltaX;
        panY -= e.deltaY;
        apply();
      }
    },
    { passive: false }
  );

  // Section jump buttons
  document.querySelectorAll("[data-jump-sec]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-jump-sec");
      const secEl = canvas.querySelector(`[data-sec-id="${id}"]`);
      if (!secEl) return;
      document.querySelectorAll("[data-jump-sec]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      panX = 36;
      panY = -(secEl.offsetTop * zoom) + 28;
      apply();
    });
  });

  // Lightbox on frame click (when not dragging)
  const lb = document.getElementById("ff-lightbox");
  const lbImg = document.getElementById("ff-lb-img");
  const lbLabel = document.getElementById("ff-lb-label");
  const closeLb = () => {
    if (lb) lb.hidden = true;
  };
  document.getElementById("ff-lb-close")?.addEventListener("click", closeLb);
  document.getElementById("ff-lb-x")?.addEventListener("click", closeLb);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLb();
  });

  canvas.querySelectorAll(".ff-frame").forEach((el) => {
    el.addEventListener("click", () => {
      if (moved || !lb || !lbImg || !lbLabel) return;
      lbImg.src = el.getAttribute("data-frame-src") || "";
      lbLabel.textContent = el.getAttribute("data-frame-label") || "";
      lb.hidden = false;
    });
  });
}

export function renderFullFigmaPage(content, slug) {
  const proj = FULL_FIGMA_PROJECTS[slug];
  const lang = content.lang;
  if (!proj) {
    return `
      <section class="section">
        <div class="container container--narrow">
          <h1 class="section-title">${lang === "fa" ? "فایل فیگما پیدا نشد" : "Figma file not found"}</h1>
          <a class="btn btn--secondary" href="/${lang}/work/">${content.overviewPage.backToWork}</a>
        </div>
      </section>
    `;
  }

  const copy = proj[lang];
  return `
    <section id="full-figma-root" class="ff-page">
      <div class="container">
        <div class="gate-card ff-gate-card">
          <a class="back-link" href="/${lang}/work/${proj.slug}/" style="margin-bottom:16px;">
            <span aria-hidden="true">${backDirArrow(lang)}</span>
            <span>${copy.backLabel}</span>
          </a>

          <div class="ff-gate-preview">
            <img src="${proj.cover}" alt="${copy.title}" />
          </div>

          <div class="eyebrow" style="margin-bottom:8px;">${copy.badge}</div>
          <h1 style="font-size:1.55rem;font-weight:700;line-height:1.3;margin-bottom:10px;">${copy.gateTitle}</h1>
          <p style="color:var(--ink-muted);font-size:var(--text-sm);margin-bottom:20px;">${copy.gateDesc}</p>

          <div class="ff-gate-tabs" role="tablist">
            <button type="button" class="ff-gate-tab is-active" data-gate-tab="request">${copy.tabRequest}</button>
            <button type="button" class="ff-gate-tab" data-gate-tab="unlock">${copy.tabUnlock}</button>
          </div>

          <!-- Panel 1: Request Access -->
          <form class="gate-form" id="ff-request-form" data-gate-panel="request" novalidate>
            <div class="ff-field">
              <label for="ff-req-name">${copy.nameLabel}</label>
              <input id="ff-req-name" class="gate-input" type="text" placeholder="${copy.namePlaceholder}" required />
            </div>
            <div class="ff-field">
              <label for="ff-req-email">${copy.emailLabel}</label>
              <input id="ff-req-email" class="gate-input" type="email" dir="ltr" placeholder="${copy.emailPlaceholder}" required />
            </div>
            <div class="ff-field">
              <label for="ff-req-note">${copy.noteLabel}</label>
              <input id="ff-req-note" class="gate-input" type="text" placeholder="${copy.notePlaceholder}" />
            </div>
            <div id="ff-req-status" class="gate-status" role="alert"></div>
            <button type="submit" class="btn btn--primary" id="ff-req-submit">${copy.submitBtn}</button>
          </form>

          <!-- Panel 2: Unlock with Code -->
          <form class="gate-form" id="ff-unlock-form" data-gate-panel="unlock" hidden novalidate>
            <div class="ff-field">
              <label for="ff-code-input">${copy.codeLabel}</label>
              <input id="ff-code-input" class="gate-input" type="password" dir="ltr" autocomplete="off" placeholder="${copy.codePlaceholder}" required />
            </div>
            <div id="ff-unlock-status" class="gate-status" role="alert"></div>
            <button type="submit" class="btn btn--primary">${copy.unlockBtn}</button>
          </form>
        </div>
      </div>
    </section>
  `;
}

export async function initFullFigmaPage(content, slug) {
  const proj = FULL_FIGMA_PROJECTS[slug];
  const root = document.getElementById("full-figma-root");
  if (!proj || !root) return;

  const lang = content.lang;
  const copy = proj[lang];
  const expectedHash = ACCESS_HASH_MAP[slug];
  const storageKey = `ff_unlocked_${slug}`;

  const openUnlocked = () => {
    root.innerHTML = renderFullBoard(proj, copy, lang);
    initFullBoardInteractions();
    trackEvent("figma_full_view_unlocked", { slug });
  };

  // Auto-unlock from URL ?key=... (clicked from approval email!) or active session
  const urlKey = new URLSearchParams(window.location.search).get("key");
  if (urlKey) {
    const h = await sha256Hex(urlKey);
    if (h === expectedHash) {
      sessionStorage.setItem(storageKey, "1");
      openUnlocked();
      return;
    }
  }
  if (sessionStorage.getItem(storageKey) === "1") {
    openUnlocked();
    return;
  }

  // Gate tab switching
  root.querySelectorAll("[data-gate-tab]").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      const target = tabBtn.getAttribute("data-gate-tab");
      root.querySelectorAll("[data-gate-tab]").forEach((b) => b.classList.toggle("is-active", b === tabBtn));
      root.querySelectorAll("[data-gate-panel]").forEach((p) => {
        p.hidden = p.getAttribute("data-gate-panel") !== target;
      });
    });
  });

  // Request Access submission -> Cloudflare Worker (notifies Alireza on Telegram for approval & email)
  const reqForm = document.getElementById("ff-request-form");
  const reqStatus = document.getElementById("ff-req-status");
  const reqBtn = document.getElementById("ff-req-submit");

  reqForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("ff-req-name")?.value.trim() || "";
    const email = document.getElementById("ff-req-email")?.value.trim() || "";
    const note = document.getElementById("ff-req-note")?.value.trim() || "";

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (reqStatus) {
        reqStatus.className = "gate-status is-error";
        reqStatus.textContent = copy.emptyFields;
      }
      return;
    }

    if (reqBtn) reqBtn.disabled = true;
    try {
      // Try dedicated approval endpoint first; fall back to live /api/send if Worker not redeployed yet
      let ok = false;
      try {
        const res = await fetch(`${SITE_CONFIG.WORKER_URL}/api/figma-access-request`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ slug, projectTitle: proj.en.title, name, email, note, lang }),
        });
        if (res.ok) ok = true;
      } catch (_) {}

      if (!ok) {
        const fallbackRes = await fetch(`${SITE_CONFIG.WORKER_URL}/api/send`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sessionId: `af_figma_${Date.now().toString(36)}`,
            sender: `${name} (${email})`,
            page: window.location.pathname,
            text:
              `🔐 درخواست مشاهده کامل فایل فیگما: ${proj.en.title}\n` +
              `نام: ${name}\n` +
              `ایمیل: ${email}\n` +
              (note ? `توضیح: ${note}\n` : "") +
              `زبان: ${lang.toUpperCase()}\n\n` +
              `برای تأیید، لینک اختصاصی زیر را به ایمیل ${email} بفرستید:\n` +
              `https://alirezafarshchi.ir/${lang}/figma/${slug}/?key=YOUR_ACCESS_CODE`,
          }),
        });
        ok = fallbackRes.ok;
      }

      if (ok) {
        if (reqStatus) {
          reqStatus.className = "gate-status is-success";
          reqStatus.textContent = copy.sentOk;
        }
        reqForm.reset();
        trackEvent("figma_access_requested", { slug, lang });
      } else {
        throw new Error("REQUEST_FAILED");
      }
    } catch (_) {
      if (reqStatus) {
        reqStatus.className = "gate-status is-error";
        reqStatus.textContent = copy.sentErr;
      }
    } finally {
      if (reqBtn) reqBtn.disabled = false;
    }
  });

  // Unlock with code form
  const unlockForm = document.getElementById("ff-unlock-form");
  const unlockStatus = document.getElementById("ff-unlock-status");
  unlockForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const code = document.getElementById("ff-code-input")?.value.trim() || "";
    const h = await sha256Hex(code);
    if (h === expectedHash) {
      sessionStorage.setItem(storageKey, "1");
      openUnlocked();
    } else if (unlockStatus) {
      unlockStatus.className = "gate-status is-error";
      unlockStatus.textContent = copy.invalidCode;
    }
  });
}
