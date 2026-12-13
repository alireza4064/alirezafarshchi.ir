/* ==========================================================================
   Reusable Compact Auto-Rotating Case Studies Promo Banner
   Used on:
   - Homepage (right after #selected-work)
   - Work Archive Page (/fa/work/ and /en/work/)
   Features silky crossfade/slide transitions, brand-tinted ambient glow,
   animated progress bar, individual links for all 4 IranServer reports +
   all flagship case studies, pause-on-hover, click dots, arrows & swipe.
   ========================================================================== */

import { dirArrow } from "./icons.js?v=20261213-1655";

const ASSET_V = "20261213-1655";

export const CASE_STUDY_SLIDES = [
  {
    slug: "signal",
    accent: "teal",
    cover: `/assets/project-signal.svg?v=${ASSET_V}`,
    protected: true,
    en: {
      tag: "CASE STUDY · FINTECH",
      title: "Signal — Usability, UX Writing & WCAG AAA",
      desc: "Homepage redesign, content testing & contrast overhaul for 5M+ users.",
      metric: "2m 08s → 18m 07s · 7.94 WCAG",
      cta: "Read Case Study",
      href: "/en/case-study/signal/",
    },
    fa: {
      tag: "کیس‌استادی · فینتک",
      title: "Signal — بازطراحی، UX Writing و دسترس‌پذیری",
      desc: "بازطراحی صفحه اصلی، تست میکروکپی و اصلاح کنتراست در اپلیکیشن +۵ میلیون کاربر.",
      metric: "تعامل ۲:۰۸ ← ۱۸:۰۷ · کنتراست 7.94",
      cta: "مشاهده کیس‌استادی",
      href: "/fa/case-study/signal/",
    },
  },
  {
    slug: "iranserver-homepage",
    accent: "blue",
    cover: `/assets/cs-iranserver-homepage.svg?v=${ASSET_V}`,
    protected: false,
    en: {
      tag: "IRANSERVER REPORT 1/4 · ANALYTICS",
      title: "Homepage Quarterly UX Performance Review",
      desc: "Quantitative GA4, Microsoft Clarity & heatmap audit of the redesigned homepage.",
      metric: "+22% Users · -18.5pt Bounce",
      cta: "Open Report",
      href: "/en/work/iranserver/research/homepage-quarterly/",
    },
    fa: {
      tag: "گزارش ایران‌سرور ۱ از ۴ · تحلیل فصلی",
      title: "تحلیل فصلی UX صفحه اصلی IranServer",
      desc: "بررسی کمی GA4، Clarity و هیت‌مپ پس از بازطراحی صفحه اصلی.",
      metric: "۲۲٪+ کاربر · ۱۸.۵٪- نرخ پرش",
      cta: "مشاهده گزارش",
      href: "/fa/work/iranserver/research/homepage-quarterly/",
    },
  },
  {
    slug: "part-crm-hr",
    accent: "indigo",
    cover: `/assets/project-part-crm.svg?v=${ASSET_V}`,
    protected: true,
    en: {
      tag: "CASE STUDY · UX RESEARCH",
      title: "Part Employee Administration System",
      desc: "4-week research with 12 members: 15 interviews, personas, card sorting & desktop UI redesign.",
      metric: "15 Interviews · Card Sorting · 4 Weeks",
      cta: "Read Case Study",
      href: "/en/case-study/part-crm-hr/",
    },
    fa: {
      tag: "کیس‌استادی · پژوهش UX سازمانی",
      title: "اتوماسیون اداری و منابع انسانی پارت",
      desc: "پژوهش ۴ هفته‌ای در تیم ۱۲ نفره: ۱۵ مصاحبه، پرسونا، Card Sorting و بازطراحی داشبورد و غذا/مرخصی.",
      metric: "۱۵ مصاحبه · Card Sorting · ۴ هفته",
      cta: "مشاهده کیس‌استادی",
      href: "/fa/case-study/part-crm-hr/",
    },
  },
  {
    slug: "iranserver-cart",
    accent: "indigo",
    cover: `/assets/cs-iranserver-cart.svg?v=${ASSET_V}`,
    protected: false,
    en: {
      tag: "IRANSERVER REPORT 2/4 · CHECKOUT",
      title: "Cart & Checkout Funnel UX Evaluation",
      desc: "Nielsen 10-heuristic evaluation & GA4 funnel drop-off analysis on purchase flows.",
      metric: "Nielsen Audit · Funnel Optimization",
      cta: "Open Report",
      href: "/en/work/iranserver/research/cart-checkout/",
    },
    fa: {
      tag: "گزارش ایران‌سرور ۲ از ۴ · سبد خرید",
      title: "ارزیابی قیف خرید و سبد خرید IranServer",
      desc: "ممیزی ۱۰ اصل نیلسن و تحلیل ریزش کاربران در فلوهای خرید و تسویه.",
      metric: "ارزیابی نیلسن · تحلیل قیف GA4",
      cta: "مشاهده گزارش",
      href: "/fa/work/iranserver/research/cart-checkout/",
    },
  },
  {
    slug: "merat-ara",
    accent: "cyan",
    cover: `/assets/project-merat-ara.svg?v=${ASSET_V}`,
    protected: true,
    en: {
      tag: "CASE STUDY · BANKING",
      title: "Merat (Ara) — Nielsen 10-Heuristic Audit",
      desc: "Full severity-ranked usability audit of the Resalat Bank credit assessment portal.",
      metric: "10 Nielsen Principles · Actionable Fixes",
      cta: "Read Case Study",
      href: "/en/case-study/merat-ara/",
    },
    fa: {
      tag: "کیس‌استادی · بانکداری",
      title: "Merat (Ara) — ارزیابی هیوریستیک ۱۰ اصل نیلسن",
      desc: "ممیزی کاربردپذیری سامانه کارشناسان مرآت (بانک رسالت) با درجه‌بندی شدت خطاها.",
      metric: "۱۰ اصل نیلسن · راهکارهای اجرایی",
      cta: "مشاهده کیس‌استادی",
      href: "/fa/case-study/merat-ara/",
    },
  },
  {
    slug: "iranserver-domain",
    accent: "teal",
    cover: `/assets/cs-iranserver-domain.svg?v=${ASSET_V}`,
    protected: false,
    en: {
      tag: "IRANSERVER REPORT 3/4 · BENCHMARK",
      title: "Domain Registration & Search Benchmark",
      desc: "Competitive UX benchmark across 16 global & local brands (GoDaddy, Hostinger, ParsPack).",
      metric: "16 Brands Benchmarked",
      cta: "Open Report",
      href: "/en/work/iranserver/research/domain-benchmark/",
    },
    fa: {
      tag: "گزارش ایران‌سرور ۳ از ۴ · بنچمارک دامنه",
      title: "بنچمارک جست‌وجو و ثبت دامنه IranServer",
      desc: "مقایسه تجربه کاربری ۱۶ برند جهانی و داخلی در فلو جست‌وجو و خرید دامنه.",
      metric: "بنچمارک ۱۶ برند جهانی و داخلی",
      cta: "مشاهده گزارش",
      href: "/fa/work/iranserver/research/domain-benchmark/",
    },
  },
  {
    slug: "gol-ya-pooch",
    accent: "warm",
    cover: `/assets/project-gol-ya-pooch.svg?v=${ASSET_V}`,
    protected: true,
    en: {
      tag: "CASE STUDY · MOBILE GAME",
      title: "Gol ya Pooch — Game UX Flows & 24-Screen Figma",
      desc: "Multiplayer flows, 6-card ability system & gated full-view interactive Figma board.",
      metric: "24 Game Screens · Full Figma View",
      cta: "Read Case Study",
      href: "/en/case-study/gol-ya-pooch/",
    },
    fa: {
      tag: "کیس‌استادی · بازی موبایل",
      title: "گل یا پوچ — دیزاین فلو بازی و فایل کامل فیگما",
      desc: "فلوهای آنلاین، سیستم ۶ کارت قابلیت و بوم تمام‌صفحه ۲۴ اسکرین (لانچ‌نشده).",
      metric: "۲۴ اسکرین کامل · نمای تمام‌صفحه فیگما",
      cta: "مشاهده کیس‌استادی",
      href: "/fa/case-study/gol-ya-pooch/",
    },
  },
  {
    slug: "iranserver-cloud",
    accent: "blue",
    cover: `/assets/cs-iranserver-cloud.svg?v=${ASSET_V}`,
    protected: false,
    en: {
      tag: "IRANSERVER REPORT 4/4 · CLOUD IA",
      title: "Cloud Services UX Discovery & IA Study",
      desc: "Information architecture and configuration-flow study for cloud server customers.",
      metric: "Cloud IA · Purchase Flow",
      cta: "Open Report",
      href: "/en/work/iranserver/research/cloud-services/",
    },
    fa: {
      tag: "گزارش ایران‌سرور ۴ از ۴ · سرویس ابری",
      title: "پژوهش تجربه کاربری سرویس‌های ابری IranServer",
      desc: "تحلیل معماری اطلاعات و فلو پیکربندی و خرید سرورهای ابری.",
      metric: "دیسکاوری فلو ابری · معماری اطلاعات",
      cta: "مشاهده گزارش",
      href: "/fa/work/iranserver/research/cloud-services/",
    },
  },
];

