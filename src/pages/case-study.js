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

import { getProjectBySlug } from "../data/projects.js?v=20261213-1630";
import { SITE_CONFIG } from "../config.js?v=20261213-1630";
import { decryptCaseStudyPayload } from "../lib/crypto-gate.js?v=20261213-1630";
import { ICON_UNLOCK, backDirArrow } from "../components/icons.js?v=20261213-1630";
import { trackEvent } from "../lib/analytics.js?v=20261213-1630";

const ASSET_V = "20261213-1630";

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
      title: isFa ? "کیس‌استادی سیستم اتوماسیون اداری و منابع انسانی پارت (نورپیما)" : "Part Employee Administration System (Noorpeyma) — UX Research & Redesign",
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
      galleryTitle: isFa ? "وایرفریم‌ها و طراحی نهایی رابط کاربری (برای بزرگ‌نمایی کلیک کنید)" : "Wireframes & Final Desktop UI Showcase (Click to Zoom)",
      gallery: [
        { label: "01 / Part Employee Administration System — Overview UI", src: `/assets/case-studies/part-crm-hr/01-hero-ui.jpg?v=${ASSET_V}` },
        { label: "02 / Wireframes & Information Architecture Flows", src: `/assets/case-studies/part-crm-hr/02-wireframes.jpg?v=${ASSET_V}` },
        { label: "03 / Final High-Fidelity Desktop UI (Dashboard, Food & Leave)", src: `/assets/case-studies/part-crm-hr/03-final-ui.jpg?v=${ASSET_V}` },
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
  return `
    <!-- 1. Overview & 4 Goals -->
    <section class="overview-block cs-section">
      <h2>${isFa ? "۰۱ · معرفی محصول و ۴ هدف اصلی بازطراحی" : "01 · Product Context & 4 Core Goals"}</h2>
      <p style="color:var(--ink-muted);margin-bottom:18px;line-height:1.75;">
        ${
          isFa
            ? "سامانه اتوماسیون اداری و منابع انسانی گروه نرم‌افزاری پارت (راه‌اندازی‌شده از سال ۱۳۹۷) برای مدیریت روزمره همکاران و مدیران شامل رزرو ناهار، ثبت ورود و خروج، درخواست مرخصی، و رزرو اتاق جلسات و اتاق بازی طراحی شده است. برای تمرکز حداکثری پژوهش، سه بخش پرکاربرد یعنی **رزرو غذا، درخواست مرخصی و داشبورد** انتخاب شدند."
            : "Implemented in 2018 at Part Software Group, the Employee Administration System powers daily workflows for employees and managers — lunch reservations, check-in/out tracking, leave requests, and meeting/game room booking. To focus research depth, we scoped to the 3 highest-usage modules: **Food Reservation, Leave Requests, and Dashboard**."
        }
      </p>
      <div class="cs-pillars">
        <div class="cs-pillar">
          <span class="cs-pillar__num">01</span>
          <h3>${isFa ? "بهینه‌سازی فلو کاربری" : "Optimizing User Flow"}</h3>
          <p>${isFa ? "بهبود فلوهای کلیدی در بخش‌های «رزرو ناهار» و «درخواست مرخصی»." : "Streamlining end-to-end flows in the Lunch Reservation and Leave Request modules."}</p>
        </div>
        <div class="cs-pillar">
          <span class="cs-pillar__num">02</span>
          <h3>${isFa ? "شناسایی نقاط درد (Pain Points)" : "Identifying Pain Points"}</h3>
          <p>${isFa ? "کشف نقاط اصطکاک و سردرگمی کاربران برای روان‌تر کردن فرایندهای اداری." : "Uncovering user frustration points to simplify daily administrative tasks."}</p>
        </div>
        <div class="cs-pillar">
          <span class="cs-pillar__num">03</span>
          <h3>${isFa ? "بهبود معماری اطلاعات (IA)" : "Improving Information Architecture"}</h3>
          <p>${isFa ? "بازنگری چیدمان و اولویت‌بندی اطلاعات برای ارتقای کاربردپذیری کل سیستم." : "Refining dashboard & menu hierarchy to optimize scannability and usability."}</p>
        </div>
        <div class="cs-pillar">
          <span class="cs-pillar__num">04</span>
          <h3>${isFa ? "رفع باگ‌های رفتاری" : "Fixing Behavioral Bugs"}</h3>
          <p>${isFa ? "بررسی و برطرف کردن باگ‌های عملکردی در بخش‌های حساس رزرو غذا و تردد." : "Investigating and resolving functional edge-case bugs across reservations and check-in/out."}</p>
        </div>
      </div>
    </section>

    <!-- 2. 3 Core Problems & Research Methods -->
    <section class="overview-block cs-section">
      <h2>${isFa ? "۰۲ · مسائل کشف‌شده و فرایند ۵ هفته‌ای پژوهش" : "02 · Core Problems & 5-Week Research Process"}</h2>
      <div class="cs-compare-grid" style="margin-bottom:20px;">
        <div class="cs-compare-card is-before">
          <span class="cs-compare-tag">${isFa ? "۳ چالش اصلی قبل از پژوهش" : "3 Core Problems Identified"}</span>
          <ul>
            <li><strong>${isFa ? "مستندسازی ناکافی:" : "Insufficient Documentation:"}</strong> ${isFa ? "نبود مستندات دقیق باعث کندی توسعه و تصمیم‌گیری محصول شده بود." : "Inadequate documentation hindered structured product iteration."}</li>
            <li><strong>${isFa ? "کمبود دیتای پژوهشی:" : "Lack of Research Data:"}</strong> ${isFa ? "طراحی فیچرهای جدید بدون بازخورد سیستماتیک از کارمندان و مدیران انجام می‌شد." : "New features shipped without systematic feedback from employees and managers."}</li>
            <li><strong>${isFa ? "باگ‌های عملکردی:" : "Functional Bugs:"}</strong> ${isFa ? "خطاهای رفتاری در بخش‌های حساس مانند رزرو غذا و ثبت ورود/خروج." : "Behavioral bugs in high-frequency flows like lunch reservations and attendance."}</li>
          </ul>
        </div>
        <div class="cs-compare-card is-after">
          <span class="cs-compare-tag">${isFa ? "۴ متد پژوهش در ۵ هفته (Empathize → Test)" : "4 Research Methods Across 5 Weeks"}</span>
          <ul>
            <li><strong>${isFa ? "هفته ۱ تا ۳ — نظرسنجی (Survey):" : "Weeks 1–3 — Survey:"}</strong> ${isFa ? "آماده‌سازی، اجرا و تحلیل کمی دغدغه‌های کل شرکت." : "Preparation, rollout, and quantitative analysis across employees."}</li>
            <li><strong>${isFa ? "هفته ۲ تا ۴ — ارزیابی هیوریستیک:" : "Weeks 2–4 — Heuristic Evaluation:"}</strong> ${isFa ? "ممیزی تخصصی صفحات کلیدی بر اساس اصول کاربردپذیری." : "Expert usability audit of core administrative screens."}</li>
            <li><strong>${isFa ? "هفته ۱ تا ۴ — ۱۵ مصاحبه عمیق:" : "Weeks 1–4 — 15 User Interviews:"}</strong> ${isFa ? "مصاحبه با ۱۵ همکار با سابقه و سطوح دسترسی متفاوت." : "In-depth interviews across varied tenures and access roles."}</li>
            <li><strong>${isFa ? "هفته ۳ و ۴ — Card Sorting:" : "Weeks 3–4 — Card Sorting:"}</strong> ${isFa ? "اولویت‌بندی اطلاعات داشبورد بر اساس مدل ذهنی کاربران." : "Empirical prioritization of dashboard widgets by real users."}</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 3. User Personas -->
    <section class="overview-block cs-section">
      <h2>${isFa ? "۰۳ · پرسوناهای اصلی (بر اساس ۱۵ مصاحبه)" : "03 · Research-Backed User Personas"}</h2>
      <div class="cs-compare-grid">
        <div class="cs-compare-card is-after">
          <span class="cs-compare-tag">${isFa ? "پرسونای ۱ · ایمان (۳۲ ساله · لیدر تیم · ۳.۵ سال سابقه)" : "Persona 01 · Iman (Age 32 · Team Leader · 3.5 yrs)"}</span>
          <h3>"${isFa ? "کاش قوانین و فرایندهای مربوط به مرخصی شفاف‌تر و ساده‌تر بود." : "I wish the rules and procedures related to leave were more transparent and simple."}"</h3>
          <ul>
            <li><strong>${isFa ? "نقاط درد:" : "Disappointments:"}</strong> ${isFa ? "نبود اطلاع‌رسانی اتمام مرخصی، پیام‌های زیاد و تکراری در RocketChat، سختی محاسبه مرخصی صبح و عصر، محدودیت تأیید مرخصی بین ساعت ۸ تا ۱۷." : "No leave-completion alerts, noisy RocketChat messages, hard to calculate combined morning/evening leave, 8–17 approval window limit."}</li>
            <li><strong>${isFa ? "نیازها:" : "Needs:"}</strong> ${isFa ? "شفافیت وضعیت تأیید/رد مرخصی، مرجع واحد قوانین سیستم، یادآور پایان ماه برای تأیید مرخصی‌ها و افزایش سرعت فرایند تأیید." : "Transparent approval status, centralized rules reference, end-of-month approval reminders, and faster sign-off."}</li>
          </ul>
        </div>
        <div class="cs-compare-card is-after">
          <span class="cs-compare-tag">${isFa ? "پرسونای ۲ · مریم (۲۷ ساله · کارمند · ۲ سال سابقه)" : "Persona 02 · Maryam (Age 27 · Employee · 2 yrs)"}</span>
          <h3>"${isFa ? "کاش خیالم راحت بود که هر روز در شرکت غذای باکیفیت و رزروشده دارم." : "I wish I could feel at ease that every day in the company, I have high-quality reserved food."}"</h3>
          <ul>
            <li><strong>${isFa ? "نقاط درد:" : "Disappointments:"}</strong> ${isFa ? "مراجعه مکرر به صفحه به خاطر عدم اطمینان از رزرو غذای امروز، شفاف نبودن فرایند رزرو خودکار، محدودیت رزرو یا انتقال غذا بعد از ساعت ۱۲." : "Repeatedly checking the page due to booking uncertainty, opaque automatic reservation rules, transfer restrictions after 12:00."}</li>
            <li><strong>${isFa ? "نیازها:" : "Needs:"}</strong> ${isFa ? "شفافیت کامل در وضعیت رزرو خودکار، آگاهی دقیق از برنامه غذایی هفته و رزرو بدون خطا و دردسر." : "Full transparency on auto-booking status, clear weekly lunch plan visibility, and frictionless reservation."}</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 4. Quantitative Card Sorting Matrix -->
    <section class="overview-block cs-section">
      <h2>${isFa ? "۰۴ · نتایج کمی Card Sorting (اولویت‌بندی داشبورد)" : "04 · Quantitative Card Sorting Results (Dashboard Priority)"}</h2>
      <div class="cs-table-wrap">
        <table class="cs-table">
          <thead>
            <tr>
              <th>${isFa ? "سطح اولویت" : "Priority Tier"}</th>
              <th>${isFa ? "ویجت‌ها و درصد توافق کاربران" : "Dashboard Elements & User Consensus"}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="cs-sev is-high">${isFa ? "اولویت اول" : "First Priority"}</span></td>
              <td>${isFa ? "ساعت پیشنهادی ورود و خروج (۷۳٪) · غذای امروز (۶۱٪) · اضافه‌کاری (۵۳٪) · کسری کار (۵۳٪) · مانده مرخصی (۴۶٪) · تردد ثبت‌نشده (۴۰٪) · مرخصی استفاده‌شده (۴۰٪)" : "Recommended entry/exit time (73%) · Today's Lunch (61%) · Overtime (53%) · Undertime (53%) · Remaining Leave (46%) · Unrecorded entry/exit (40%) · Used Leave (40%)"}</td>
            </tr>
            <tr>
              <td><span class="cs-sev is-med">${isFa ? "اولویت دوم و سوم" : "2nd & 3rd Priority"}</span></td>
              <td>${isFa ? "میانگین ساعت ورود و خروج (۶۶٪) · تقویم (۴۰٪) · کل مرخصی (۴۰٪) · غیبت (۳۳٪)" : "Average entry/exit time (66%) · Calendar (40%) · Total Leave (40%) · Absence (33%)"}</td>
            </tr>
            <tr>
              <td><strong>${isFa ? "پیشنهادهای جدید کاربران" : "Top User Suggestions"}</strong></td>
              <td>${isFa ? "نمایش غذای فردا · جلسات امروز · نوتیفیکیشن رسیدن غذا · گزارش ماهانه · مانده بدهی فروشگاه داخلی · برنامه هفتگی ناهار · یادآور روز آخر ماه برای سرپرستان" : "Next-day lunch · Today's sessions · Lunch arrival notification · Monthly report · Store debit balance · Weekly lunch plan · Last-day-of-month supervisor reminder"}</td>
            </tr>
          </tbody>
        </table>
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
