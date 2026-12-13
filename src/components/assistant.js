/* ==========================================================================
   Bilingual AI Portfolio Assistant + Two-Way Live Telegram Chat Widget
   - Tab 1: Grounded AI Resume Assistant (instant local knowledge engine +
            optional Cloudflare Worker LLM upgrade)
   - Tab 2: Live Chat with Alireza (two-way Telegram Bot via Cloudflare Worker,
            with graceful email/Telegram fallback before Worker setup)
   ========================================================================== */

import { PROFILE, CONTENT_EN } from "../data/content-en.js?v=20261213-1705";
import { CONTENT_FA } from "../data/content-fa.js?v=20261213-1705";
import { PROJECTS } from "../data/projects.js?v=20261213-1705";
import { IRANSERVER_REPORTS } from "../data/iranserver-research/index.js?v=20261213-1705";
import { SITE_CONFIG } from "../config.js?v=20261213-1705";
import { ICON_SPARKLE, ICON_ARROW_UP, ICON_CLOSE, ICON_SEND } from "./icons.js?v=20261213-1705";
import { trackEvent } from "../lib/analytics.js?v=20261213-1705";

const SESSION_KEY = "af-live-chat-session-v1";
const HISTORY_KEY = "af-live-chat-history-v1";

function getOrCreateSessionId() {
  try {
    let id = localStorage.getItem(SESSION_KEY);
    if (!id) {
      id = "af_" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      localStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return "af_guest";
  }
}

function loadChatHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveChatHistory(messages) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(messages.slice(-40)));
  } catch {
    // ignore
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function cleanSourceText(str) {
  return String(str || "")
    .replace(/<\s*(strong|b)\b[^>]*>/gi, "**")
    .replace(/<\s*\/\s*(strong|b)\s*>/gi, "**")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/[ \t]+/g, " ")
    .trim();
}

/* --- Dynamic Live Portfolio Knowledge Indexer (RAG over live JS data) --- */
let cachedIndex = null;

