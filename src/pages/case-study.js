/* ==========================================================================
   Protected Case Study Page (/en/case-study/<slug> and /fa/case-study/<slug>)
   - Dual Access Gate:
     1) Unlock with Password / Access Code (supports both AES-256 encrypted JSON
        bundles AND SHA-256 verified rich case-study unlocks + ?key=... email links)
     2) Request Access by Email (Name + Email -> instant Telegram notification +
        one-reply approval email via Cloudflare Worker)
   - Website-Styled Editorial Case Study Presentation:
     Metrics, structured sections, Nielsen Heuristic tables, interactive visual
     galleries with lightbox, and Full-View Figma launcher for Gol ya Pooch.
   ========================================================================== */

import { getProjectBySlug } from "../data/projects.js?v=20261213-1655";
import { SITE_CONFIG } from "../config.js?v=20261213-1655";
import { decryptCaseStudyPayload } from "../lib/crypto-gate.js?v=20261213-1655";
import { ICON_UNLOCK, backDirArrow } from "../components/icons.js?v=20261213-1655";
import { trackEvent } from "../lib/analytics.js?v=20261213-1655";

const ASSET_V = "20261213-1655";

// SHA-256 hash of the portfolio case-study access code (no plaintext secret in JS)
const PORTAL_ACCESS_HASH = "76a5283433fad9cdbd74ca5d21302dab8916bf7f441bbaa4ca46ac17db5edf56";

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function sha256Hex(str) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str.trim()));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/* Rich website-styled case study datasets grounded in user's real case study files */
function getRichCaseStudyData(slug, lang) {
  const isFa = lang === "fa";

  if (slug === "gol-ya-pooch") {
    return {
      title: isFa ? "کیس‌استادی بازی گل یا پوچ (Gol ya Pooch)" : "Gol ya Pooch — Game UX & Flow Case Study",
      subtitle: isFa
        ? "طراحی فلوهای سرتاسری، سیستم بازی و همکاری نزدیک با تیم گرافیک و گیم‌دیزاینر برای تبدیل یک بازی سنتی ایرانی به تجربه آنلاین موبایل."
        : "End-to-end game UX flows, core mechanics collaboration, and illustrated UI direction for an unreleased social mobile game.",
      meta: isFa
        ? [
            { label: "نقش", value: "طراح محصول و فلو بازی" },
            { label: "همکاری", value: "گرافیک دیزاین · تیم محصول · گیم‌دیزاینر" },
            { label: "پوشش طراحی", value: "۲۴ اسکرین و فلو کامل" },
            { label: "وضعیت", value: "لانچ‌نشده (تصمیم سرمایه‌گذار)" },
          ]
        : [
            { label: "Role", value: "Product & Game UX Designer" },
            { label: "Collaboration", value: "Graphic Design · Product · Game Designer" },
            { label: "Scope", value: "24 Screens & End-to-End Flows" },
            { label: "Status", value: "Unreleased (Investor Decision)" },
          ],
      fullFigmaUrl: `/${lang}/figma/gol-ya-pooch/`,
      sections: isFa
        ? [
            {
              heading: "۱. مسئله و هدف طراحی",
              paragraphs: [
                "بازی سنتی «گل یا پوچ» در فضای واقعی بر پایه ریتم سریع، خواندن زبان بدن و تعامل لحظه‌ای شکل می‌گیرد. چالش اصلی، انتقال این هیجان به یک بازی آنلاین موبایل بود به‌طوری‌که بازیکن در چند ثانیه اول متوجه نقش خود (حدس‌زننده یا نگه‌دارنده)، تایمر راند و قابلیت کارت‌ها شود.",
              ],
            },
            {
              heading: "۲. دیزاین فلو و سیستم بازی",
              bullets: [
                "طراحی کامل فلوهای ورود و انتخاب آواتار، انتخاب حالت بازی (یک‌به‌یک و سه‌به‌سه)، یافتن حریف و حالات خطا یا خروج ناگهانی حریف.",
                "همکاری مستقیم با تیم محصول و گیم‌دیزاینر روی قوانین راندها، سیستم ۶ کارت قابلیت (فریب، جفت پوچ، خنثی‌ساز، سرگیجه، سپر بالا، زمان) و بازخورد هر اکشن در لحظه.",
                "همکاری نزدیک با تیم گرافیک دیزاین در مراحل بصری تا تصویرسازی دست‌ساز بازی با خوانایی بالا و سرعت تصمیم‌گیری زیر فشار تایمر ۱۰ ثانیه‌ای هماهنگ باشد.",
              ],
            },
            {
              heading: "۳. وضعیت نهایی پروژه",
              paragraphs: [
                "تمام فلوها، حالات لبه (Edge Cases) و ۲۴ صفحه کلیدی بازی به‌صورت کامل طراحی و مستندسازی شد، اما متأسفانه با تصمیم سرمایه‌گذار، پروژه وارد مرحله لانچ عمومی نشد.",
              ],
            },
          ]
        : [
            {
              heading: "1. Problem & Design Challenge",
              paragraphs: [
                "Translating the fast-paced traditional Persian game of Gol ya Pooch into a real-time multiplayer mobile experience required making turn roles (Guesser vs. Holder), countdown pressure, and special card abilities effortless to read at a glance.",
              ],
            },
            {
              heading: "2. Game Flows & Cross-Functional System Design",
              bullets: [
                "Architected end-to-end player flows across login, avatar selection, 1v1 / 3v3 mode selection, matchmaking, live rounds, and edge cases like opponent disconnects.",
                "Collaborated directly with the product team and game designer to shape core mechanics, round progression, and the 6-card ability system (Farib, Joft Pooch, Khonsa Saz, Sargije, Separ Bala, Zaman).",
                "Partnered closely with the graphic design team across visual stages to preserve hand-drawn character charm without sacrificing clarity under 10-second turn timers.",
              ],
            },
            {
              heading: "3. Project Outcome",
              paragraphs: [
                "Full playable flow specifications and 24 UI screens were completed; due to an investor decision, the game was not launched publicly.",
              ],
            },
          ],
      galleryTitle: isFa ? "گزیده اسکرین‌های طراحی‌شده (برای بزرگ‌نمایی کلیک کنید)" : "Selected Game UI & Flow Screens (Click to Zoom)",
      gallery: [
        { label: "01 / Main Screen", src: `/assets/figma/gol-ya-pooch/01-main-screen.jpg?v=${ASSET_V}` },
        { label: "02 / Login & Avatar", src: `/assets/figma/gol-ya-pooch/02-login-avatar.jpg?v=${ASSET_V}` },
        { label: "03 / Choose Mode (1v1 / 3v3)", src: `/assets/figma/gol-ya-pooch/03-choose-mode.jpg?v=${ASSET_V}` },
        { label: "04 / Gameplay — Guesser Online", src: `/assets/figma/gol-ya-pooch/05-gameplay-online.jpg?v=${ASSET_V}` },
        { label: "05 / Card Ability — Separ Bala", src: `/assets/figma/gol-ya-pooch/17-card-separeh-bala.jpg?v=${ASSET_V}` },
        { label: "06 / Gameplay — 10s Countdown", src: `/assets/figma/gol-ya-pooch/19-gameplay-timer.jpg?v=${ASSET_V}` },
        { label: "07 / Match Win State", src: `/assets/figma/gol-ya-pooch/07-win-state.jpg?v=${ASSET_V}` },
        { label: "08 / Match Lose State", src: `/assets/figma/gol-ya-pooch/08-lose-state.jpg?v=${ASSET_V}` },
      ],
    };
  }

  if (slug === "signal") {
    return {
      title: isFa ? "کیس‌استادی اپلیکیشن Signal" : "Signal Application — Product Design Case Study",
      subtitle: isFa
        ? "مروری ساختارمند بر یک سال بهبود دیزاین سیستم، کاربردپذیری، UX Writing، دسترس‌پذیری و تصمیم‌گیری داده‌محور در اپلیکیشن Signal."
        : "A structured breakdown of one year of product design improvements on Signal (5M+ users): Design System, Usability, UX Writing, Accessibility, and Analytics.",
      meta: isFa
        ? [
            { label: "محصول", value: "Signal (دستیار بورس و رمزارز)" },
            { label: "بازه بررسی", value: "فروردین ۱۴۰۱ — فروردین ۱۴۰۲" },
            { label: "مقیاس", value: "+۵ میلیون کاربر" },
            { label: "ابزارهای دیتا", value: "Clarity · Firebase · Analytics" },
          ]
        : [
            { label: "Product", value: "Signal Financial Assistant" },
            { label: "Period", value: "Farvardin 1401 — Farvardin 1402" },
            { label: "Scale", value: "5M+ Users" },
            { label: "Analytics Stack", value: "Clarity · Firebase · Analytics" },
          ],
      signalVisualBlocks: true,
      sections: isFa
        ? [
            {
              heading: "جمع‌بندی و نقش تیم محصول",
              bullets: [
                "بخش عمده این بهبودها به پیشنهاد مستقیم تیم محصول و بر پایه تحلیل رفتار واقعی کاربران در Clarity، Firebase و Google Analytics تعریف و اجرا شد.",
                "موارد ارائه‌شده در این کیس‌استادی تنها بخش کوچکی از اقدامات یک‌ساله تیم طراحی و محصول Signal است.",
              ],
            },
          ]
        : [
            {
              heading: "Team Impact & Context",
              bullets: [
                "Most of these improvements were initiated and recommended directly by the product team, backed by behavioral analysis in Microsoft Clarity, Firebase, and Analytics.",
                "These highlights represent a focused selection from a full year of continuous iteration across Signal.",
              ],
            },
          ],
    };
  }

  if (slug === "merat-ara") {
    return {
      title: isFa ? "ارزیابی هیوریستیک سامانه کارشناسان مرآت (Merat / Ara)" : "Merat (Ara) — Nielsen 10-Heuristic UX Audit",
      subtitle: isFa
        ? "ممیزی تخصصی کاربردپذیری بر اساس ۱۰ اصل نیلسن روی سامانه اعتبارسنجی مرآت به همراه اولویت‌بندی شدت خطاها و راهکارهای اجرایی."
        : "Structured Nielsen 10-Heuristic usability evaluation on the Merat Specialists Credit Assessment Portal, with severity scoring and actionable fixes.",
      meta: isFa
        ? [
            { label: "ارزیابان", value: "علیرضا محمدزاده، هیلا معماریان" },
            { label: "تاریخ", value: "اردیبهشت ۱۴۰۱" },
            { label: "محصول", value: "سامانه کارشناسان مرآت" },
            { label: "روش", value: "ارزیابی ۱۰ اصل نیلسن" },
          ]
        : [
            { label: "Evaluators", value: "Alireza Mohammadzade, Hila Memarbashi" },
            { label: "Date", value: "May 2022 (Ordibehesht 1401)" },
            { label: "Product", value: "Merat Specialists Portal" },
            { label: "Method", value: "Nielsen 10-Heuristic Audit" },
          ],
      heuristicTable: isFa
        ? [
            {
              principle: "۱. شفافیت در وضعیت سیستم",
              severity: "۳ (عمده)",
              issues: "ناهماهنگی میکروکپی دکمه اصلی در صفحات مشابه؛ نبود حالت Empty State در جداول؛ نبود حالت Disable برای اینپوت‌های غیرفعال.",
              solutions: "یکسان‌سازی میکروکپی (ثبت اطلاعات به‌جای ویرایش اطلاعات)، اضافه کردن Empty State به جداول، و طراحی حالت Disable شفاف.",
            },
            {
              principle: "۳. کنترل و آزادی کاربر",
              severity: "۲ (جزئی)",
              issues: "آیکون نمایش کلمه عبور قبل از شروع تایپ عملکردی ندارد و بازخورد روشنی نمی‌دهد.",
              solutions: "فعال‌سازی قابلیت تغییر وضعیت نمایش رمز عبور پیش از وارد کردن یا مدیریت صحیح وضعیت آیکون.",
            },
            {
              principle: "۴. انسجام و یکپارچگی در استانداردها",
              severity: "۳ (عمده)",
              issues: "عدم تطابق محل راهنماها با مدل ذهنی کاربر؛ استفاده از Snackbar قرمز با خوانایی پایین؛ نامناسب بودن Touch Point کارت‌های سوالات متداول؛ استفاده از چک‌باکس به‌جای رادیوباتن در انتخاب تک‌گزینه‌ای.",
              solutions: "اصلاح جایگاه و کنتراست راهنماها، قابل کلیک کردن کل کارت سوالات متداول، تبدیل چک‌باکس به رادیوباتن و تراز راست‌چین استاندارد.",
            },
            {
              principle: "۵. پیشگیری از خطا",
              severity: "۳ (عمده)",
              issues: "فعال ماندن فیلد دانشگاه برای مقطع دیپلم و پایین‌تر؛ نبود راهنما در فیلد شناسه کانون؛ نبود حالت Disable وابسته به انتخاب‌های قبلی.",
              solutions: "غیرفعال یا حذف کردن فیلدهای غیرمرتبط به‌صورت شرطی و افزودن راهنمای دقیق برای شناسه کانون.",
            },
            {
              principle: "۶. شناخت به‌جای یادآوری",
              severity: "۲ (جزئی)",
              issues: "الگوی حرکت چشم در فرم ثبت نظرات با استانداردهای فرم‌خوانی منطبق نیست و باعث خستگی کاربر می‌شود.",
              solutions: "قرار دادن لیبل بالای هر اینپوت و تبدیل چیدمان فرم به الگوی خطی و اسکن‌پذیر.",
            },
            {
              principle: "۷. انعطاف‌پذیری و کارایی",
              severity: "۲ (جزئی)",
              issues: "نبود فیلتر شهر در صفحه آدرس رهیاران اجتماعی؛ نبود گزینه زیر یک سال در سابقه خدمت؛ جایگاه نامناسب آیکون توضیحات پرونده.",
              solutions: "افزودن فیلتر انتخاب شهر، افزودن بازه زیر یک سال سابقه و انتقال آیکون توضیحات به ستون عملیات با عنوان شفاف.",
            },
            {
              principle: "۸. طراحی مینیمال و زیبا",
              severity: "۲ (جزئی)",
              issues: "نمایش پیغام تکراری در ورود به تب اطلاعات پرونده؛ رعایت نشدن گریدبندی استاندارد؛ Fixed بودن بی‌دلیل بخش تأیید و صفحه‌بندی شلوغ.",
              solutions: "حذف پیغام تکراری بعد از یک‌بار نمایش، اصلاح گریدبندی، انتقال دکمه تأیید به انتهای فرم و ساده‌سازی Pagination.",
            },
          ]
        : [
            {
              principle: "1. Visibility of System Status",
              severity: "3 (Major)",
              issues: "Inconsistent primary CTA microcopy across identical actions; missing table empty states; no disabled visual state on inactive inputs.",
              solutions: "Standardize CTA microcopy ('Submit Info'), add explicit table empty states, and introduce clear disabled input states.",
            },
            {
              principle: "3. User Control & Freedom",
              severity: "2 (Minor)",
              issues: "Password visibility toggle icon is unresponsive prior to typing.",
              solutions: "Enable toggle state cleanly before typing or surface the control contextually.",
            },
            {
              principle: "4. Consistency & Standards",
              severity: "3 (Major)",
              issues: "Help copy placement breaks mental model; low-contrast red snackbar reads like an error; small FAQ touch targets; checkboxes used for single-select job types.",
              solutions: "Standardize help text placement & contrast, make entire FAQ cards tappable, replace single-select checkboxes with radio buttons, and align RTL controls.",
            },
            {
              principle: "5. Error Prevention",
              severity: "3 (Major)",
              issues: "University field stays active when education is Diploma or lower; missing helper text for Kanon ID; dependent inputs lack disabled states.",
              solutions: "Conditionally disable/hide irrelevant education fields and add inline helper guidance for Kanon ID.",
            },
            {
              principle: "6. Recognition Rather Than Recall",
              severity: "2 (Minor)",
              issues: "Comment entry form breaks natural eye-scanning patterns and increases cognitive fatigue.",
              solutions: "Place labels directly above inputs and adopt a single-column linear form rhythm.",
            },
            {
              principle: "7. Flexibility & Efficiency",
              severity: "2 (Minor)",
              issues: "Missing city filter on social-guide directory; no '<1 year' tenure option; ambiguous notes icon outside actions column.",
              solutions: "Add city filter, support '<1 year' tenure, and relocate notes control into the actions column with a clear label.",
            },
            {
              principle: "8. Aesthetic & Minimalist Design",
              severity: "2 (Minor)",
              issues: "Repetitive modal alert on every tab revisit; inconsistent grid alignment; intrusive fixed confirmation bar; cluttered pagination.",
              solutions: "Show onboarding alert once, enforce a consistent grid, anchor confirmation CTA at form end, and simplify pagination.",
            },
          ],
      galleryTitle: isFa ? "مستندات و اسکرین‌شات‌های ممیزی مرآت (برای بزرگ‌نمایی کلیک کنید)" : "Merat Audit Screenshots & Heuristic Board (Click to Zoom)",
      gallery: [
        { label: "01 / Files Information & Status Modal", src: `/assets/case-studies/merat/01-audit.jpg?v=${ASSET_V}` },
        { label: "02 / Personal Info Form Audit", src: `/assets/case-studies/merat/02-audit.jpg?v=${ASSET_V}` },
        { label: "03 / Credit Request Flow", src: `/assets/case-studies/merat/03-audit.jpg?v=${ASSET_V}` },
        { label: "04 / Social Guide Directory", src: `/assets/case-studies/merat/04-audit.jpg?v=${ASSET_V}` },
        { label: "05 / FAQ & Touch Targets", src: `/assets/case-studies/merat/05-audit.jpg?v=${ASSET_V}` },
        { label: "06 / Validation & Error States", src: `/assets/case-studies/merat/06-audit.jpg?v=${ASSET_V}` },
        { label: "07 / Full Heuristic Board (10 Principles)", src: `/assets/case-studies/merat/00-heuristic-board.jpg?v=${ASSET_V}` },
      ],
    };
  }

  if (slug === "part-crm-hr") {
    return {
      title: isFa ? "کیس‌استادی سیستم اتوماسیون اداری و منابع انسانی پارت" : "Part Employee Administration System — UX Research & Redesign",
      subtitle: isFa
        ? "پژوهش جامع ۴ هفته‌ای در تیم ۱۲ نفره برای بازطراحی ماژول‌های کلیدی سامانه اداری و HR پارت (رزرو غذا، درخواست مرخصی و داشبورد) با نظرسنجی، ارزیابی هیوریستیک، ۱۵ مصاحبه عمیق و Card Sorting."
        : "A 4-week UX research & redesign case study with a 12-member team on Part Software Group's Employee Administration System (Food Reservation, Leave Requests & Dashboard) using Surveys, Heuristics, 15 Interviews & Card Sorting.",
      meta: isFa
        ? [
            { label: "مدت زمان", value: "۴ هفته پژوهش و طراحی" },
            { label: "پلتفرم", value: "Desktop Web App" },
            { label: "تیم پژوهش", value: "۱۲ عضو (Part Software Group)" },
            { label: "ابزارها", value: "Figma · Illustrator · Notion" },
          ]
        : [
            { label: "Duration", value: "4 Weeks" },
            { label: "Platform", value: "Desktop Web App" },
            { label: "Research Team", value: "12 Members (Part Software Group)" },
            { label: "Tools", value: "Figma · Illustrator · Notion" },
          ],
      partHrVisualBlocks: true,
      galleryTitle: isFa ? "مستندات کامل: دیاگرام‌ها، وایرفریم‌ها و طراحی نهایی رابط کاربری (برای بزرگ‌نمایی کلیک کنید)" : "Visual Artifacts: User Flow, Journey Map, Wireframes & Final Desktop UI (Click to Zoom)",
      gallery: [
        { label: isFa ? "۰۱ / نمای کلی رابط کاربری سامانه اداری پارت" : "01 / Part Employee Administration System — Overview UI", src: `/assets/case-studies/part-crm-hr/01-hero-ui.jpg?v=${ASSET_V}` },
        { label: isFa ? "۰۲ / نقشه سفر کاربر (ایمان و مریم)" : "02 / Full User Journey Maps (Iman & Maryam)", src: `/assets/case-studies/part-crm-hr/05-journey-map.jpg?v=${ASSET_V}` },
        { label: isFa ? "۰۳ / فلو کاربری بخش مرخصی (User Flow)" : "03 / Leave Request End-to-End User Flow", src: `/assets/case-studies/part-crm-hr/04-user-flow.jpg?v=${ASSET_V}` },
        { label: isFa ? "۰۴ / وایرفریم‌ها و چیدمان معماری اطلاعات" : "04 / Wireframes & Information Architecture Flows", src: `/assets/case-studies/part-crm-hr/02-wireframes.jpg?v=${ASSET_V}` },
        { label: isFa ? "۰۵ / طراحی نهایی دسکتاپ (داشبورد، غذا و مرخصی)" : "05 / Final High-Fidelity Desktop UI (Dashboard, Food & Leave)", src: `/assets/case-studies/part-crm-hr/03-final-ui.jpg?v=${ASSET_V}` },
      ],
    };
  }

  return null;
}