export function renderCaseStudiesPromoBanner(content, idPrefix = "cs-promo") {
  const isFa = content.lang === "fa";
  const total = CASE_STUDY_SLIDES.length;

  const slidesHtml = CASE_STUDY_SLIDES.map((item, idx) => {
    const d = item[content.lang];
    return `
      <div
        class="work-promo-slide work-promo-slide--${item.accent} ${idx === 0 ? "is-active" : ""}"
        data-promo-slide="${idx}"
        aria-hidden="${idx === 0 ? "false" : "true"}"
      >
        <a class="work-promo-card" href="${d.href}" tabindex="${idx === 0 ? "0" : "-1"}">
          <div class="work-promo-card__media">
            <img src="${item.cover}" alt="${d.title}" loading="${idx < 2 ? "eager" : "lazy"}" decoding="async" />
          </div>
          <div class="work-promo-card__body">
            <div class="work-promo-card__meta">
              <span class="work-promo-card__badge">${d.tag}</span>
              <span class="work-promo-card__lock ${item.protected ? "is-locked" : "is-open"}">
                ${item.protected ? (isFa ? "🔒 تأیید دسترسی" : "🔒 Protected") : (isFa ? "✦ دسترسی آزاد" : "✦ Open")}
              </span>
              <span class="work-promo-card__metric">${d.metric}</span>
            </div>
            <h3 class="work-promo-card__title">${d.title}</h3>
            <p class="work-promo-card__desc">${d.desc}</p>
          </div>
          <div class="work-promo-card__action">
            <span class="work-promo-cta-pill">
              <span>${d.cta}</span>
              <span aria-hidden="true">${dirArrow(content.lang)}</span>
            </span>
          </div>
        </a>
      </div>
    `;
  }).join("");

  const dotsHtml = CASE_STUDY_SLIDES.map(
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
    <div class="work-promo" id="${idPrefix}" data-promo-root aria-label="${isFa ? "کیس‌استادی‌ها و گزارش‌های UX" : "Featured Case Studies & UX Reports"}">
      <div class="work-promo__progress"><span class="work-promo__progress-fill" data-promo-progress></span></div>
      <div class="work-promo__stage">
        ${slidesHtml}
      </div>
      <div class="work-promo__bar">
        <div class="work-promo__bar-left">
          <span class="work-promo__counter" data-promo-counter>01 / 0${total}</span>
          <div class="work-promo__dots" role="tablist">${dotsHtml}</div>
        </div>
        <div class="work-promo__nav" dir="ltr">
          <button type="button" class="work-promo__btn" data-promo-prev aria-label="Previous">‹</button>
          <button type="button" class="work-promo__btn" data-promo-next aria-label="Next">›</button>
        </div>
      </div>
    </div>
  `;
}

export function initCaseStudiesPromoBanners() {
  document.querySelectorAll("[data-promo-root]").forEach((promo) => {
    if (promo.dataset.promoInit === "1") return;
    promo.dataset.promoInit = "1";

    const slides = Array.from(promo.querySelectorAll("[data-promo-slide]"));
    const dots = Array.from(promo.querySelectorAll("[data-promo-dot]"));
    const counter = promo.querySelector("[data-promo-counter]");
    const progress = promo.querySelector("[data-promo-progress]");
    const prevBtn = promo.querySelector("[data-promo-prev]");
    const nextBtn = promo.querySelector("[data-promo-next]");
    if (!slides.length) return;

    const DURATION = 6800;
    const LEAVE_MS = 620;
    let active = 0;
    let remaining = DURATION;
    let startedAt = 0;
    let timer = null;
    let paused = false;

    const restartProgress = (ms = DURATION) => {
      if (!progress) return;
      progress.style.animation = "none";
      void progress.offsetWidth;
      progress.style.animation = `workPromoProgress ${ms}ms linear forwards`;
      progress.style.animationPlayState = paused ? "paused" : "running";
    };

    const setProgressPaused = (isPaused) => {
      if (!progress) return;
      progress.style.animationPlayState = isPaused ? "paused" : "running";
    };

    const show = (nextIdx, explicitDir = null) => {
      const prev = active;
      const target = (nextIdx + slides.length) % slides.length;
      if (prev === target) return;

      const dir =
        explicitDir ||
        ((target > prev && !(prev === 0 && target === slides.length - 1)) ||
        (prev === slides.length - 1 && target === 0)
          ? "next"
          : "prev");

      const prevSlide = slides[prev];
      const nextSlide = slides[target];
      active = target;

      // Reset any stale transition classes
      slides.forEach((s) => {
        if (s !== prevSlide && s !== nextSlide) {
          s.classList.remove("is-active", "is-leaving-next", "is-leaving-prev", "is-prep-next", "is-prep-prev");
          s.setAttribute("aria-hidden", "true");
          const link = s.querySelector("a");
          if (link) link.tabIndex = -1;
        }
      });

      // Stage incoming slide at its directional start offset (without transition)
      nextSlide.classList.remove("is-active", "is-leaving-next", "is-leaving-prev", "is-prep-next", "is-prep-prev");
      nextSlide.classList.add(dir === "next" ? "is-prep-next" : "is-prep-prev");
      void nextSlide.offsetWidth;

      // Animate outgoing slide away & incoming slide in on the next frame
      requestAnimationFrame(() => {
        prevSlide.classList.remove("is-active", "is-prep-next", "is-prep-prev");
        prevSlide.classList.add(dir === "next" ? "is-leaving-next" : "is-leaving-prev");
        prevSlide.setAttribute("aria-hidden", "true");
        const prevLink = prevSlide.querySelector("a");
        if (prevLink) prevLink.tabIndex = -1;

        nextSlide.classList.remove("is-prep-next", "is-prep-prev");
        nextSlide.classList.add("is-active");
        nextSlide.setAttribute("aria-hidden", "false");
        const nextLink = nextSlide.querySelector("a");
        if (nextLink) nextLink.tabIndex = 0;

        setTimeout(() => {
          prevSlide.classList.remove("is-leaving-next", "is-leaving-prev");
        }, LEAVE_MS);
      });

      dots.forEach((d, i) => d.classList.toggle("is-active", i === active));
      if (counter) {
        counter.textContent = `${String(active + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
      }
    };

    const scheduleNext = (delay) => {
      if (timer) clearTimeout(timer);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      startedAt = Date.now();
      remaining = delay;
      timer = setTimeout(() => {
        show(active + 1, "next");
        restartProgress(DURATION);
        scheduleNext(DURATION);
      }, delay);
    };

    const pause = () => {
      if (paused) return;
      paused = true;
      if (timer) {
        clearTimeout(timer);
        timer = null;
        remaining = Math.max(400, remaining - (Date.now() - startedAt));
      }
      setProgressPaused(true);
    };

    const resume = () => {
      if (!paused) return;
      paused = false;
      setProgressPaused(false);
      scheduleNext(remaining);
    };

    const resetAndPlay = () => {
      paused = false;
      remaining = DURATION;
      restartProgress(DURATION);
      scheduleNext(DURATION);
    };

    prevBtn?.addEventListener("click", () => {
      show(active - 1, "prev");
      resetAndPlay();
    });
    nextBtn?.addEventListener("click", () => {
      show(active + 1, "next");
      resetAndPlay();
    });
    dots.forEach((d, i) =>
      d.addEventListener("click", () => {
        show(i, i > active ? "next" : "prev");
        resetAndPlay();
      })
    );

    promo.addEventListener("mouseenter", pause);
    promo.addEventListener("mouseleave", resume);
    promo.addEventListener("focusin", pause);
    promo.addEventListener("focusout", resume);

    let touchX = 0;
    promo.addEventListener(
      "touchstart",
      (e) => {
        touchX = e.touches[0]?.clientX || 0;
        pause();
      },
      { passive: true }
    );
    promo.addEventListener(
      "touchend",
      (e) => {
        const dx = (e.changedTouches[0]?.clientX || 0) - touchX;
        if (Math.abs(dx) > 40) {
          show(active + (dx < 0 ? 1 : -1), dx < 0 ? "next" : "prev");
          resetAndPlay();
        } else {
          resume();
        }
      },
      { passive: true }
    );

    resetAndPlay();
  });
}