function normalizeText(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[\u064A\u0649]/g, "ی")
    .replace(/\u0643/g, "ک")
    .replace(/\u200C/g, " ")
    .replace(/[^\p{L}\p{N}\s+.-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const BILINGUAL_SYNONYMS = {
  "دلتا": ["deltafx", "delta", "club", "trading", "forex"],
  "کلاب": ["club", "deltafx", "loyalty"],
  "ایران سرور": ["iranserver", "hosting", "domain", "vps", "cloud", "checkout"],
  "ایرانسرور": ["iranserver"],
  "دامنه": ["domain", "domain-benchmark", "iranserver"],
  "ابری": ["cloud", "cloud-services", "iranserver"],
  "سبد خرید": ["cart", "checkout", "cart-checkout", "funnel"],
  "فرانو": ["farano", "govtech", "console", "prd"],
  "سیگنال": ["signal", "wcag", "contrast", "engagement", "ux writing"],
  "مرآت": ["merat", "ara", "heuristic", "nielsen", "resalat"],
  "مرات": ["merat", "ara", "heuristic"],
  "گل یا پوچ": ["gol ya pooch", "gol-ya-pooch", "gyp", "game", "بازی"],
  "پارت": ["part", "part software", "part-crm-hr", "part-design-system", "youi", "کالج"],
  "حاجی آبادی": ["hajiabadi", "eco", "erp", "freelance"],
  "اکو": ["eco", "hajiabadi", "erp"],
  "کالج": ["part college", "youi", "teach", "تدریس", "mentor"],
  "تدریس": ["teach", "instructor", "youi", "part college", "mentor"],
  "وردپلاس": ["word+", "word-plus", "word plus"],
  "پالس": ["pulse", "fitness"],
  "نویسه نگار": ["nevise", "nevise-negar", "ocr"],
  "آوانگار": ["avanegar", "avasho", "speech", "voice"],
  "آواشو": ["avasho", "avanegar", "tts"],
  "دیزاین سیستم": ["design system", "token", "component", "material", "tailwind"],
  "فریلنس": ["freelance", "hajiabadi", "kanon", "bejatoo", "accounting"],
  "کنتراست": ["contrast", "wcag", "accessibility", "signal"],
  "رزومه": ["resume", "cv", "contact", "email", "education"],
  "تحصیلات": ["education", "university", "ferdowsi", "ibm", "cert"],
};

function expandQueryTokens(rawQuery) {
  const norm = normalizeText(rawQuery);
  const tokens = new Set(norm.split(" ").filter((t) => t.length >= 2));
  for (const [key, syns] of Object.entries(BILINGUAL_SYNONYMS)) {
    const nk = normalizeText(key);
    if (norm.includes(nk)) {
      syns.forEach((s) => normalizeText(s).split(" ").forEach((w) => w.length >= 2 && tokens.add(w)));
    }
    for (const s of syns) {
      if (norm.includes(normalizeText(s))) {
        nk.split(" ").forEach((w) => w.length >= 2 && tokens.add(w));
      }
    }
  }
  return Array.from(tokens);
}

function buildLiveKnowledgeIndex() {
  if (cachedIndex) return cachedIndex;
  const docs = [];

  // 1. All live PROJECTS (both EN & FA)
  for (const p of PROJECTS) {
    const en = p.en || {};
    const fa = p.fa || {};
    docs.push({
      id: `proj:${p.slug}`,
      type: "project",
      slug: p.slug,
      titleEn: en.title,
      titleFa: fa.title,
      urlEn: `/en/work/${p.slug}/`,
      urlFa: `/fa/work/${p.slug}/`,
      caseStudyEn: p.protectedCaseStudy ? `/en/case-study/${p.slug}/` : null,
      caseStudyFa: p.protectedCaseStudy ? `/fa/case-study/${p.slug}/` : null,
      searchText: normalizeText([
        p.slug, en.title, fa.title, en.domain, fa.domain, en.role, fa.role,
        en.scope, fa.scope, en.shortDesc, fa.shortDesc, en.problem, fa.problem,
        ...(en.contributions || []), ...(fa.contributions || []),
        ...(en.outcomes || []), ...(fa.outcomes || []),
        ...(p.categories || []), ...(p.tags || []),
      ].join(" ")),
      summaryEn: `${en.title} (${en.domain} · ${en.role}, ${en.timeline}): ${en.shortDesc} Key work: ${(en.contributions || []).slice(0, 2).join(" ")} Outcome: ${(en.outcomes || [])[0] || ""}`,
      summaryFa: `**${fa.title}** (${fa.domain} · ${fa.role}، ${fa.timeline}): ${fa.shortDesc} اقدامات کلیدی: ${(fa.contributions || []).slice(0, 2).join(" ")} نتیجه: ${(fa.outcomes || [])[0] || ""}`,
    });
  }

  // 2. All 4 IranServer UX Research Reports
  for (const r of IRANSERVER_REPORTS) {
    const cleanTitle = cleanSourceText(r.title);
    const cleanSummary = cleanSourceText(r.summary || r.subtitle || "");
    const metricsTxt = (r.kpis || r.metrics || []).map((m) => `${cleanSourceText(m.label || m.title)}: ${cleanSourceText(m.value)}`).join(" | ");
    docs.push({
      id: `research:${r.slug}`,
      type: "research",
      slug: r.slug,
      titleEn: `IranServer Research — ${cleanSourceText(r.titleEn || r.title)}`,
      titleFa: `گزارش پژوهش ایران‌سرور — ${cleanTitle}`,
      urlEn: `/en/work/iranserver/research/${r.slug}/`,
      urlFa: `/fa/work/iranserver/research/${r.slug}/`,
      searchText: normalizeText([
        "iranserver", "ایران سرور", "research", "پژوهش", r.slug, cleanTitle, cleanSummary, r.date, metricsTxt,
        ...(r.tags || []),
      ].join(" ")),
      summaryEn: `**${cleanTitle}** (IranServer UX Research · ${r.date || ""}): ${cleanSummary} ${metricsTxt}`.trim(),
      summaryFa: `**${cleanTitle}** (پژوهش UX ایران‌سرور · ${r.date || ""}): ${cleanSummary} ${metricsTxt}`.trim(),
    });
  }

  // 3. Experience & Freelance Entries (EN & FA)
  const expEn = CONTENT_EN.experience?.entries || [];
  const expFa = CONTENT_FA.experience?.entries || [];
  expEn.forEach((e, i) => {
    const f = expFa[i] || {};
    docs.push({
      id: `exp:${e.company}`,
      type: "experience",
      titleEn: `${e.company} — ${e.role}`,
      titleFa: `${f.company || e.company} — ${f.role || e.role}`,
      urlEn: e.slug ? `/en/work/${e.slug}/` : "/en/about/",
      urlFa: f.slug ? `/fa/work/${f.slug}/` : "/fa/about/",
      searchText: normalizeText([e.company, f.company, e.role, f.role, e.domain, f.domain, ...(e.highlights || []), ...(f.highlights || [])].join(" ")),
      summaryEn: `**${e.company}** (${e.role}, ${e.period}): ${(e.highlights || []).join(" ")}`,
      summaryFa: `**${f.company || e.company}** (${f.role || e.role}، ${f.period || e.period}): ${(f.highlights || []).join(" ")}`,
    });
  });

  const frEn = CONTENT_EN.experience?.freelanceEntries || [];
  const frFa = CONTENT_FA.experience?.freelanceEntries || [];
  frEn.forEach((e, i) => {
    const f = frFa[i] || {};
    docs.push({
      id: `freelance:${i}`,
      type: "freelance",
      titleEn: e.company,
      titleFa: f.company || e.company,
      urlEn: "/en/about/",
      urlFa: "/fa/about/",
      searchText: normalizeText(["freelance", "فریلنس", e.company, f.company, e.domain, f.domain, e.summary, f.summary].join(" ")),
      summaryEn: `**${e.company}** (${e.role}, ${e.period}): ${e.summary}`,
      summaryFa: `**${f.company || e.company}** (${f.role || e.role}، ${f.period || e.period}): ${f.summary || e.summary}`,
    });
  });

  // 4. Special Case Study Highlights (Signal metrics & WCAG, Merat Nielsen Audit, Education & Contact)
  docs.push({
    id: "cs:signal-metrics",
    type: "case-study",
    titleEn: "Signal Case Study — Engagement & WCAG",
    titleFa: "کیس‌استادی Signal — رشد تعامل و دسترس‌پذیری",
    urlEn: "/en/case-study/signal/",
    urlFa: "/fa/case-study/signal/",
    searchText: normalizeText("signal سیگنال 2m 08s 18m 07s engagement wcag contrast 2.12 7.94 ux writing بیشتر سایر ارزها clarity firebase analytics redesign homepage"),
    summaryEn: "**Signal Case Study** (Farvardin 1401–1402): Average engagement time grew from **2m 08s to 18m 07s (~8.5×)**. Key work: homepage redesign (12-tile grid → structured Markets/Invest/Services), UX Writing fix via content testing ('More' → 'Other currencies: National Exchange, Sana, Nima'), and WCAG contrast fix from **2.12 (Fail) to 7.94 (WCAG AAA)**.",
    summaryFa: "**کیس‌استادی Signal** (فروردین ۱۴۰۱ تا ۱۴۰۲): میانگین زمان تعامل کاربران از **۲:۰۸ به ۱۸:۰۷ (~۸.۵ برابر)** رسید. اقدامات کلیدی: بازطراحی صفحه اصلی (تفکیک بازارها، سرمایه‌گذاری و خدمات)، بهبود UX Writing بر اساس تست محتوا («بیشتر» ← «سایر ارزها: صرافی ملی، سنا، نیما...») و اصلاح کنتراست WCAG از **2.12 به 7.94 (سطح AAA)**.",
  });

  docs.push({
    id: "meta:education",
    type: "about",
    titleEn: "Education, Teaching & Certifications",
    titleFa: "تحصیلات، تدریس و گواهینامه‌ها",
    urlEn: "/en/about/",
    urlFa: "/fa/about/",
    searchText: normalizeText("education university ferdowsi ibm certification part college youi teach mentor تحصیلات دانشگاه فردوسی مدرک گواهینامه کالج پارت تدریس دوره دوم منتور"),
    summaryEn: "Alireza holds a **B.S. in Computer Engineering from Ferdowsi University of Mashhad** (2017–2023), **IBM Enterprise Design Thinking (Co-Creator & Practitioner)** certifications, graduated from **Part College you.I** (1 of 17 from 300 applicants), and **taught in the 2nd cohort of YoUI at Part College** alongside mentoring 2 junior designers.",
    summaryFa: "علیرضا فارغ‌التحصیل **کارشناسی مهندسی کامپیوتر دانشگاه فردوسی مشهد** است، گواهینامه‌های **IBM Enterprise Design Thinking** را دارد، برگزیده دوره **you.I کالج پارت** (۱ نفر از ۱۷ نفر میان ۳۰۰ متقاضی) بوده و در **دوره دوم YoUI در کالج پارت** تدریس داشته است.",
  });

  docs.push({
    id: "meta:contact",
    type: "contact",
    titleEn: "Contact & Resume",
    titleFa: "تماس و رزومه",
    urlEn: "/en/#contact",
    urlFa: "/fa/#contact",
    searchText: normalizeText("contact email hire resume cv telegram linkedin تماس ایمیل رزومه همکاری تلگرام لینکدین"),
    summaryEn: `You can reach Alireza directly via the **Live Chat** tab (connected to Telegram), email **${PROFILE.email}**, or view his PDF resume from the top navigation.`,
    summaryFa: `می‌توانید همین الان از تب **«چت مستقیم (تلگرام)»** پیام بفرستید، به **${PROFILE.email}** ایمیل بزنید یا رزومه PDF را از منوی بالا مشاهده کنید.`,
  });

  cachedIndex = docs;
  return docs;
}

function retrieveTopChunks(query, limit = 4) {
  const docs = buildLiveKnowledgeIndex();
  const tokens = expandQueryTokens(query);
  if (!tokens.length) return [];

  const scored = docs
    .map((doc) => {
      let score = 0;
      const titleNorm = normalizeText(`${doc.titleEn} ${doc.titleFa} ${doc.slug || ""}`);
      for (const t of tokens) {
        if (titleNorm.includes(t)) score += 6;
        if (doc.searchText.includes(t)) score += 2;
      }
      return { doc, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((x) => x.doc);
}

function answerFromKnowledgeBase(query, lang) {
  const isFa = lang === "fa" || /[\u0600-\u06FF]/.test(query);
  const top = retrieveTopChunks(query, 3);

  if (top.length > 0) {
    const primary = top[0];
    const parts = [isFa ? primary.summaryFa : primary.summaryEn];
    if (top.length > 1 && top[1].id !== primary.id) {
      parts.push(isFa ? top[1].summaryFa : top[1].summaryEn);
    }
    const linkUrl = isFa ? primary.urlFa : primary.urlEn;
    const linkTitle = isFa ? primary.titleFa : primary.titleEn;
    if (linkUrl) {
      parts.push(isFa ? `مشاهده صفحه مرتبط: [${linkTitle}](${linkUrl})` : `Explore more: [${linkTitle}](${linkUrl})`);
    }
    return parts.join("\n\n");
  }

  return isFa
    ? "علیرضا محمدزاده فرشچی طراح ارشد محصول با **بیش از ۵ سال تجربه** در کشف مسئله، دیزاین سیستم و طراحی محصول (DeltaFX، Farano، IranServer، Made In Iran، Part Software Group، Signal، گل یا پوچ و...) است. نام هر پروژه، گزارش پژوهش یا موضوعی که برایتان مهم است بنویسید تا مستقیم از اطلاعات سایت برایتان توضیح دهم."
    : "Alireza Mohammadzade Farshchi is a **Senior Product Designer with 5+ years of experience** across DeltaFX, Farano, IranServer, Made In Iran, Part Software Group, Signal, Gol ya Pooch, and more. Ask about any specific project, UX research report, case study, or skill and I'll pull the exact details from his portfolio!";
}

export function renderAssistantAndChat(content) {
  const isFa = content.lang === "fa";

  const quickPrompts = isFa
    ? [
        "نتایج پروژه IranServer چه بود؟",
        "تجربه دیزاین سیستم علیرضا چطور بوده؟",
        "چطور از AI در طراحی استفاده می‌کند؟",
        "تحصیلات و گواهینامه‌هایش چیست؟",
      ]
    : [
        "What were the IranServer UX results?",
        "Tell me about his Design Systems work",
        "How does he use AI in his workflow?",
        "What is his education & certifications?",
      ];

  return `
    <!-- TopFast-inspired Scroll-to-Top Button -->
    <button
      type="button"
      class="scroll-top-btn"
      id="scroll-top-btn"
      aria-label="${isFa ? "بازگشت به بالا" : "Scroll to top"}"
      title="${isFa ? "بازگشت به بالا" : "Back to top"}"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 19V5M5 12L12 5L19 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>

    <!-- Hostinger-Pattern Floating Bottom-Center Prompt Bar (Desktop, appears on scroll) -->
    <div class="assistant-bar" id="assistant-bar" aria-hidden="true">
      <button type="button" class="assistant-bar__pill" id="assistant-bar-open" aria-controls="assistant-drawer">
        <span class="assistant-bar__sparkle" aria-hidden="true">${ICON_SPARKLE}</span>
        <span class="assistant-bar__prompt" id="assistant-bar-prompt">
          ${isFa ? "درباره کار علیرضا در DeltaFX و IranServer بپرسید..." : "Ask about Alireza's work at DeltaFX & IranServer..."}
        </span>
        <span class="assistant-bar__send" aria-hidden="true">${ICON_ARROW_UP}</span>
      </button>
      <button
        type="button"
        class="assistant-bar__dismiss"
        id="assistant-bar-dismiss"
        aria-label="${isFa ? "مخفی کردن نوار دستیار" : "Hide assistant bar"}"
        title="${isFa ? "مخفی کردن" : "Hide for this visit"}"
      >
        ${ICON_CLOSE}
      </button>
    </div>

    <!-- Compact Fallback Launcher (Mobile + Desktop when bar is dismissed) -->
    <button
      type="button"
      class="assistant-fab"
      id="assistant-fab"
      aria-expanded="false"
      aria-controls="assistant-drawer"
    >
      <span class="assistant-fab__dot" aria-hidden="true"></span>
      <span>${isFa ? "دستیار هوشمند" : "Ask AI"}</span>
    </button>

    <!-- Dual-Mode Slide-Over Drawer (AI Resume Assistant + Telegram Live Chat) -->
    <aside
      class="assistant-drawer"
      id="assistant-drawer"
      aria-hidden="true"
      aria-label="${isFa ? "دستیار هوشمند و گفت‌وگوی مستقیم" : "AI Assistant and Live Chat"}"
    >
      <div class="assistant-drawer__header">
        <div>
          <div class="assistant-drawer__title">
            ${isFa ? "دستیار پورتفولیو و چت مستقیم" : "Alireza's Assistant & Live Chat"}
          </div>
          <div class="assistant-drawer__sub">
            ${isFa ? "پاسخ سریع درباره رزومه یا پیام مستقیم به تلگرام" : "Instant resume Q&A or direct Telegram chat"}
          </div>
        </div>
        <button type="button" class="icon-btn" id="assistant-close" aria-label="${isFa ? "بستن" : "Close"}">
          ${ICON_CLOSE}
        </button>
      </div>

      <div class="assistant-tabs" role="tablist">
        <button type="button" class="assistant-tab" role="tab" data-tab="ai" aria-selected="true">
          ${ICON_SPARKLE}
          <span>${isFa ? "دستیار هوشمند رزومه" : "AI Resume Assistant"}</span>
        </button>
        <button type="button" class="assistant-tab" role="tab" data-tab="chat" aria-selected="false">
          ${ICON_SEND}
          <span>${isFa ? "چت مستقیم (تلگرام)" : "Live Chat (Telegram)"}</span>
        </button>
      </div>

      <!-- TAB 1: AI Resume Assistant -->
      <div class="assistant-pane" id="pane-ai" data-pane="ai">
        <div class="chat-feed" id="ai-feed">
          <div class="chat-msg chat-msg--bot">
            ${
              isFa
                ? "سلام! دستیار پورتفولیوی علیرضا هستم. هر سوالی درباره سوابق، پروژه‌ها، دیزاین سیستم یا مهارت‌هایش دارید بپرسید."
                : "Hi! I'm Alireza's portfolio assistant. Ask me anything about his experience, projects, design systems, AI workflow, or background."
            }
          </div>
        </div>

        <div class="quick-prompts" id="ai-quick-prompts">
          ${quickPrompts
            .map((prompt) => `<button type="button" class="quick-prompt-chip">${prompt}</button>`)
            .join("")}
        </div>

        <form class="chat-composer" id="ai-form">
          <textarea
            id="ai-input"
            class="chat-composer__input chat-composer__textarea"
            rows="1"
            dir="auto"
            placeholder="${isFa ? "سوالی درباره رزومه یا پروژه‌ها بپرسید..." : "Ask about experience, projects, skills..."}"
            autocomplete="off"
          ></textarea>
          <button type="submit" class="btn btn--primary btn--sm">
            ${isFa ? "ارسال" : "Ask"}
          </button>
        </form>
      </div>

      <!-- TAB 2: Live Telegram Chat -->
      <div class="assistant-pane" id="pane-chat" data-pane="chat" hidden>
        <div class="chat-feed" id="tg-feed"></div>

        <form class="chat-composer chat-composer--stacked" id="tg-form">
          <input
            type="text"
            id="tg-name"
            class="chat-composer__input"
            dir="auto"
            placeholder="${isFa ? "نام شما (اختیاری)" : "Your name (optional)"}"
            autocomplete="name"
          />
          <div style="display:flex;align-items:flex-end;gap:8px;width:100%;">
            <textarea
              id="tg-input"
              class="chat-composer__input chat-composer__textarea"
              rows="1"
              dir="auto"
              placeholder="${isFa ? "پیام خود را برای علیرضا بنویسید..." : "Write a message to Alireza..."}"
              autocomplete="off"
              required
            ></textarea>
            <button type="submit" class="btn btn--primary btn--sm">
              ${isFa ? "ارسال" : "Send"}
            </button>
          </div>
          <div class="tg-status-note" id="tg-status-note">
            ${
              SITE_CONFIG.WORKER_URL
                ? isFa
                  ? "متصل به تلگرام علیرضا — پاسخ‌ها همین‌جا نمایش داده می‌شوند."
                  : "Connected to Alireza's Telegram — replies appear live right here."
                : isFa
                  ? "پیام شما ثبت می‌شود و با یک کلیک از طریق ایمیل/تلگرام ارسال می‌گردد (بعد از اتصال Cloudflare Worker کاملاً خودکار و دوطرفه می‌شود)."
                  : "Live two-way Telegram relay is ready once you add your Cloudflare Worker URL in src/config.js (instant email fallback active meanwhile)."
            }
          </div>
        </form>
      </div>
    </aside>
  `;
}

export function initAssistantAndChat(content) {
  const isFa = content.lang === "fa";
  const fab = document.getElementById("assistant-fab");
  const bar = document.getElementById("assistant-bar");
  const barOpenBtn = document.getElementById("assistant-bar-open");
  const barDismissBtn = document.getElementById("assistant-bar-dismiss");
  const barPromptEl = document.getElementById("assistant-bar-prompt");
  const drawer = document.getElementById("assistant-drawer");
  const closeBtn = document.getElementById("assistant-close");
  const scrollTopBtn = document.getElementById("scroll-top-btn");

  const rotatingPrompts = isFa
    ? [
        "درباره کار علیرضا در DeltaFX و IranServer بپرسید...",
        "دیزاین سیستم Made In Iran چطور ساخته شد؟",
        "می‌خواهید مستقیم در تلگرام با علیرضا چت کنید؟",
        "بیش از ۵ سال تجربه در فینتک، GovTech و دیزاین سیستم",
      ]
    : [
        "Ask about Alireza's work at DeltaFX & IranServer...",
        "How did he build Made In Iran's 0-to-1 design system?",
        "Want to chat directly with Alireza on Telegram?",
        "Explore his 5+ years across Fintech, GovTech & AI...",
      ];

  let promptIdx = 0;
  let barDismissed = false;
  let isOpen = false;
  let pollTimer = null;

  const syncFloatingChrome = () => {
    const scrolled = window.scrollY > 240;
    const isDesktop = window.innerWidth > 960;

    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle("is-visible", window.scrollY > 420);
    }

    if (bar) {
      const showBar = isDesktop && scrolled && !barDismissed && !isOpen;
      bar.classList.toggle("is-visible", showBar);
      bar.setAttribute("aria-hidden", String(!showBar));
    }

    if (fab) {
      const showCompactFab = !isOpen && (!isDesktop || barDismissed || !scrolled);
      fab.classList.toggle("is-visible", showCompactFab);
    }
  };

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  window.addEventListener("scroll", syncFloatingChrome, { passive: true });
  window.addEventListener("resize", syncFloatingChrome, { passive: true });

  if (!fab || !drawer) return;

  const setOpen = (next, tabToFocus = null, prefillText = "") => {
    isOpen = next;
    drawer.classList.toggle("is-open", isOpen);
    drawer.setAttribute("aria-hidden", String(!isOpen));
    fab.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) trackEvent("assistant_opened", { tab: tabToFocus || "ai" });
    if (tabToFocus) activateTab(tabToFocus);
    if (isOpen && prefillText) {
      const inputEl = document.getElementById("ai-input");
      if (inputEl && !inputEl.value.trim()) {
        inputEl.value = prefillText;
        window.setTimeout(() => inputEl.focus(), 120);
      }
    }
    syncFloatingChrome();
  };

  // Expose helper so "Let's talk" buttons can open the Live Chat directly!
  window.openPortfolioChat = (tab = "chat") => setOpen(true, tab);

  fab.addEventListener("click", () => setOpen(!isOpen));
  barOpenBtn?.addEventListener("click", () => {
    const activePrompt = rotatingPrompts[promptIdx];
    const isTgPrompt = activePrompt.toLowerCase().includes("telegram") || activePrompt.includes("تلگرام");
    setOpen(true, isTgPrompt ? "chat" : "ai", isTgPrompt ? "" : activePrompt);
  });
  barDismissBtn?.addEventListener("click", () => {
    barDismissed = true;
    syncFloatingChrome();
  });
  closeBtn?.addEventListener("click", () => setOpen(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen) setOpen(false);
  });

  // Rotate prompt suggestions inside the Hostinger-style bottom-center bar
  if (barPromptEl) {
    window.setInterval(() => {
      if (isOpen || barDismissed || document.hidden) return;
      barPromptEl.classList.add("is-fading");
      window.setTimeout(() => {
        promptIdx = (promptIdx + 1) % rotatingPrompts.length;
        barPromptEl.textContent = rotatingPrompts[promptIdx];
        barPromptEl.classList.remove("is-fading");
      }, 220);
    }, 4200);
  }

  // Auto-close drawer when clicking/tapping anywhere outside the drawer or launcher
  document.addEventListener("pointerdown", (e) => {
    if (!isOpen) return;
    if (
      drawer.contains(e.target) ||
      fab.contains(e.target) ||
      bar?.contains(e.target) ||
      e.target.closest("[data-open-chat]")
    ) {
      return;
    }
    setOpen(false);
  });

  syncFloatingChrome();

  // Any element with [data-open-chat] opens the live Telegram chat tab
  document.querySelectorAll("[data-open-chat]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const targetTab = el.getAttribute("data-open-chat") || "chat";
      setOpen(true, targetTab);
    });
  });

  // Tabs
  const tabs = drawer.querySelectorAll("[data-tab]");
  const panes = drawer.querySelectorAll("[data-pane]");
  function activateTab(name) {
    tabs.forEach((t) => t.setAttribute("aria-selected", String(t.getAttribute("data-tab") === name)));
    panes.forEach((p) => {
      p.hidden = p.getAttribute("data-pane") !== name;
    });
    if (name === "chat" && SITE_CONFIG.WORKER_URL && !pollTimer) {
      pollTelegramReplies();
      pollTimer = window.setInterval(pollTelegramReplies, 3000);
    }
  }
  tabs.forEach((t) => t.addEventListener("click", () => activateTab(t.getAttribute("data-tab"))));

  // --- AI Resume Assistant Logic ---
  const aiFeed = document.getElementById("ai-feed");
  const aiForm = document.getElementById("ai-form");
  const aiInput = document.getElementById("ai-input");

  const bindAutoGrow = (textarea, form) => {
    if (!textarea) return;
    const resize = () => {
      textarea.style.height = "auto";
      textarea.style.height = `${Math.min(textarea.scrollHeight, 124)}px`;
    };
    textarea.addEventListener("input", resize);
    textarea.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        form?.requestSubmit();
      }
    });
    textarea._resetHeight = () => {
      textarea.style.height = "auto";
    };
  };
  bindAutoGrow(aiInput, aiForm);

  const formatChatMarkdown = (rawText) => {
    const clean = cleanSourceText(rawText)
      .replace(/\r\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

    const formatInline = (line) =>
      escapeHtml(line)
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/`([^`]+)`/g, '<code class="chat-md-code">$1</code>')
        .replace(
          /\[([^\]]+)\]\((\/[^\s)]+)\)/g,
          '<a href="$2" class="chat-md-link">$1</a>'
        );

    const blocks = clean.split(/\n\n+/);
    const out = [];

    for (const block of blocks) {
      const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
      if (!lines.length) continue;

      let listType = null;
      let listItems = [];
      let paraLines = [];

      const flushList = () => {
        if (!listItems.length) return;
        const tag = listType === "ol" ? "ol" : "ul";
        out.push(`<${tag} class="chat-md-list">${listItems.map((it) => `<li>${formatInline(it)}</li>`).join("")}</${tag}>`);
        listItems = [];
        listType = null;
      };

      const flushPara = () => {
        if (!paraLines.length) return;
        out.push(`<p class="chat-md-p">${paraLines.map(formatInline).join("<br/>")}</p>`);
        paraLines = [];
      };

      for (const line of lines) {
        const hMatch = line.match(/^#{1,4}\s+(.+)$/);
        const ulMatch = line.match(/^(?:[-*•])\s+(.+)$/);
        const olMatch = line.match(/^\d+[.)]\s+(.+)$/);

        if (hMatch) {
          flushList();
          flushPara();
          out.push(`<div class="chat-md-h">${formatInline(hMatch[1])}</div>`);
        } else if (ulMatch) {
          flushPara();
          if (listType && listType !== "ul") flushList();
          listType = "ul";
          listItems.push(ulMatch[1]);
        } else if (olMatch) {
          flushPara();
          if (listType && listType !== "ol") flushList();
          listType = "ol";
          listItems.push(olMatch[1]);
        } else {
          flushList();
          paraLines.push(line);
        }
      }
      flushList();
      flushPara();
    }

    return out.join("");
  };

  const appendAiMsg = (text, who, sourceTag = "") => {
    const div = document.createElement("div");
    div.className = `chat-msg chat-msg--${who}`;
    div.setAttribute("dir", "auto");
    const bodyHtml = who === "bot" ? formatChatMarkdown(text) : escapeHtml(text).replace(/\n/g, "<br/>");
    const tagHtml = sourceTag ? `<div class="chat-msg__source">${escapeHtml(sourceTag)}</div>` : "";
    div.innerHTML = `${bodyHtml}${tagHtml}`;
    aiFeed.appendChild(div);
    aiFeed.scrollTop = aiFeed.scrollHeight;
    return div;
  };

  const handleAiQuestion = async (question, source = "input") => {
    if (!question.trim()) return;
    trackEvent("ai_question_asked", { source, question_length: question.trim().length });
    appendAiMsg(question, "user");

    // Retrieve top matching live portfolio context chunks for real grounded AI answering
    const qIsFa = content.lang === "fa" || /[\u0600-\u06FF]/.test(question);
    const contextChunks = retrieveTopChunks(question, 6).map((c) => ({
      title: qIsFa ? c.titleFa : c.titleEn,
      url: qIsFa ? c.urlFa : c.urlEn,
      content: cleanSourceText(qIsFa ? c.summaryFa : c.summaryEn),
    }));

    // Show thinking indicator while querying Gemini AI
    const typingEl = document.createElement("div");
    typingEl.className = "chat-msg chat-msg--bot chat-msg--typing";
    typingEl.setAttribute("dir", qIsFa ? "rtl" : "ltr");
    typingEl.innerHTML = `<span class="typing-dots"><i></i><i></i><i></i></span><span>${qIsFa ? "در حال بررسی پورتفولیو..." : "Thinking..."}</span>`;
    aiFeed.appendChild(typingEl);
    aiFeed.scrollTop = aiFeed.scrollHeight;

    // If Worker AI endpoint is configured with GEMINI_API_KEY, answer via real LLM grounded in live portfolio data
    if (SITE_CONFIG.WORKER_URL) {
      try {
        const res = await fetch(`${SITE_CONFIG.WORKER_URL.replace(/\/$/, "")}/api/ai`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question, lang: qIsFa ? "fa" : "en", context: contextChunks }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data.answer) {
            typingEl.remove();
            appendAiMsg(data.answer, "bot", qIsFa ? "✦ پاسخ زنده Gemini AI" : "✦ Live Gemini AI");
            return;
          }
        }
      } catch {
        // Fallback seamlessly to local grounded knowledge engine
      }
    }

    window.setTimeout(() => {
      typingEl.remove();
      appendAiMsg(
        answerFromKnowledgeBase(question, content.lang),
        "bot",
        qIsFa ? "⚡ پاسخ از ایندکس پورتفولیو" : "⚡ Portfolio Index"
      );
    }, 220);
  };

  aiForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = aiInput.value.trim();
    if (!q) return;
    aiInput.value = "";
    aiInput._resetHeight?.();
    handleAiQuestion(q);
  });

  document.querySelectorAll(".quick-prompt-chip").forEach((chip) => {
    chip.addEventListener("click", () => handleAiQuestion(chip.textContent || "", "quick_prompt"));
  });

  // --- Two-Way Live Telegram Chat Logic ---
  const tgFeed = document.getElementById("tg-feed");
  const tgForm = document.getElementById("tg-form");
  const tgName = document.getElementById("tg-name");
  const tgInput = document.getElementById("tg-input");
  bindAutoGrow(tgInput, tgForm);
  const sessionId = getOrCreateSessionId();
  let messages = loadChatHistory();

  if (!messages.length) {
    messages.push({
      who: "bot",
      text: isFa
        ? "سلام! پیامتان را اینجا بنویسید تا مستقیم به تلگرام علیرضا برسد و پاسخش را همین‌جا ببینید."
        : "Hi! Drop a message here — it routes directly to Alireza's Telegram so he can reply right back to this chat.",
    });
  }

  const renderTgFeed = () => {
    if (!tgFeed) return;
    tgFeed.innerHTML = messages
      .map((m) => `<div class="chat-msg chat-msg--${m.who}" dir="auto">${escapeHtml(m.text).replace(/\n/g, "<br/>")}</div>`)
      .join("");
    tgFeed.scrollTop = tgFeed.scrollHeight;
  };
  renderTgFeed();

  async function pollTelegramReplies() {
    if (!SITE_CONFIG.WORKER_URL) return;
    try {
      const url = `${SITE_CONFIG.WORKER_URL.replace(/\/$/, "")}/api/messages?session=${encodeURIComponent(sessionId)}&_t=${Date.now()}`;
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.replies) && data.replies.length) {
        let changed = false;
        data.replies.forEach((reply) => {
          if (!messages.some((m) => m.id && m.id === reply.id)) {
            messages.push({ id: reply.id, who: "bot", text: reply.text });
            changed = true;
          }
        });
        if (changed) {
          saveChatHistory(messages);
          renderTgFeed();
        }
      }
    } catch {
      // silent retry on next poll
    }
  }

  tgForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = tgInput.value.trim();
    const sender = tgName?.value.trim() || (isFa ? "بازدیدکننده سایت" : "Portfolio Visitor");
    if (!text) return;

    tgInput.value = "";
    tgInput._resetHeight?.();
    messages.push({ who: "user", text });
    saveChatHistory(messages);
    renderTgFeed();

    if (SITE_CONFIG.WORKER_URL) {
      try {
        const res = await fetch(`${SITE_CONFIG.WORKER_URL.replace(/\/$/, "")}/api/send`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionId, sender, text, page: window.location.pathname }),
        });
        if (res.ok) {
          trackEvent("live_chat_message_sent", { delivery: "telegram_worker" });
          messages.push({
            who: "system",
            text: isFa
              ? "✓ پیام به تلگرام علیرضا ارسال شد. منتظر پاسخ باشید..."
              : "✓ Sent to Alireza's Telegram. Replies will appear here automatically.",
          });
          saveChatHistory(messages);
          renderTgFeed();
          return;
        }
      } catch {
        // fallback below
      }
    }

    // Graceful fallback when Cloudflare Worker URL isn't configured yet
    const mailHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(`Portfolio Chat from ${sender}`)}&body=${encodeURIComponent(text)}`;
    messages.push({
      who: "system",
      text: isFa
        ? `پیام ذخیره شد. برای ارسال فوری تا زمان اتصال ربات تلگرام، روی این ایمیل کلیک کنید: ${PROFILE.email}`
        : `Saved! To deliver immediately before your Telegram Worker is connected, send via email: ${PROFILE.email}`,
    });
    saveChatHistory(messages);
    renderTgFeed();
    window.open(mailHref, "_blank", "noopener");
  });
}