function renderSignalVisualBlocks(isFa) {
  return `
    <!-- 1. Hero Achievement Metric -->
    <section class="cs-impact-hero">
      <div class="cs-impact-hero__eyebrow">${isFa ? "دستاورد کلیدی · فروردین ۱۴۰۱ تا فروردین ۱۴۰۲" : "KEY ACHIEVEMENT · FARVARDIN 1401 – FARVARDIN 1402"}</div>
      <div class="cs-impact-hero__title">${isFa ? "میانگین زمان تعامل کاربران (Average Engagement Time)" : "Average User Engagement Time"}</div>
      <div class="cs-impact-hero__flow" dir="ltr">
        <span class="cs-impact-hero__before">2m 08s</span>
        <span class="cs-impact-hero__arrow" aria-hidden="true">→</span>
        <span class="cs-impact-hero__after">18m 07s</span>
        <span class="cs-impact-hero__badge">~8.5×</span>
      </div>
    </section>

    <!-- 2. Four Core Pillars -->
    <section class="overview-block cs-section">
      <h2>${isFa ? "۰۱ · چهار محور اصلی تیم محصول در یک سال گذشته" : "01 · Four Core Product Team Initiatives"}</h2>
      <div class="cs-pillars">
        <div class="cs-pillar">
          <span class="cs-pillar__num">01</span>
          <h3>${isFa ? "توسعه دیزاین سیستم" : "Develop the Design System"}</h3>
          <p>${isFa ? "ساخت و یکپارچه‌سازی کامپوننت‌ها و توکن‌های بصری برای حفظ انسجام در تمام بازارها و سرویس‌های اپلیکیشن." : "Unified components and visual tokens to maintain consistency across markets, portfolios, and services."}</p>
        </div>
        <div class="cs-pillar">
          <span class="cs-pillar__num">02</span>
          <h3>${isFa ? "بهبود کاربردپذیری (Usability)" : "Improve Usability"}</h3>
          <p>${isFa ? "بازطراحی فلوهای کلیدی، اصلاح معماری صفحه اصلی و بهبود میکروکپی‌ها بر اساس تست کاربردپذیری." : "Streamlined core user flows, restructured homepage hierarchy, and refined UX writing via content testing."}</p>
        </div>
        <div class="cs-pillar">
          <span class="cs-pillar__num">03</span>
          <h3>${isFa ? "ارتقای دسترس‌پذیری (Accessibility)" : "Improve Accessibility"}</h3>
          <p>${isFa ? "اصلاح نسبت کنتراست رنگ‌ها، استانداردسازی سایز تایپوگرافی، چیدمان شفاف و افزودن Alt تصاویر در وب‌سایت." : "Fixed WCAG contrast ratios, standardized text sizes, clarified layouts, and added website image alt attributes."}</p>
        </div>
        <div class="cs-pillar">
          <span class="cs-pillar__num">04</span>
          <h3>${isFa ? "تحلیل داده‌محور رفتار کاربر" : "Behavioral Analytics Stack"}</h3>
          <p>${isFa ? "بهره‌گیری مستمر از Microsoft Clarity، Firebase و Google Analytics برای کشف گلوگاه‌ها و سنجش اثر تغییرات." : "Embedded Microsoft Clarity, Firebase, and Analytics into design decisions to measure real behavioral impact."}</p>
        </div>
      </div>
    </section>

    <!-- 3. Usability: Homepage Redesign (Before / After) -->
    <section class="overview-block cs-section">
      <h2>${isFa ? "۰۲ · بازطراحی صفحه اصلی (User Flow & Layout)" : "02 · Homepage Redesign (User Flow & Layout)"}</h2>
      <div class="cs-compare-grid">
        <div class="cs-compare-card is-before">
          <span class="cs-compare-tag">${isFa ? "قبل از بازطراحی (Before)" : "Before"}</span>
          <h3>${isFa ? "گرید یکنواخت ۱۲ تایی بدون تفکیک اولویت" : "Flat 12-Tile Grid Without Clear Hierarchy"}</h3>
          <ul>
            <li>${isFa ? "قرارگیری هم‌سطح ۱۲ بخش مختلف (سهام، ارز دیجیتال، بیمه، مسکن، کارگزاری، بانک و...) در یک گرید شلوغ." : "12 diverse categories (stocks, crypto, insurance, real estate, banking, etc.) packed into one undifferentiated grid."}</li>
            <li>${isFa ? "نبود مرزبندی روشن بین «بازارها» و «خدمات مالی» که زمان یافتن هدف کاربر را بالا می‌برد." : "No visual separation between Markets and Financial Services, increasing scan time and cognitive load."}</li>
            <li>${isFa ? "سه بنر سنگین و هم‌وزن در پایین صفحه بدون مسیر سرمایه‌گذاری یکپارچه." : "Three heavy stacked banners at the bottom with no unified primary investment entry point."}</li>
          </ul>
        </div>
        <div class="cs-compare-card is-after">
          <span class="cs-compare-tag">${isFa ? "بعد از بازطراحی (After)" : "After"}</span>
          <h3>${isFa ? "معماری لایه‌بندی‌شده: بازارها، سرمایه‌گذاری و خدمات" : "Structured Hierarchy: Markets, Investing & Services"}</h3>
          <ul>
            <li>${isFa ? "تفکیک واضح بخش «بازارها» به ۶ بازار پرکاربرد (ارز دیجیتال، سهام، طلا و ارز، بازار جهانی، خودرو، صندوق‌ها) + لینک «مشاهده همه»." : "Focused 6-card Markets section (Crypto, Stocks, Gold & FX, Global, Auto, Funds) with a clean 'View All' action."}</li>
            <li>${isFa ? "قرارگیری دکمه شفاف «سرمایه‌گذاری» به‌عنوان مسیر اصلی تبدیل در مرکز صفحه." : "Prominent dedicated 'Invest' CTA anchored cleanly between markets and services."}</li>
            <li>${isFa ? "بخش مجزای «خدمات» (احراز هویت سجام، امور بانکی، ثبت‌نام کارگزاری، درخواست سبدگردانی) با دسترسی سریع." : "Dedicated Services strip (Sejam Auth, Banking, Brokerage Signup, Portfolio Request) for fast task access."}</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 4. UX Writing (Content User Testing) -->
    <section class="overview-block cs-section">
      <h2>${isFa ? "۰۳ · بهبود UX Writing (مبتنی بر Content User Testing)" : "03 · UX Writing & Content User Testing"}</h2>
      <p style="color:var(--ink-muted);margin-bottom:18px;">
        ${
          isFa
            ? "گاهی ریشه مشکل در طراحی پیچیده نیست؛ در تست محتوای صفحه «طلا و ارز» مشخص شد کاربران با دیدن دکمه مبهم «بیشتر» متوجه نمی‌شدند نرخ صرافی ملی، سنا و نیما کجاست. یک تغییر کوچک در میکروکپی، مسیر را کاملاً شفاف کرد:"
            : "Sometimes the usability friction is small and lives in the copy. Content user testing on the Gold & Currency screen revealed that a generic 'More' button hid official exchange rates (National Exchange, Sana, Nima):"
        }
      </p>
      <div class="cs-compare-grid">
        <div class="cs-compare-card is-before">
          <span class="cs-compare-tag">${isFa ? "میکروکپی قبلی (مبهم)" : "Before (Ambiguous)"}</span>
          <div class="cs-copy-demo" dir="rtl">
            <span class="cs-copy-pill is-old">بیشتر</span>
          </div>
          <p class="cs-compare-note">${isFa ? "کاربر حدس نمی‌زند پشت این دکمه نرخ ارزهای صرافی ملی، سنا و نیما قرار دارد." : "Generic label gives zero scent of information about Sana, Nima, or National Exchange rates."}</p>
        </div>
        <div class="cs-compare-card is-after">
          <span class="cs-compare-tag">${isFa ? "میکروکپی جدید (شفاف و راهنما)" : "After (Clear & Contextual)"}</span>
          <div class="cs-copy-demo" dir="rtl">
            <span class="cs-copy-pill is-new">سایر ارزها (صرافی ملی، سنا، نیما و ...)</span>
          </div>
          <p class="cs-compare-note">${isFa ? "کاربر بلافاصله می‌فهمد دقیقاً چه نرخ‌هایی با کلیک روی این بخش نمایش داده می‌شود." : "Specific, scannable microcopy immediately tells users which official rates live behind the button."}</p>
        </div>
      </div>
    </section>

    <!-- 5. Accessibility & WCAG Contrast Ratio -->
    <section class="overview-block cs-section">
      <h2>${isFa ? "۰۴ · دسترس‌پذیری و اصلاح نسبت کنتراست (WCAG Accessibility)" : "04 · Accessibility & WCAG Contrast Ratio Audit"}</h2>
      <div class="cs-compare-grid">
        <div class="cs-wcag-card is-fail">
          <div class="cs-wcag-card__head">
            <span class="cs-compare-tag">${isFa ? "قبل (Before)" : "Before"}</span>
            <span class="cs-wcag-badge is-fail">2.12 · ${isFa ? "ضعیف (Fail)" : "Very Poor"}</span>
          </div>
          <div class="cs-wcag-btn-preview" style="background:#00C8B5;color:#FFFFFF;">ذخیره</div>
          <div class="cs-wcag-swatches" dir="ltr">
            <span><i style="background:#FFFFFF;border:1px solid #cbd5e1;"></i> Text: #FFFFFF</span>
            <span><i style="background:#00C8B5;"></i> Bg: #00C8B5</span>
          </div>
        </div>

        <div class="cs-wcag-card is-pass">
          <div class="cs-wcag-card__head">
            <span class="cs-compare-tag">${isFa ? "بعد (After)" : "After"}</span>
            <span class="cs-wcag-badge is-pass">7.94 · ${isFa ? "عالی (WCAG AAA)" : "Very Good · AAA"}</span>
          </div>
          <div class="cs-wcag-btn-preview" style="background:#00C8B5;color:#1B1E1D;">ذخیره</div>
          <div class="cs-wcag-swatches" dir="ltr">
            <span><i style="background:#1B1E1D;"></i> Text: #1B1E1D</span>
            <span><i style="background:#00C8B5;"></i> Bg: #00C8B5</span>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderPartHrVisualBlocks(isFa) {
  const interviewQuestions = isFa
    ? [
        "آیا پیش از این تجربه کار با سامانه اداری دیگری داشته‌اید؟ تجربه شما چطور بود؟",
        "کدام بخش‌های سامانه اداری برای شما بیشترین اهمیت و استفاده روزانه را دارد؟",
        "در پیدا کردن بخش‌ها و ناوبری داخل سیستم چه چالش‌هایی داشته‌اید؟",
        "در روزهای ابتدایی کار با سیستم (Onboarding) چه موانعی سر راهتان بود؟",
        "چه نیازهایی دارید که سامانه فعلی هنوز پوشش نداده است؟",
        "دوست دارید در صفحه اول داشبورد دقیقاً چه اطلاعاتی را همان لحظه ببینید؟",
        "برای دور زدن محدودیت‌های فعلی سیستم از چه ترفند یا روش‌های شخصی (Workaround) استفاده می‌کنید؟",
        "در استفاده از قابلیت رزرو خودکار غذا چه چالش‌هایی داشته‌اید؟",
        "آخرین باری که از رزرو خودکار یا غذای اضافه روز استفاده کردید چه اتفاقی افتاد؟",
        "فرایند ثبت و پیگیری درخواست مرخصی برای شما چگونه است؟",
        "مهم‌ترین چالش‌ها یا ابهام‌های شما در بخش مرخصی (ثبت، تأیید یا قوانین) چیست؟",
      ]
    : [
        "Have you used any other employee administration system before? How was your experience?",
        "Which sections of the administration system are most important to your daily work?",
        "Have you faced any challenges navigating or finding specific sections?",
        "What onboarding difficulties did you experience when you first started using the system?",
        "What unmet needs do you currently have that the system does not address?",
        "What information do you most want to see immediately on the main Dashboard?",
        "Do you use any personal workarounds to deal with current system limitations?",
        "What challenges have you encountered with the automatic food reservation feature?",
        "Walk us through your most recent experience with automatic lunch or extra-food booking.",
        "How do you currently submit and track a leave request?",
        "What are your biggest pain points or ambiguities in the leave module (rules, submission, approval)?",
      ];

  const insightQuotes = isFa
    ? [
        "قوانین و ضوابط مرخصی باید همه در یک جای مشخص و واحد در دسترس باشد.",
        "تقویم داخل داشبورد عملاً هیچ استفاده‌ای برایم ندارد.",
        "ترجیح می‌دهم لیست ناهار را دستی انتخاب کنم تا اینکه به رزرو خودکار اعتماد کنم.",
        "عاشق قابلیت ثبت مرخصی فوری (Immediate Leave) هستم.",
        "نسخه جدید بخش رزرو غذای اضافه روز نسبت به قبل بدتر و سخت‌تر شده است.",
        "از قابلیت «مرخصی پیشنهادی» (Recommended Leave) به‌طور مرتب استفاده می‌کنم.",
        "فرایند رزرو خودکار ناهار بیش از حد پیچیده و گنگ است.",
        "سیستم غذای اضافه روز قبلاً خیلی بهتر و سریع‌تر کار می‌کرد.",
      ]
    : [
        "Leave terms and rules should all be accessible in one single place.",
        "I never actually use the calendar widget on the dashboard.",
        "I prefer manually selecting my lunch list over trusting auto-reservation.",
        "I love the immediate leave request option — it saves a lot of time.",
        "The new extra-food reservation experience is worse than the previous version.",
        "I regularly rely on the recommended leave feature.",
        "The automatic lunch reservation workflow is overly complicated.",
        "Extra food of the day used to work much better before the change.",
      ];

  const siteMapModules = isFa
    ? [
        { name: "قوانین و ضوابط (۷ زیرمجموعه)", items: ["قوانین مرخصی", "ضوابط ورود و خروج", "قوانین رزرو غذا", "شرایط اضافه‌کاری و کسری کار", "قوانین کارت سفید", "راهنمای فروشگاه داخلی", "قوانین اتاق جلسات و بازی"] },
        { name: "داشبورد (۷ زیرمجموعه)", items: ["ساعت پیشنهادی ورود/خروج", "غذای امروز", "وضعیت اضافه‌کاری و کسری کار", "مانده مرخصی", "ترددهای ثبت‌نشده", "گزارش ماهانه", "اعلان‌ها و دسترسی سریع"] },
        { name: "رزرو ناهار (۶ زیرمجموعه)", items: ["برنامه غذایی هفته", "رزرو دستی روزانه", "رزرو خودکار (Auto-Reserve)", "غذای اضافه روز", "انتقال یا لغو غذا", "ثبت بازخورد کیفیت غذا"] },
        { name: "فروشگاه داخلی (۶ زیرمجموعه)", items: ["کاتالوگ محصولات", "سبد خرید", "مانده بدهی فروشگاه", "تاریخچه خریدها", "فاکتور ماهانه", "تنظیمات پرداخت"] },
        { name: "اتاق بازی (۳ زیرمجموعه)", items: ["تقویم سانس‌ها", "رزرو سانس جدید", "لیست رزروهای من"] },
        { name: "حضور و غیاب (۳ زیرمجموعه)", items: ["ثبت تردد روزانه", "ترددهای ثبت‌نشده / فراموش‌شده", "گزارش عملکرد ماهانه"] },
        { name: "مرخصی (۳ زیرمجموعه)", items: ["ثبت درخواست مرخصی جدید", "مرخصی پیشنهادی (Recommended)", "مانده و سهمیه مرخصی"] },
        { name: "تاریخچه درخواست غذا (۳ زیرمجموعه)", items: ["لیست سفارش‌های گذشته", "فیلتر تاریخ و وضعیت", "فاکتور و هزینه ناهار"] },
        { name: "اطلاعات فردی (۲ زیرمجموعه)", items: ["پروفایل کارمند و سمت", "تنظیمات اعلان‌ها و حساب"] },
        { name: "اتاق جلسات (۲ زیرمجموعه)", items: ["برنامه رزرو اتاق‌ها", "ثبت جلسه جدید"] },
        { name: "تاریخچه مرخصی (۲ زیرمجموعه)", items: ["فهرست درخواست‌ها با فیلتر وضعیت", "دلیل تأیید / رد و جزئیات"] },
        { name: "اموال شرکت (۱ زیرمجموعه)", items: ["لیست تجهیزات تحویلی به کارمند"] },
      ]
    : [
        { name: "Terms & Conditions (7)", items: ["Leave policies", "Attendance rules", "Lunch reservation rules", "Overtime & undertime policy", "White-card rules", "Internal store terms", "Meeting & game room rules"] },
        { name: "Dashboard (7)", items: ["Recommended entry/exit", "Today's lunch", "Overtime & undertime", "Remaining leave", "Unrecorded attendance", "Monthly report", "Notifications & quick actions"] },
        { name: "Lunch Reservation (6)", items: ["Weekly meal plan", "Manual daily booking", "Automatic reservation", "Extra food of the day", "Transfer / cancel meal", "Food quality feedback"] },
        { name: "Store (6)", items: ["Product catalog", "Shopping cart", "Store debit balance", "Purchase history", "Monthly invoice", "Payment settings"] },
        { name: "Game Room (3)", items: ["Slot schedule", "Book a session", "My reservations"] },
        { name: "Attendance (3)", items: ["Daily check-in/out log", "Unrecorded / missed entries", "Monthly summary report"] },
        { name: "Leave (3)", items: ["Submit new leave request", "Recommended leave", "Remaining leave balance"] },
        { name: "Lunch Request History (3)", items: ["Past orders list", "Date & status filters", "Billing & cost factor"] },
        { name: "Personal Info (2)", items: ["Employee profile & role", "Notification & account settings"] },
        { name: "Meeting Rooms (2)", items: ["Room availability schedule", "Book a meeting room"] },
        { name: "Leave History (2)", items: ["Requests list with status filters", "Approval / rejection reason & details"] },
        { name: "Company Property (1)", items: ["Assigned company equipment list"] },
      ];

  const cardSortItems = {
    p1: [
      { label: isFa ? "ساعت پیشنهادی ورود و خروج" : "Recommended entry/exit", pct: 73 },
      { label: isFa ? "غذای امروز" : "Today's Lunch", pct: 61 },
      { label: isFa ? "اضافه‌کاری (Overtime)" : "Overtime", pct: 53 },
      { label: isFa ? "کسری کار (Undertime)" : "Undertime", pct: 53 },
      { label: isFa ? "مانده مرخصی" : "Remaining Leave", pct: 46 },
      { label: isFa ? "تردد ثبت‌نشده" : "Unrecorded entry/exit", pct: 40 },
      { label: isFa ? "مرخصی استفاده‌شده" : "Used Leave", pct: 40 },
      { label: isFa ? "مرخصی اعلام‌نشده" : "Unannounced Leave", pct: 40 },
    ],
    p2: [
      { label: isFa ? "تقویم (Calendar)" : "Calendar", pct: 40 },
      { label: isFa ? "کل مرخصی" : "Total Leave", pct: 40 },
      { label: isFa ? "غیبت (Absence)" : "Absence", pct: 33 },
    ],
    p3: [
      { label: isFa ? "میانگین ساعت ورود و خروج" : "Average entry/exit", pct: 66 },
    ],
    p4: [
      { label: isFa ? "اعلان‌ها (Notification)" : "Notification", pct: 74 },
      { label: isFa ? "مرخصی فوری (Immediate leave)" : "Immediate leave", pct: 41 },
      { label: isFa ? "مدت زمان حضور" : "Attendance duration", pct: 40 },
      { label: isFa ? "نمودار ماه جاری" : "Current month chart", pct: 33 },
    ],
  };

  const userSuggestions = isFa
    ? [
        "نمایش غذای فردا",
        "جلسات امروز",
        "نوتیفیکیشن رسیدن ناهار",
        "گزارش عملکرد ماهانه",
        "مانده بدهی فروشگاه داخلی",
        "برنامه هفتگی ناهار",
        "یادآور روز آخر ماه برای سرپرستان",
        "شمارنده تأخیرها",
        "لینک مستقیم به قوانین مرخصی",
        "دسترسی سریع به رزرو اتاق جلسه",
        "نمایش وضعیت مرخصی اعضای تیم",
      ]
    : [
        "Next-day lunch preview",
        "Today's meetings & sessions",
        "Lunch arrival notification",
        "Monthly summary report",
        "Internal store debit balance",
        "Weekly lunch plan",
        "End-of-month supervisor reminder",
        "Late-arrival / delay counter",
        "Direct link to leave terms",
        "Quick meeting-room booking",
        "Team leave visibility for leads",
      ];

  const renderBarList = (items, tone = "primary") =>
    items
      .map(
        (it) => `
      <div class="cs-bar-row">
        <div class="cs-bar-row__head">
          <span>${it.label}</span>
          <strong>${it.valLabel || `${it.pct}%`}</strong>
        </div>
        <div class="cs-bar-track">
          <span class="cs-bar-fill cs-bar-fill--${tone}" style="width:${Math.min(100, it.pct)}%;"></span>
        </div>
      </div>
    `
      )
      .join("");

  return `
    <!-- 01. Overview & 4 Core Goals -->
    <section class="overview-block cs-section">
      <h2>${isFa ? "۰۱ · معرفی محصول و ۴ هدف اصلی پروژه" : "01 · Product Overview & 4 Core Goals"}</h2>
      <p style="color:var(--ink-muted);margin-bottom:18px;line-height:1.8;">
        ${
          isFa
            ? "سامانه اتوماسیون اداری و منابع انسانی گروه نرم‌افزاری پارت از سال ۱۳۹۷ (2018) برای مدیریت فرایندهای روزمره کارمندان و مدیران راه‌اندازی شد؛ از جمله <strong>رزرو ناهار، ثبت ورود و خروج، درخواست مرخصی، و رزرو اتاق جلسات و اتاق بازی</strong>. دسترسی مستقیم به همکاران داخل سازمان این امکان را به تیم پژوهش ۱۲ نفره داد که یک پژوهش کاربری کامل و مبتنی بر رفتار واقعی اجرا کند."
            : "Implemented in 2018 at Part Software Group, the Employee Administration System manages employees' and managers' daily workflows — including <strong>lunch reservations, check-in/out time tracking, leave requests, and meeting/game room booking</strong>. Direct access to internal employees allowed our 12-member research team to run an end-to-end, evidence-backed UX research study."
        }
      </p>
      <div class="cs-pillars">
        <div class="cs-pillar">
          <span class="cs-pillar__num">01</span>
          <h3>${isFa ? "بهینه‌سازی فلو کاربری" : "Optimizing User Flow"}</h3>
          <p>${isFa ? "ساده‌سازی و بهبود فلوهای کلیدی در بخش‌های «رزرو ناهار» و «درخواست مرخصی»." : "Streamlining end-to-end user flows across Lunch Reservation and Leave Requests."}</p>
        </div>
        <div class="cs-pillar">
          <span class="cs-pillar__num">02</span>
          <h3>${isFa ? "شناسایی نقاط درد (Pain Points)" : "Identifying Pain Points"}</h3>
          <p>${isFa ? "کشف نقاط اصطکاک، خطاها و ابهام‌های روزمره کارمندان و سرپرستان در استفاده از سامانه." : "Uncovering daily friction, ambiguity, and frustration points for employees and leads."}</p>
        </div>
        <div class="cs-pillar">
          <span class="cs-pillar__num">03</span>
          <h3>${isFa ? "بهبود معماری اطلاعات (IA)" : "Improving Information Architecture"}</h3>
          <p>${isFa ? "بازنگری کامل ساختار منوها و اولویت‌بندی المان‌های داشبورد بر اساس مدل ذهنی کاربران." : "Restructuring navigation and dashboard widget hierarchy around real user mental models."}</p>
        </div>
        <div class="cs-pillar">
          <span class="cs-pillar__num">04</span>
          <h3>${isFa ? "رفع باگ‌های رفتاری (Behavioral Bugs)" : "Fixing Behavioral Bugs"}</h3>
          <p>${isFa ? "شناسایی و مستندسازی باگ‌های عملکردی در بخش‌های حساس رزرو غذا، فیلترها و تردد." : "Investigating and resolving functional edge-case bugs in reservations, filters, and check-in/out."}</p>
        </div>
      </div>
    </section>

    <!-- 02. 3 Core Problems & Scope -->
    <section class="overview-block cs-section">
      <h2>${isFa ? "۰۲ · ۳ مسئله بنیادین و محدوده پژوهش (Scope)" : "02 · 3 Core Problems & Focused Research Scope"}</h2>
      <div class="cs-pillars" style="grid-template-columns:repeat(auto-fit,minmax(230px,1fr));margin-bottom:18px;">
        <div class="cs-pillar">
          <span class="cs-pillar__num">01</span>
          <h3>${isFa ? "مستندسازی ناکافی" : "Insufficient Documentation"}</h3>
          <p>${isFa ? "نبود مستندات دقیق محصولی و فنی، تحلیل رفتار سیستم و توسعه قابلیت‌های جدید را کند و پرخطا کرده بود." : "Inadequate product documentation slowed down analysis, onboarding, and structured iteration."}</p>
        </div>
        <div class="cs-pillar">
          <span class="cs-pillar__num">02</span>
          <h3>${isFa ? "کمبود دیتای پژوهشی" : "Lack of Research Data"}</h3>
          <p>${isFa ? "تصمیم‌های قبلی بدون داده کمی و کیفی از کارمندان و مدیران گرفته شده بود و دید روشنی از رضایت کاربران وجود نداشت." : "Prior product changes lacked systematic quantitative or qualitative research data from real employees."}</p>
        </div>
        <div class="cs-pillar">
          <span class="cs-pillar__num">03</span>
          <h3>${isFa ? "باگ‌های عملکردی" : "Functional Bugs"}</h3>
          <p>${isFa ? "خطاهای مکرر در فلوهای پرتکرار روزانه مانند رزرو ناهار، رزرو خودکار و ثبت ورود و خروج." : "Recurring functional bugs in high-frequency flows including lunch reservations and check-in/out tracking."}</p>
        </div>
      </div>
      <div class="cs-scope-callout">
        <strong>${isFa ? "محدوده تمرکز پژوهش (Scope):" : "Focused Research Scope:"}</strong>
        <span>${isFa ? "برای حفظ عمق تحلیل در بازه زمانی پروژه، تمرکز اصلی روی ۳ ماژول پرتکرار سیستم گذاشته شد: <strong>رزرو غذا (Food Reservation)</strong>، <strong>درخواست مرخصی (Leave Requests)</strong> و <strong>داشبورد (Dashboard)</strong>." : "To maximize research depth within the project window, the team focused on the 3 highest-frequency modules: <strong>Food Reservation</strong>, <strong>Leave Requests</strong>, and the <strong>Dashboard</strong>."}</span>
      </div>
    </section>

    <!-- 03. 5-Week Timeline & Design Thinking Process -->
    <section class="overview-block cs-section">
      <h2>${isFa ? "۰۳ · زمان‌بندی ۵ هفته‌ای پژوهش و فرایند طراحی" : "03 · 5-Week Project Timeline & Design Thinking Process"}</h2>
      <div class="cs-table-wrap" style="margin-bottom:20px;">
        <table class="cs-table cs-gantt">
          <thead>
            <tr>
              <th>${isFa ? "متد / فاز" : "Method / Phase"}</th>
              <th>${isFa ? "هفته ۱" : "Week 1"}</th>
              <th>${isFa ? "هفته ۲" : "Week 2"}</th>
              <th>${isFa ? "هفته ۳" : "Week 3"}</th>
              <th>${isFa ? "هفته ۴" : "Week 4"}</th>
              <th>${isFa ? "هفته ۵" : "Week 5"}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>${isFa ? "نظرسنجی (Survey)" : "Survey (Porsline)"}</strong></td>
              <td><span class="cs-gantt-pill is-prep">${isFa ? "آماده‌سازی" : "Preparation"}</span></td>
              <td><span class="cs-gantt-pill is-run">${isFa ? "اجرا" : "Performing"}</span></td>
              <td><span class="cs-gantt-pill is-ana">${isFa ? "تحلیل" : "Analysis"}</span></td>
              <td></td>
              <td></td>
            </tr>
            <tr>
              <td><strong>${isFa ? "ارزیابی هیوریستیک" : "Heuristic Evaluation"}</strong></td>
              <td></td>
              <td><span class="cs-gantt-pill is-prep">${isFa ? "آماده‌سازی" : "Preparation"}</span></td>
              <td><span class="cs-gantt-pill is-run">${isFa ? "اجرا" : "Performing"}</span></td>
              <td><span class="cs-gantt-pill is-ana">${isFa ? "تحلیل" : "Analysis"}</span></td>
              <td></td>
            </tr>
            <tr>
              <td><strong>${isFa ? "مصاحبه کاربری (۱۵ نفر)" : "User Interviews (15)"}</strong></td>
              <td><span class="cs-gantt-pill is-prep">${isFa ? "آماده‌سازی" : "Preparation"}</span></td>
              <td><span class="cs-gantt-pill is-prep">${isFa ? "آماده‌سازی" : "Preparation"}</span></td>
              <td><span class="cs-gantt-pill is-run">${isFa ? "اجرا" : "Performing"}</span></td>
              <td><span class="cs-gantt-pill is-ana">${isFa ? "تحلیل" : "Analysis"}</span></td>
              <td></td>
            </tr>
            <tr>
              <td><strong>${isFa ? "مرتب‌سازی کارت (Card Sorting)" : "Card Sorting"}</strong></td>
              <td></td>
              <td></td>
              <td><span class="cs-gantt-pill is-run">${isFa ? "اجرا" : "Performing"}</span></td>
              <td><span class="cs-gantt-pill is-ana">${isFa ? "تحلیل" : "Analysis"}</span></td>
              <td></td>
            </tr>
            <tr>
              <td><strong>${isFa ? "ارائه نهایی" : "Final Presentation"}</strong></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td><span class="cs-gantt-pill is-final">${isFa ? "آماده‌سازی + روز ارائه" : "Prep + Presentation Day"}</span></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="cs-process-strip" dir="ltr">
        <div class="cs-process-step"><span>01</span><strong>Empathize</strong><small>${isFa ? "نظرسنجی، مصاحبه و هیوریستیک" : "Surveys, Interviews & Heuristics"}</small></div>
        <div class="cs-process-step"><span>02</span><strong>Define</strong><small>${isFa ? "دیاگرام خویشاوندی، پرسونا و سفر" : "Affinity, Personas & Journey"}</small></div>
        <div class="cs-process-step"><span>03</span><strong>Ideate</strong><small>${isFa ? "Card Sorting، سایت‌مپ و فلو" : "Card Sorting, Sitemap & Flow"}</small></div>
        <div class="cs-process-step"><span>04</span><strong>Prototype</strong><small>${isFa ? "وایرفریم و رابط نهایی دسکتاپ" : "Wireframes & High-Fi Desktop UI"}</small></div>
        <div class="cs-process-step"><span>05</span><strong>Test</strong><small>${isFa ? "بازخورد چرخشی و اصلاح" : "Iterative Feedback Loops"}</small></div>
      </div>
    </section>

    <!-- 04. Quantitative Survey Results (Porsline) -->
    <section class="overview-block cs-section">
      <h2>${isFa ? "۰۴ · نتایج کمی نظرسنجی (Porsline — ۱۷۵ از ۲۵۲ کارمند)" : "04 · Quantitative Survey Results (Porsline — 175 / 252 Employees)"}</h2>
      <div class="cs-kpi-grid">
        <div class="cs-kpi-card">
          <span class="cs-kpi-card__num">175 / 252</span>
          <span class="cs-kpi-card__label">${isFa ? "پاسخ تکمیل‌شده (۱۷۲ تمام‌وقت · ۳ ساعتی)" : "Completed Surveys (172 Full-Time · 3 Hourly)"}</span>
        </div>
        <div class="cs-kpi-card">
          <span class="cs-kpi-card__num">69% / 31%</span>
          <span class="cs-kpi-card__label">${isFa ? "سابقه بیش از ۱ سال (۶۹٪) · ۴ تا ۱۲ ماه (۳۱٪)" : ">1 Year Tenure (69%) · 4–12 Months (31%)"}</span>
        </div>
        <div class="cs-kpi-card is-accent">
          <span class="cs-kpi-card__num">7.5 / 10</span>
          <span class="cs-kpi-card__label">${isFa ? "امتیاز کلی رضایت از سامانه اداری (۷.۵ ستاره)" : "Overall Office System Rating (7.5 / 10 Stars)"}</span>
        </div>
      </div>

      <div class="cs-compare-grid" style="margin-top:18px;">
        <div class="cs-compare-card is-after">
          <span class="cs-compare-tag">${isFa ? "رضایت از بخش رزرو غذا" : "Food Reservation Satisfaction"}</span>
          ${renderBarList(
            [
              { label: isFa ? "زیاد (High)" : "High", pct: 44 },
              { label: isFa ? "خیلی زیاد (Very High)" : "Very High", pct: 28 },
              { label: isFa ? "متوسط (Medium)" : "Medium", pct: 19 },
              { label: isFa ? "استفاده نمی‌کنم" : "Don't Use", pct: 7 },
              { label: isFa ? "کم (Low)" : "Low", pct: 1 },
              { label: isFa ? "خیلی کم (Very Low)" : "Very Low", pct: 1 },
            ],
            "teal"
          )}
        </div>
        <div class="cs-compare-card is-before">
          <span class="cs-compare-tag">${isFa ? "تجربه‌های ناخوشایند در سیستم غذا (تعداد گزارش)" : "Unpleasant Experiences — Food System (Reports)"}</span>
          ${renderBarList(
            [
              { label: isFa ? "رزرو غذا (بالاترین نقطه درد)" : "Food Reservation (Highest)", pct: 100, valLabel: "~120" },
              { label: isFa ? "غذای اضافه روز" : "Extra Food of the Day", pct: 42, valLabel: "~50" },
              { label: isFa ? "تاریخچه سفارش‌ها" : "Order History", pct: 33, valLabel: "~40" },
              { label: isFa ? "فاکتور و صورت‌حساب" : "Factor / Billing", pct: 29, valLabel: "~35" },
            ],
            "warn"
          )}
        </div>
      </div>

      <div class="cs-compare-grid" style="margin-top:16px;">
        <div class="cs-compare-card is-after">
          <span class="cs-compare-tag">${isFa ? "رضایت از اعلان‌های تغییر/به‌روزرسانی غذا" : "Satisfaction with Food Update Notifications"}</span>
          ${renderBarList(
            [
              { label: isFa ? "متوسط (Medium)" : "Medium", pct: 100, valLabel: "~125" },
              { label: isFa ? "زیاد (High)" : "High", pct: 92, valLabel: "~115" },
              { label: isFa ? "کم (Low)" : "Low", pct: 28, valLabel: "~35" },
              { label: isFa ? "خیلی زیاد (Very High)" : "Very High", pct: 20, valLabel: "~25" },
              { label: isFa ? "خیلی کم (Very Low)" : "Very Low", pct: 12, valLabel: "~15" },
            ],
            "primary"
          )}
        </div>
        <div class="cs-compare-card is-before">
          <span class="cs-compare-tag">${isFa ? "تجربه‌های ناخوشایند در سیستم مرخصی (تعداد گزارش)" : "Unpleasant Experiences — Leave System (Reports)"}</span>
          ${renderBarList(
            [
              { label: isFa ? "هیچ‌کدام (بدون تجربه منفی)" : "Neither (No Negative Experience)", pct: 100, valLabel: "~130" },
              { label: isFa ? "تاریخچه مرخصی (Leave History)" : "Leave History", pct: 29, valLabel: "~38" },
              { label: isFa ? "ثبت مرخصی (Leave Registration)" : "Leave Registration", pct: 20, valLabel: "~26" },
              { label: isFa ? "گزارش مرخصی (Leave Report)" : "Leave Report", pct: 19, valLabel: "~25" },
              { label: isFa ? "مانده مرخصی (Leave Balance)" : "Leave Balance", pct: 11, valLabel: "~14" },
            ],
            "warn"
          )}
        </div>
      </div>

      <div class="cs-scope-callout" style="margin-top:16px;">
        <strong>${isFa ? "پراستفاده‌ترین بخش‌های داشبورد در نظرسنجی:" : "Top Dashboard Features Used (Survey):"}</strong>
        <span>${isFa ? "۱. ورود و خروج (Entry & Exit) · ۲. کسری کار و اضافه‌کاری (Undertime & Overtime) · ۳. وضعیت مرخصی (Leave Status) · ۴. وضعیت سفارش غذا (Food Order Status)." : "1. Entry & Exit · 2. Undertime & Overtime · 3. Leave Status · 4. Food Order Status."}</span>
      </div>
    </section>

    <!-- 05. 15 User Interviews: 11 Questions + 8 Verbatim Quotes -->
    <section class="overview-block cs-section">
      <h2>${isFa ? "۰۵ · ۱۵ مصاحبه عمیق کاربری (۱۱ سوال اصلی و ۸ نقل‌قول کلیدی)" : "05 · 15 User Interviews — All 11 Questions & 8 Direct Insight Quotes"}</h2>
      <div class="cs-compare-grid">
        <div class="cs-compare-card is-after">
          <span class="cs-compare-tag">${isFa ? "۱۱ محور و سوال مصاحبه با ۱۵ همکار" : "All 11 Interview Questions (15 Participants)"}</span>
          <ol class="cs-numbered-list">
            ${interviewQuestions.map((q) => `<li>${q}</li>`).join("")}
          </ol>
        </div>
        <div class="cs-compare-card is-after">
          <span class="cs-compare-tag">${isFa ? "۸ نقل‌قول مستقیم از مصاحبه‌ها" : "8 Direct Interview Insight Quotes"}</span>
          <div class="cs-quotes-grid">
            ${insightQuotes.map((q) => `<blockquote class="cs-quote-chip">“${q}”</blockquote>`).join("")}
          </div>
        </div>
      </div>
    </section>

    <!-- 06. Complete Affinity Diagram (3 Modules, 9 Sub-Clusters) -->
    <section class="overview-block cs-section">
      <h2>${isFa ? "۰۶ · دیاگرام خویشاوندی کامل (Affinity Diagram — ۳ ماژول)" : "06 · Complete Affinity Diagram (All 3 Modules & 9 Clusters)"}</h2>
      <div class="cs-affinity-grid">
        <div class="cs-affinity-col">
          <div class="cs-affinity-col__head">${isFa ? "ماژول ۱ · بخش مرخصی (Leave Section)" : "Module 1 · Leave Section"}</div>
          <div class="cs-affinity-group">
            <h4>${isFa ? "باگ‌های عملکردی (Functional Bugs)" : "Functional Bugs"}</h4>
            <ul>
              <li>${isFa ? "بازه زمانی اشتباه در مرخصی روزانه" : "Wrong daily leave time period"}</li>
              <li>${isFa ? "باگ فیلتر وضعیت مرخصی (نیازمند ۲ بار کلیک)" : "Vacation status filter bug requiring 2 clicks"}</li>
              <li>${isFa ? "انتخاب‌گر ساعت (Time Picker) کند و سخت" : "Slow and difficult time picker"}</li>
              <li>${isFa ? "دشواری در انتخاب تاریخ و ردیف‌ها" : "Hard date and row selection"}</li>
            </ul>
          </div>
          <div class="cs-affinity-group">
            <h4>${isFa ? "اعلان‌ها (Notifications)" : "Notifications"}</h4>
            <ul>
              <li>${isFa ? "نامشخص بودن دلیل رد شدن درخواست مرخصی" : "Unclear refusal / rejection reason"}</li>
              <li>${isFa ? "نبود وضعیت کارت سفید در تاریخچه" : "White-card status missing in history"}</li>
              <li>${isFa ? "برای بررسی کسری کار باید دستی به تقویم مراجعه شود" : "Checking deficit requires manually opening the calendar"}</li>
            </ul>
          </div>
          <div class="cs-affinity-group">
            <h4>${isFa ? "قوانین مرخصی (Leave Terms)" : "Leave Terms"}</h4>
            <ul>
              <li>${isFa ? "پراکنده بودن قوانین و ضوابط در کانال‌های مختلف" : "Rules scattered across disconnected sources"}</li>
              <li>${isFa ? "ابهام در محدودیت ساعت ۸ تا ۱۷ برای ثبت/تأیید مرخصی" : "Unclear 8:00–17:00 leave approval window limit"}</li>
            </ul>
          </div>
        </div>

        <div class="cs-affinity-col">
          <div class="cs-affinity-col__head">${isFa ? "ماژول ۲ · رزرو غذا (Food Reservation)" : "Module 2 · Food Reservation"}</div>
          <div class="cs-affinity-group">
            <h4>${isFa ? "رزرو ناهار (Lunch Reservation)" : "Lunch Reservation"}</h4>
            <ul>
              <li>${isFa ? "وجود دکمه‌های اضافی و شلوغی صفحه" : "Extra unnecessary buttons cluttering the UI"}</li>
              <li>${isFa ? "عدم امکان رزرو یا انتقال غذا بعد از ساعت ۱۲ ظهر" : "No reservation or meal transfer allowed after 12:00 PM"}</li>
            </ul>
          </div>
          <div class="cs-affinity-group">
            <h4>${isFa ? "رزرو خودکار (Automatic Reservation)" : "Automatic Reservation"}</h4>
            <ul>
              <li>${isFa ? "گاهی فعال نمایش داده می‌شود اما عملاً غذا رزرو نشده است" : "Sometimes appears active yet fails to book lunch"}</li>
              <li>${isFa ? "فرایند تنظیم و فعال‌سازی پیچیده" : "Overly complex setup procedure"}</li>
              <li>${isFa ? "اضطراب و ترس کاربر از جا ماندن از یادآور رزرو" : "Anxiety over missing the reservation reminder"}</li>
            </ul>
          </div>
          <div class="cs-affinity-group">
            <h4>${isFa ? "غذای اضافه روز (Extra Food)" : "Extra Food for the Day"}</h4>
            <ul>
              <li>${isFa ? "نبود دکمه به‌روزرسانی (Refresh)" : "No refresh button to check live availability"}</li>
              <li>${isFa ? "نبود اکشن و اطلاعات شفاف درباره موجودی" : "No clear action or availability info"}</li>
              <li>${isFa ? "به‌دلیل پیچیدگی عملاً بدون استفاده مانده است" : "Largely unused due to workflow complexity"}</li>
            </ul>
          </div>
        </div>

        <div class="cs-affinity-col">
          <div class="cs-affinity-col__head">${isFa ? "ماژول ۳ · داشبورد (Dashboard)" : "Module 3 · Dashboard"}</div>
          <div class="cs-affinity-group">
            <h4>${isFa ? "تقویم (Calendar)" : "Calendar"}</h4>
            <ul>
              <li>${isFa ? "قرارگیری زیر خط اسکرول (Below the fold) و دیده‌نشدن" : "Hidden below the scroll fold"}</li>
              <li>${isFa ? "کارکردهای نامشخص و گنگ" : "Unclear functions and interactions"}</li>
            </ul>
          </div>
          <div class="cs-affinity-group">
            <h4>${isFa ? "نمودار (Chart)" : "Chart"}</h4>
            <ul>
              <li>${isFa ? "دیتای نمایش‌داده‌شده کاربردی و عملیاتی نیست" : "Displayed data is not actionable or useful"}</li>
              <li>${isFa ? "امکان برگشت و مشاهده ماه قبل وجود ندارد" : "Cannot navigate back to the previous month"}</li>
            </ul>
          </div>
          <div class="cs-affinity-group">
            <h4>${isFa ? "گزارش ماهانه (Monthly Report)" : "Monthly Report"}</h4>
            <ul>
              <li>${isFa ? "ساعات ورود و خروج روزانه در آن نمایش داده نمی‌شود" : "Daily check-in/out times are not shown"}</li>
              <li>${isFa ? "قابل کلیک بودن ترددهای ثبت‌نشده مشخص نیست" : "Clickability of unrecorded entry/exit is unclear"}</li>
              <li>${isFa ? "دکمه ثبت سریع مرخصی به چشم نمی‌آید" : "Quick leave request control is easily missed"}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- 07. 2 Complete User Personas -->
    <section class="overview-block cs-section">
      <h2>${isFa ? "۰۷ · پرسوناهای کامل کاربری (ایمان و مریم)" : "07 · Complete User Personas (Iman & Maryam)"}</h2>
      <div class="cs-compare-grid">
        <div class="cs-compare-card is-after">
          <span class="cs-compare-tag">${isFa ? "پرسونای ۱ · ایمان — ۳۲ ساله · متأهل · لیدر تیم · ۳.۵ سال سابقه" : "Persona 01 · Iman — Age 32 · Married · Team Leader · 3.5 yrs"}</span>
          <p class="cs-persona-sub">${isFa ? "کارشناسی ارشد مهندسی نرم‌افزار · ویژگی‌ها: پرمشغله، دقیق و سخت‌گیر، عجول، منطقی" : "M.S. Software Engineering · Traits: Free/Busy, Strict, Hasty, Rational"}</p>
          <h3>“${isFa ? "کاش قوانین و فرایندهای مربوط به مرخصی شفاف‌تر و ساده‌تر بود." : "I wish the rules and procedures related to leave were more transparent and simple."}”</h3>
          <ul>
            <li><strong>${isFa ? "نارضایتی‌ها (Disappointments):" : "Disappointments:"}</strong> ${isFa ? "نبود اطلاع‌رسانی اتمام سقف مرخصی، پیام‌های زیاد و شلوغ در RocketChat، سختی محاسبه مرخصی ترکیبی صبح و عصر، محدودیت ساعت ۸ تا ۱۷ برای تأیید مرخصی، نامشخص بودن دلیل رد درخواست." : "No notification when leave ends, noisy RocketChat messages, hard to calculate combined morning+evening leave, 8–17 approval window limit, hidden rejection reason."}</li>
            <li><strong>${isFa ? "نیازها (Needs):" : "Needs:"}</strong> ${isFa ? "شفافیت کامل وضعیت تأیید/رد، یک مرجع واحد برای قوانین سیستم، یادآور پایان ماه برای تأیید مرخصی‌های تیم و افزایش سرعت فرایند تأیید." : "Full transparency on approval/rejection status, one centralized rules hub, end-of-month reminder to approve team leaves, and faster sign-off."}</li>
          </ul>
        </div>
        <div class="cs-compare-card is-after">
          <span class="cs-compare-tag">${isFa ? "پرسونای ۲ · مریم — ۲۷ ساله · متأهل · کارمند · ۲ سال سابقه" : "Persona 02 · Maryam — Age 27 · Married · Employee · 2 yrs"}</span>
          <p class="cs-persona-sub">${isFa ? "کارشناسی ارشد مهندسی نرم‌افزار · کاربر روزانه رزرو ناهار و داشبورد" : "M.S. Software Engineering · Daily Lunch Reservation & Dashboard User"}</p>
          <h3>“${isFa ? "کاش خیالم راحت بود که هر روز در شرکت غذای باکیفیت و رزروشده دارم." : "I wish I could feel at ease that every day in the company, I have high-quality reserved food."}”</h3>
          <ul>
            <li><strong>${isFa ? "نارضایتی‌ها (Disappointments):" : "Disappointments:"}</strong> ${isFa ? "مراجعه مکرر به صفحه برای اطمینان از رزرو غذای امروز، شفاف نبودن سازوکار رزرو خودکار، محدودیت رزرو یا انتقال غذا بعد از ساعت ۱۲ ظهر، نبود امکان ثبت بازخورد درباره افت کیفیت/حجم غذا." : "Repeatedly checking the page due to booking uncertainty, opaque auto-reservation logic, no reserve/transfer after 12:00 PM, no channel to report food quality/portion decline."}</li>
            <li><strong>${isFa ? "نیازها (Needs):" : "Needs:"}</strong> ${isFa ? "شفافیت کامل در وضعیت رزرو خودکار، مشاهده دقیق برنامه غذایی هفته آینده، صف شفاف برای غذای اضافه روز و تجربه رزرو بی‌دغدغه." : "Full clarity on auto-booking status, clear view of next week's reserved meals, fair queue for today's extra food, and worry-free booking."}</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 08. Full Empathy Maps (Says / Thinks / Does / Feels) -->
    <section class="overview-block cs-section">
      <h2>${isFa ? "۰۸ · نقشه همدلی (Empathy Maps — ایمان و مریم)" : "08 · Empathy Maps (Says · Thinks · Does · Feels)"}</h2>
      <div class="cs-compare-grid">
        <div class="cs-empathy-card">
          <div class="cs-empathy-card__head">${isFa ? "نقشه همدلی · ایمان (لیدر تیم)" : "Empathy Map · Iman (Team Leader)"}</div>
          <div class="cs-empathy-quads">
            <div><strong>${isFa ? "می‌گوید (Says)" : "Says"}</strong><p>${isFa ? "کاش نسخه موبایل هم داشت؛ حجم پیام‌های RocketChat برای تأییدها خیلی زیاد و آزاردهنده است." : "Wishes for mobile access; RocketChat notification overload makes tracking requests frustrating."}</p></div>
            <div><strong>${isFa ? "فکر می‌کند (Thinks)" : "Thinks"}</strong><p>${isFa ? "اگر آخر ماه یادم برود مرخصی بچه‌ها را تأیید کنم در حقوقشان مشکل می‌خورد؛ قوانین کجا نوشته شده؟" : "Worries about missing team leave approvals before month-end payroll; wonders where the exact rules live."}</p></div>
            <div><strong>${isFa ? "انجام می‌دهد (Does)" : "Does"}</strong><p>${isFa ? "بعضی پیگیری‌ها را تفویض می‌کند، مدام بین RocketChat و پنل جابه‌جا می‌شود و دستی ساعت صبح و عصر را جمع می‌زند." : "Delegates follow-ups, switches back and forth between RocketChat and the portal, manually sums morning/evening leave."}</p></div>
            <div><strong>${isFa ? "احساس می‌کند (Feels)" : "Feels"}</strong><p>${isFa ? "اضطراب از تأخیر در تأییدها و کلافگی از قوانین پراکنده و محدودیت ساعت ۸ تا ۱۷." : "Anxious about being late on approvals; frustrated by scattered policies and the strict 8–17 window."}</p></div>
          </div>
        </div>
        <div class="cs-empathy-card">
          <div class="cs-empathy-card__head">${isFa ? "نقشه همدلی · مریم (کارمند)" : "Empathy Map · Maryam (Employee)"}</div>
          <div class="cs-empathy-quads">
            <div><strong>${isFa ? "می‌گوید (Says)" : "Says"}</strong><p>${isFa ? "کیفیت و حجم بعضی غذاها افت کرده؛ باز هم یادم رفت برای فردا غذا رزرو کنم!" : "Food quality and portion size have dropped; complains about forgetting next-day lunch reservations."}</p></div>
            <div><strong>${isFa ? "فکر می‌کند (Thinks)" : "Thinks"}</strong><p>${isFa ? "مطمئن نیستم رزرو خودکار واقعاً برای امروز غذا ثبت کرده یا نه؛ نکند بعد از ساعت ۱۲ بدون ناهار بمانم." : "Doubts whether auto-reservation actually booked today's meal; fears being stuck without lunch after 12:00 PM."}</p></div>
            <div><strong>${isFa ? "انجام می‌دهد (Does)" : "Does"}</strong><p>${isFa ? "بارها صفحه را Refresh می‌کند تا ببیند غذای اضافه موجود شده یا نه و دستی وضعیت رزرو را چک می‌کند." : "Refreshes the extra-food page repeatedly and manually double-checks reservation status."}</p></div>
            <div><strong>${isFa ? "احساس می‌کند (Feels)" : "Feels"}</strong><p>${isFa ? "بی‌اطمینانی نسبت به رزرو خودکار و استرس از دست دادن ناهار یا انتقال آن." : "Uncertain about auto-booking reliability and stressed about missing or failing to transfer a meal."}</p></div>
          </div>
        </div>
      </div>
    </section>

    <!-- 09. 5-Stage User Journey Maps -->
    <section class="overview-block cs-section">
      <h2>${isFa ? "۰۹ · نقشه سفر ۵ مرحله‌ای کاربر (Journey Maps & Opportunities)" : "09 · 5-Stage User Journey Maps (Initiation → Resolution)"}</h2>
      <p style="color:var(--ink-muted);margin-bottom:16px;font-size:0.9rem;">
        ${isFa ? "هر دو نقشه سفر در ۵ مرحله <strong>شروع (Initiation) ← بررسی (Checking) ← رد/خطا (Rejection) ← آزمایش/تلاش مجدد (Testing) ← حل مسئله (Resolution)</strong> تحلیل شدند:" : "Both personas were mapped across 5 stages: <strong>Initiation → Checking → Rejection → Testing → Resolution</strong>:"}
      </p>
      <div class="cs-compare-grid">
        <div class="cs-compare-card is-after">
          <span class="cs-compare-tag">${isFa ? "سفر ۱ · ایمان (تأیید مرخصی و دلیل پنهان رد درخواست)" : "Journey 01 · Iman (Leave Approval & Hidden Rejection Reason)"}</span>
          <ul>
            <li><strong>${isFa ? "نقاط تماس (Touchpoints):" : "Touchpoints:"}</strong> ${isFa ? "پنل اداری، پیام‌های RocketChat، فرم ثبت/تأیید مرخصی، تاریخچه مرخصی." : "Admin portal, RocketChat alerts, Leave approval form, Leave history."}</li>
            <li><strong>${isFa ? "نقاط درد (Painpoints):" : "Painpoints:"}</strong> ${isFa ? "نبود دلیل مشخص هنگام رد شدن مرخصی، تفکیک‌نشدن اعلان‌ها، محدودیت ساعت ۸ تا ۱۷ و نبود دید یکپارچه از مرخصی تیم." : "Hidden rejection reason, uncategorized notifications, strict 8–17 limit, no unified view of team leaves."}</li>
            <li><strong>${isFa ? "فرصت‌های طراحی (Opportunities):" : "Design Opportunities:"}</strong> ${isFa ? "شمارنده و اعلان تأخیر، اعلان‌های دسته‌بندی‌شده داخل سیستم، محاسبه خودکار مرخصی صبح+عصر، نمایش مرخصی اعضای تیم برای سرپرست، ثبت یادداشت دلیل رد توسط ادمین، و تمدید بازه ۸ تا ۱۷ به اندازه ۱ ساعت." : "Delay counter & alerts, in-system categorized notifications, auto-calculate morning+evening leave, visible team leaves for supervisors, admin rejection notes, and extending the 8–17 window by 1 hour."}</li>
          </ul>
        </div>
        <div class="cs-compare-card is-after">
          <span class="cs-compare-tag">${isFa ? "سفر ۲ · مریم (جا ماندن از رزرو ناهار و ابهام رزرو خودکار)" : "Journey 02 · Maryam (Missed Lunch & Opaque Auto-Booking)"}</span>
          <ul>
            <li><strong>${isFa ? "نقاط تماس (Touchpoints):" : "Touchpoints:"}</strong> ${isFa ? "صفحه رزرو ناهار، تنظیمات رزرو خودکار، صفحه غذای اضافه روز، یادآورهای RocketChat." : "Lunch reservation screen, Auto-booking settings, Extra food page, RocketChat reminders."}</li>
            <li><strong>${isFa ? "نقاط درد (Painpoints):" : "Painpoints:"}</strong> ${isFa ? "نامشخص بودن وضعیت واقعی رزرو خودکار، قفل شدن انتقال غذا بعد از ساعت ۱۲، نبود صف عادلانه برای غذای اضافه و نبود بازخورد کیفیت." : "Uncertain auto-booking status, rigid 12:00 PM transfer lock, no fair queue for extra food, no quality feedback."}</li>
            <li><strong>${isFa ? "فرصت‌های طراحی (Opportunities):" : "Design Opportunities:"}</strong> ${isFa ? "انعطاف در قانون انتقال بعد از ساعت ۱۲، ارائه گزینه‌های چند رستورانی + بخش ثبت بازخورد کیفیت، سیستم صف برای غذای اضافه روز، اعلان هم‌زمان داخل اپ + RocketChat، و نمایش غذاهای رزروشده هفته آینده." : "Relax 12:00 PM transfer rule, multi-restaurant options + feedback section, fair queue for today's extra food, dual in-app + RocketChat alerts, and clear display of next week's reserved dishes."}</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 10. Full Quantitative Card Sorting Matrix (16 Items + 11 Suggestions) -->
    <section class="overview-block cs-section">
      <h2>${isFa ? "۱۰ · نتایج کامل Card Sorting (تمام ۱۶ آیتم داشبورد + ۱۱ پیشنهاد کاربران)" : "10 · Full Quantitative Card Sorting Matrix (All 16 Items + 11 User Suggestions)"}</h2>
      <div class="cs-compare-grid">
        <div class="cs-compare-card is-after">
          <span class="cs-compare-tag">${isFa ? "اولویت اول (۸ آیتم حیاتی بالای داشبورد)" : "1st Priority (8 Core Above-the-Fold Items)"}</span>
          ${renderBarList(cardSortItems.p1, "primary")}
        </div>
        <div class="cs-compare-card is-after">
          <span class="cs-compare-tag">${isFa ? "اولویت دوم، سوم و چهارم (۸ آیتم تکمیلی)" : "2nd, 3rd & 4th Priority (8 Secondary Items)"}</span>
          <div class="cs-sub-tier-label">${isFa ? "اولویت دوم (2nd Priority)" : "2nd Priority"}</div>
          ${renderBarList(cardSortItems.p2, "teal")}
          <div class="cs-sub-tier-label">${isFa ? "اولویت سوم (3rd Priority)" : "3rd Priority"}</div>
          ${renderBarList(cardSortItems.p3, "teal")}
          <div class="cs-sub-tier-label">${isFa ? "اولویت چهارم (4th Priority)" : "4th Priority"}</div>
          ${renderBarList(cardSortItems.p4, "muted")}
        </div>
      </div>
      <div class="cs-suggestions-box">
        <div class="cs-suggestions-box__title">${isFa ? "۱۱ پیشنهاد جدید کاربران برای داشبورد (User Suggestions):" : "All 11 User Suggestions for the Dashboard:"}</div>
        <div class="cs-chip-list">
          ${userSuggestions.map((s) => `<span class="cs-chip">${s}</span>`).join("")}
        </div>
      </div>
    </section>

    <!-- 11. Complete Site Map (12 Modules) & User Flow -->
    <section class="overview-block cs-section">
      <h2>${isFa ? "۱۱ · نقشه سایت کامل (۱۲ ماژول اصلی) و فلو کاربری مرخصی" : "11 · Complete Site Map (12 Top-Level Modules) & Leave User Flow"}</h2>
      <div class="cs-sitemap-grid">
        ${siteMapModules
          .map(
            (m) => `
          <div class="cs-sitemap-card">
            <h4>${m.name}</h4>
            <ul>${m.items.map((it) => `<li>${it}</li>`).join("")}</ul>
          </div>
        `
          )
          .join("")}
      </div>
      <div class="cs-scope-callout" style="margin-top:18px;">
        <strong>${isFa ? "خلاصه مسیر فلو کاربری مرخصی (User Flow):" : "Leave Request User Flow Summary:"}</strong>
        <span>${isFa ? "ورود (Login) ← داشبورد / منو ← بخش مرخصی (مانده مرخصی · تاریخچه مرخصی با فیلترها · ثبت درخواست مرخصی) ← انتخاب مرخصی پیشنهادی یا ثبت دستی تاریخ و ساعت ← بررسی کفایت مانده مرخصی ← ارسال برای تأیید سرپرست ← تأیید (Approved) یا رد به همراه دلیل شفاف (Denied)." : "Login → Dashboard / Menu → Leave (Remaining Leave · Leave History + Filters · Leave Request) → Recommended Leave or Manual Time & Date → Sufficient Balance Check → Supervisor Approval → Approved / Denied with explicit reason."}</span>
      </div>
    </section>
  `;
}

function renderRichCaseStudy(data, project, content, unlockedKey = "") {
  const isFa = content.lang === "fa";
  const prefix = `/${content.lang}`;

  const metaHtml = (data.meta || [])
    .map(
      (m) => `
      <div class="cs-meta-card">
        <span class="cs-meta-card__label">${escapeHtml(m.label)}</span>
        <strong class="cs-meta-card__val">${escapeHtml(m.value)}</strong>
      </div>
    `
    )
    .join("");

  const sectionsHtml = (data.sections || [])
    .map(
      (sec) => `
      <section class="overview-block cs-section">
        <h2>${escapeHtml(sec.heading)}</h2>
        ${(sec.paragraphs || []).map((p) => `<p style="margin-bottom:12px;">${escapeHtml(p)}</p>`).join("")}
        ${sec.bullets?.length ? `<ul>${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : ""}
      </section>
    `
    )
    .join("");

  const tableHtml = data.heuristicTable?.length
    ? `
      <section class="overview-block cs-section">
        <h2>${isFa ? "جدول یافته‌ها و راهکارهای ارزیابی هیوریستیک" : "Nielsen Heuristic Findings & Actionable Fixes"}</h2>
        <div class="cs-table-wrap">
          <table class="cs-table">
            <thead>
              <tr>
                <th>${isFa ? "شاخص ارزیابی" : "Heuristic Principle"}</th>
                <th>${isFa ? "شدت" : "Severity"}</th>
                <th>${isFa ? "مشکلات شناسایی‌شده" : "Identified Issues"}</th>
                <th>${isFa ? "راهکار پیشنهادی" : "Recommended Solution"}</th>
              </tr>
            </thead>
            <tbody>
              ${data.heuristicTable
                .map(
                  (r) => `
                <tr>
                  <td><strong>${escapeHtml(r.principle)}</strong></td>
                  <td><span class="cs-sev ${r.severity.startsWith("3") || r.severity.startsWith("۳") ? "is-high" : "is-med"}">${escapeHtml(r.severity)}</span></td>
                  <td>${escapeHtml(r.issues)}</td>
                  <td>${escapeHtml(r.solutions)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </section>
    `
    : "";

  const galleryHtml = data.gallery?.length
    ? `
      <section class="overview-block cs-section">
        <h2>${escapeHtml(data.galleryTitle || (isFa ? "تصاویر و مستندات" : "Visual Artifacts"))}</h2>
        <div class="cs-gallery">
          ${data.gallery
            .map(
              (g) => `
            <figure class="cs-gallery__item" data-cs-src="${g.src}" data-cs-label="${escapeHtml(g.label)}">
              <img src="${g.src}" alt="${escapeHtml(g.label)}" loading="lazy" decoding="async" />
              <figcaption>${escapeHtml(g.label)}</figcaption>
            </figure>
          `
            )
            .join("")}
        </div>
      </section>
    `
    : "";

  const figmaCtaUrl = data.fullFigmaUrl
    ? `${data.fullFigmaUrl}${unlockedKey ? `?key=${encodeURIComponent(unlockedKey)}` : ""}`
    : "";

  return `
    <div class="container cs-article" style="padding-block:48px 80px;">
      <a class="back-link" href="${prefix}/work/${project.slug}/">
        <span aria-hidden="true">${backDirArrow(content.lang)}</span>
        <span>${content.caseStudyPage.backToOverview}</span>
      </a>

      <div class="pill pill--blue" style="margin-bottom:16px;">
        ${ICON_UNLOCK}<span>${isFa ? "دسترسی تأیید شد" : "Access Unlocked"}</span>
      </div>

      <h1 class="section-title" style="max-width:860px;">${escapeHtml(data.title || project[content.lang].title)}</h1>
      ${data.subtitle ? `<p class="section-desc" style="max-width:780px;margin-bottom:28px;">${escapeHtml(data.subtitle)}</p>` : ""}

      ${
        figmaCtaUrl
          ? `
        <div class="cs-figma-banner">
          <div>
            <strong>${isFa ? "نمای تمام‌صفحه فایل فیگما (۲۴ اسکرین کامل)" : "Full-View Interactive Figma Board (24 Screens)"}</strong>
            <p>${isFa ? "تمام ۲۴ صفحه بازی را با قابلیت زوم و پیمایش آزاد روی بوم فیگما ببینید." : "Explore all 24 full game screens with interactive zoom, drag-panning, and section navigation."}</p>
          </div>
          <a class="btn btn--primary" href="${figmaCtaUrl}">
            ${isFa ? "ورود به Full View فیگما ←" : "Open Full Figma View →"}
          </a>
        </div>
      `
          : ""
      }

      ${metaHtml ? `<div class="cs-meta-grid">${metaHtml}</div>` : ""}
      <div class="overview-content">${data.signalVisualBlocks ? renderSignalVisualBlocks(isFa) : ""}${data.partHrVisualBlocks ? renderPartHrVisualBlocks(isFa) : ""}${sectionsHtml}${tableHtml}${galleryHtml}</div>

      <div class="ff-lightbox" id="cs-lightbox" hidden>
        <div class="ff-lightbox__backdrop" id="cs-lb-close"></div>
        <div class="ff-lightbox__dialog">
          <div class="ff-lightbox__bar">
            <span id="cs-lb-label"></span>
            <button type="button" class="ff-ctrl-btn" id="cs-lb-x" aria-label="Close">✕</button>
          </div>
          <img id="cs-lb-img" src="" alt="" />
        </div>
      </div>
    </div>
  `;
}

function bindCaseStudyLightbox() {
  const lb = document.getElementById("cs-lightbox");
  const lbImg = document.getElementById("cs-lb-img");
  const lbLabel = document.getElementById("cs-lb-label");
  if (!lb || !lbImg || !lbLabel) return;

  const close = () => {
    lb.hidden = true;
  };
  document.getElementById("cs-lb-close")?.addEventListener("click", close);
  document.getElementById("cs-lb-x")?.addEventListener("click", close);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });

  document.querySelectorAll("[data-cs-src]").forEach((el) => {
    el.addEventListener("click", () => {
      lbImg.src = el.getAttribute("data-cs-src") || "";
      lbLabel.textContent = el.getAttribute("data-cs-label") || "";
      lb.hidden = false;
    });
  });
}

export function renderCaseStudyPage(content, slug) {
  const project = getProjectBySlug(slug);
  const prefix = `/${content.lang}`;
  const isFa = content.lang === "fa";

  if (!project) {
    return `
      <section class="section">
        <div class="container container--narrow">
          <h1 class="section-title">${isFa ? "کیس‌استادی پیدا نشد" : "Case study not found"}</h1>
          <a class="btn btn--secondary" href="${prefix}/work/">${content.overviewPage.backToWork}</a>
        </div>
      </section>
    `;
  }

  const data = project[content.lang];

  return `
    <section class="container" id="case-study-root">
      <div class="gate-card ff-gate-card">
        <a class="back-link" href="${prefix}/work/${project.slug}/" style="margin-bottom:18px;">
          <span aria-hidden="true">${backDirArrow(content.lang)}</span>
          <span>${content.caseStudyPage.backToOverview}</span>
        </a>

        <div class="gate-icon" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <rect x="5" y="11" width="14" height="9" rx="2.5" stroke="currentColor" stroke-width="1.8"/>
            <path d="M8.5 11V8C8.5 6.067 10.067 4.5 12 4.5C13.933 4.5 15.5 6.067 15.5 8V11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
          </svg>
        </div>

        <div class="eyebrow" style="margin-bottom:8px;">${content.caseStudyPage.eyebrow}</div>
        <h1 style="font-size:1.55rem;font-weight:700;line-height:1.25;margin-bottom:10px;">
          ${content.caseStudyPage.titlePrefix}${data.title}
        </h1>
        <p style="color:var(--ink-muted);font-size:var(--text-sm);margin-bottom:20px;">
          ${
            isFa
              ? "برای مشاهده این کیس‌استادی می‌توانید رمز دسترسی را وارد کنید یا ایمیل خود را ثبت کنید تا پس از تأیید، لینک اختصاصی برایتان ارسال شود."
              : "Enter your access password to unlock this case study, or submit your email to request approval and receive a private access link."
          }
        </p>

        <div class="ff-gate-tabs" role="tablist">
          <button type="button" class="ff-gate-tab is-active" data-cs-tab="unlock">
            ${isFa ? "ورود با رمز دسترسی" : "Enter Access Code"}
          </button>
          <button type="button" class="ff-gate-tab" data-cs-tab="request">
            ${isFa ? "درخواست دسترسی با ایمیل" : "Request Access via Email"}
          </button>
        </div>

        <!-- Panel 1: Unlock with Password / Access Code -->
        <form class="gate-form" id="case-study-gate-form" data-cs-panel="unlock" novalidate>
          <label class="sr-only" for="case-study-password">${content.caseStudyPage.inputPlaceholder}</label>
          <input
            id="case-study-password"
            class="gate-input"
            type="password"
            dir="ltr"
            autocomplete="off"
            placeholder="${content.caseStudyPage.inputPlaceholder}"
            required
          />
          <div id="gate-status" class="gate-status" role="alert"></div>
          <button type="submit" class="btn btn--primary" style="width:100%;">
            ${content.caseStudyPage.unlockBtn}
          </button>
        </form>

        <!-- Panel 2: Request Access via Email -> Telegram Approval + Email -->
        <form class="gate-form" id="case-study-request-form" data-cs-panel="request" hidden novalidate>
          <div class="ff-field">
            <label for="cs-req-name">${isFa ? "نام و نام خانوادگی" : "Your Name"}</label>
            <input id="cs-req-name" class="gate-input" type="text" placeholder="${isFa ? "مثلاً سارا کریمی" : "e.g. Sara Karimi"}" required />
          </div>
          <div class="ff-field">
            <label for="cs-req-email">${isFa ? "ایمیل (برای ارسال لینک تأیید)" : "Email (to receive your unlock link)"}</label>
            <input id="cs-req-email" class="gate-input" type="email" dir="ltr" placeholder="you@company.com" required />
          </div>
          <div class="ff-field">
            <label for="cs-req-note">${isFa ? "سمت یا توضیح کوتاه (اختیاری)" : "Role / Company (optional)"}</label>
            <input id="cs-req-note" class="gate-input" type="text" placeholder="${isFa ? "مثلاً مدیر محصول در ..." : "e.g. Design Manager at ..."}" />
          </div>
          <div id="cs-req-status" class="gate-status" role="alert"></div>
          <button type="submit" class="btn btn--primary" id="cs-req-submit" style="width:100%;">
            ${isFa ? "ثبت درخواست دسترسی" : "Send Access Request"}
          </button>
        </form>

        <p style="margin-top:22px;padding-top:16px;border-top:1px solid var(--border);font-size:var(--text-caption);color:var(--ink-subtle);">
          ${content.caseStudyPage.securityNote}
        </p>
      </div>
    </section>
  `;
}

export async function initCaseStudyPage(content, slug) {
  const form = document.getElementById("case-study-gate-form");
  const input = document.getElementById("case-study-password");
  const statusEl = document.getElementById("gate-status");
  const root = document.getElementById("case-study-root");
  const project = getProjectBySlug(slug);
  const isFa = content.lang === "fa";

  if (!form || !input || !statusEl || !root || !project) return;

  const storageKey = `cs_unlocked_${project.slug}`;
  const richData = getRichCaseStudyData(project.slug, content.lang);

  const showUnlockedRich = (keyUsed = "") => {
    const fallbackData = richData || {
      title: project[content.lang].title,
      subtitle: project[content.lang].shortDesc,
      sections: [
        { heading: isFa ? "صورت مسئله" : "Problem", paragraphs: [project[content.lang].problem] },
        { heading: isFa ? "اقدامات کلیدی" : "Key Contributions", bullets: project[content.lang].contributions },
        { heading: isFa ? "نتایج و دستاوردها" : "Outcomes", bullets: project[content.lang].outcomes },
      ],
    };
    root.innerHTML = renderRichCaseStudy(fallbackData, project, content, keyUsed);
    bindCaseStudyLightbox();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // 1. Auto-unlock via ?key=... link (from approval email) or active session
  const urlKey = new URLSearchParams(window.location.search).get("key");
  if (urlKey) {
    const h = await sha256Hex(urlKey);
    if (h === PORTAL_ACCESS_HASH) {
      sessionStorage.setItem(storageKey, urlKey);
      showUnlockedRich(urlKey);
      return;
    }
  }
  const savedKey = sessionStorage.getItem(storageKey);
  if (savedKey) {
    showUnlockedRich(savedKey);
    return;
  }

  // Tab toggle
  root.querySelectorAll("[data-cs-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-cs-tab");
      root.querySelectorAll("[data-cs-tab]").forEach((b) => b.classList.toggle("is-active", b === btn));
      root.querySelectorAll("[data-cs-panel]").forEach((p) => {
        p.hidden = p.getAttribute("data-cs-panel") !== target;
      });
    });
  });

  const setStatus = (type, message) => {
    statusEl.className = `gate-status is-${type}`;
    statusEl.textContent = message;
  };

  // 2. Password / Access Code Unlock Form
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const password = input.value.trim();
    if (!password) {
      setStatus("error", content.caseStudyPage.emptyError);
      return;
    }

    // Check SHA-256 portal access code first (works for Gol ya Pooch, Signal, Merat & all projects)
    const h = await sha256Hex(password);
    if (h === PORTAL_ACCESS_HASH) {
      sessionStorage.setItem(storageKey, password);
      trackEvent("case_study_unlock_attempt", { slug: project.slug, status: "success" });
      showUnlockedRich(password);
      return;
    }

    // Also support existing AES-256 encrypted JSON bundles
    try {
      const response = await fetch(`/src/data/encrypted-case-studies/${project.slug}.json`, {
        cache: "no-store",
      });
      if (!response.ok) {
        setStatus("error", content.caseStudyPage.wrongPasswordError);
        return;
      }

      const bundle = await response.json();
      if (!bundle || !bundle.ciphertext) {
        setStatus("error", content.caseStudyPage.wrongPasswordError);
        return;
      }

      const decrypted = await decryptCaseStudyPayload(bundle, password);
      trackEvent("case_study_unlock_attempt", { slug: project.slug, status: "success" });
      const merged = richData
        ? { ...richData, sections: [...(decrypted.sections || []), ...(richData.sections || [])] }
        : decrypted;
      root.innerHTML = renderRichCaseStudy(merged, project, content, "");
      bindCaseStudyLightbox();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (_) {
      trackEvent("case_study_unlock_attempt", { slug: project.slug, status: "failed" });
      setStatus("error", content.caseStudyPage.wrongPasswordError);
    }
  });

  // 3. Request Access via Email Form -> Cloudflare Worker (Telegram notification + approval email)
  const reqForm = document.getElementById("case-study-request-form");
  const reqStatus = document.getElementById("cs-req-status");
  const reqBtn = document.getElementById("cs-req-submit");

  reqForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("cs-req-name")?.value.trim() || "";
    const email = document.getElementById("cs-req-email")?.value.trim() || "";
    const note = document.getElementById("cs-req-note")?.value.trim() || "";

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (reqStatus) {
        reqStatus.className = "gate-status is-error";
        reqStatus.textContent = isFa ? "لطفاً نام و یک ایمیل معتبر وارد کنید." : "Please enter your name and a valid email address.";
      }
      return;
    }

    if (reqBtn) reqBtn.disabled = true;
    try {
      let ok = false;
      try {
        const res = await fetch(`${SITE_CONFIG.WORKER_URL}/api/figma-access-request`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            slug: project.slug,
            projectTitle: `${project.en.title} (Case Study)`,
            name,
            email,
            note,
            lang: content.lang,
          }),
        });
        if (res.ok) ok = true;
      } catch (_) {}

      if (!ok) {
        const fb = await fetch(`${SITE_CONFIG.WORKER_URL}/api/send`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sessionId: `af_cs_${Date.now().toString(36)}`,
            sender: `${name} (${email})`,
            page: window.location.pathname,
            text:
              `🔐 درخواست دسترسی کیس‌استادی: ${project.en.title}\n` +
              `نام: ${name}\n` +
              `ایمیل: ${email}\n` +
              (note ? `توضیح: ${note}\n` : "") +
              `زبان: ${content.lang.toUpperCase()}\n\n` +
              `لینک مستقیم پس از تأیید:\n` +
              `https://alirezafarshchi.ir/${content.lang}/case-study/${project.slug}/?key=YOUR_ACCESS_CODE`,
          }),
        });
        ok = fb.ok;
      }

      if (ok) {
        if (reqStatus) {
          reqStatus.className = "gate-status is-success";
          reqStatus.textContent = isFa
            ? "درخواست شما ثبت شد! پس از تأیید علیرضا، لینک اختصاصی به ایمیلتان ارسال می‌شود."
            : "Request submitted! Once approved by Alireza, your private access link will be emailed to you.";
        }
        reqForm.reset();
        trackEvent("case_study_access_requested", { slug: project.slug, lang: content.lang });
      } else {
        throw new Error("FAILED");
      }
    } catch (_) {
      if (reqStatus) {
        reqStatus.className = "gate-status is-error";
        reqStatus.textContent = isFa
          ? "ارسال با خطا مواجه شد. لطفاً دوباره تلاش کنید یا به farshchi78@gmail.com ایمیل بزنید."
          : "Could not send right now. Please try again or email farshchi78@gmail.com.";
      }
    } finally {
      if (reqBtn) reqBtn.disabled = false;
    }
  });
}
