/* ==========================================================================
   Bilingual AI Portfolio Assistant + Two-Way Live Telegram Chat Widget
   - Tab 1: Grounded AI Resume Assistant (instant local knowledge engine +
            optional Cloudflare Worker LLM upgrade)
   - Tab 2: Live Chat with Alireza (two-way Telegram Bot via Cloudflare Worker,
            with graceful email/Telegram fallback before Worker setup)
   ========================================================================== */

import { PROFILE } from "../data/content-en.js?v=20261213-0959";
import { SITE_CONFIG } from "../config.js?v=20261213-0959";
import { ICON_SPARKLE, ICON_ARROW_UP, ICON_CLOSE, ICON_SEND } from "./icons.js?v=20261213-0959";
import { trackEvent } from "../lib/analytics.js?v=20261213-0959";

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

/* --- Grounded Bilingual Resume & Portfolio Knowledge Engine --- */
function answerFromKnowledgeBase(query, lang) {
  const q = query.toLowerCase();
  const isFa = lang === "fa" || /[\u0600-\u06FF]/.test(query);

  // DeltaFX
  if (/(deltafx|delta|trading|forex|دلتا|معاملاتی)/.test(q)) {
    return isFa
      ? "علیرضا الان به‌عنوان **طراح ارشد محصول در DeltaFX** (حوزه فینتک و پلتفرم معاملاتی) روی طراحی پنل مشتریان، فلوهای پیچیده مالی و توسعه دیزاین سیستم کار می‌کند."
      : "Alireza currently works as a **Senior Product Designer at DeltaFX** (Fintech & Trading Platforms), focusing on client-portal experiences, complex financial workflows, and scalable design systems.";
  }

  // IranServer
  if (/(iranserver|hosting|vps|bounce|clarity|ga4|ایران\s?سرور|هاست|پرش)/.test(q)) {
    return isFa
      ? "در **IranServer** (اردیبهشت تا اسفند ۱۴۰۴ — طراح ارشد محصول)، علیرضا مالکیت کامل دیزاین سیستم (کامپوننت‌ها، توکن‌ها و استایل‌ها) و بازطراحی پنل کاربری و وب‌سایت را در کل محصولات (هاستینگ، دامنه، VPS و سرور اختصاصی) بر عهده داشت. در بازبینی فصلی صفحه اصلی با GA4 و Clarity: **۲۲٪ رشد کاربر، ۱۸.۵ واحد درصد کاهش نرخ پرش و ۶.۷ واحد کاهش کلیک‌های بی‌نتیجه** ثبت شد."
      : "At **IranServer** (May 2025 – Mar 2026, Senior Product Designer), Alireza owned the design system end-to-end and redesigned core portal & website flows across hosting, domains, VPS, and dedicated servers. His quarterly UX review (GA4 + Microsoft Clarity) reported **+22% users, an 18.5pt reduction in bounce rate, and -6.7pts dead clicks**.";
  }

  // Farano / AI workflow / GovTech
  if (/(farano|govtech|digital console|prd|ai|هوش مصنوعی|فرانو|دولتی)/.test(q)) {
    return isFa
      ? "در **Farano** (اسفند ۱۴۰۴ تا اکنون — طراح ارشد محصول روی Iran Digital Console)، علیرضا با کشف دقیق مسئله، نیازمندی‌های مبهم ذی‌نفعان را شفاف می‌کند و معماری اطلاعات را بر پایه امنیت، حریم خصوصی و سطح دسترسی می‌چیند. او از **هوش مصنوعی** مستقیماً برای تست A/B فلوها، شبیه‌سازی پرسونا، پالایش PRD و نوشتن تست‌کیس استفاده می‌کند."
      : "At **Farano** (Mar 2026 – Present, Senior Product Designer on the Iran Digital Console), Alireza resolves conflicting stakeholder requirements through research and designs IA around security, privacy, and access control from day one. He embeds **AI** directly into his workflow for A/B flow testing, persona simulations, PRD refinement, and test-case writing.";
  }

  // Made In Iran / Design Systems
  if (/(made in iran|design system|token|tailwind|material|26|مید این ایران|سیستم طراحی|دیزاین سیستم|توکن)/.test(q)) {
    return isFa
      ? "تجربه دیزاین سیستم علیرضا شامل ۳ محور اصلی است: ۱) ساخت اولین دیزاین سیستم **Made In Iran** از صفر با **۲۶ کامپوننت** در ۴ بستر (خریدار، تأمین‌کننده، ادمین و وب‌سایت) بر پایه Material و Tailwind؛ ۲) مالکیت کامل دیزاین سیستم **IranServer**؛ ۳) همکاری در ساخت **Part Design System** با تیم ۱۱ نفره و راه‌اندازی پایپ‌لاین توکن با پلاگین Figma قبل از پشتیبانی بومی."
      : "Alireza's design systems experience spans: (1) independently building **Made In Iran's** first design system from scratch (**26 components** across 4 surfaces with Material & Tailwind tokens), (2) owning the **IranServer** design system end-to-end, and (3) co-building **Part Design System** with an 11-person team plus a Figma plugin token workflow ahead of native support.";
  }

  // Word+ / Research / PM
  if (/(word\+|word plus|interview|research|pm|product manager|وردپلاس|مصاحبه|تحقیق|مدیر محصول)/.test(q)) {
    return isFa
      ? "در اپلیکیشن **Word+**، علیرضا هم‌زمان نقش طراح محصول و مدیر محصول را داشت: دیزاین سیستم Material 3 را ساخت، ۴۰ مصاحبه تلفنی برای شخصی‌سازی و ۸ مصاحبه عمیق تبدیل انجام داد، مطالعه را به دو حالت روزانه تفکیک کرد، گیمیفیکیشن و ASMR اضافه کرد و مانع اصلی خرید اشتراک (ابهام پیام نسخه ویژه) را کشف کرد."
      : "On **Word+**, Alireza worked dual-hatted as Product Designer and Product Manager: he owned the Material 3 design system, ran 40 structured phone interviews plus 8 in-depth conversion interviews, split study into two daily modes, added gamification/ASMR mechanics, and uncovered the core premium conversion blocker.";
  }

  // Merat / Fintech / Signal
  if (/(merat|ara|signal|fintech|bank|heuristic|nielsen|مرآت|سیگنال|فینتک|نیلسن|بانک)/.test(q)) {
    return isFa
      ? "در حوزه **فینتک**، علیرضا روی **Signal** (بیش از ۵ میلیون کاربر — بخش سهام، دیده‌بان، انتخاب بانک و لندینگ‌پیج) و **Merat (Ara)** (محصول بانکی Resalat Bank — ارزیابی کامل ۱۰ اصل نیلسن، بازطراحی دوگانه متقاضی و کارشناس اعتبارسنجی و ساخت دیزاین سیستم اختصاصی) کار کرده است."
      : "In **Fintech**, Alireza designed for **Signal** (5M+ users: stock viewing, Watchlist, bank selection, and responsive landing page) and led a full **Nielsen 10-heuristic evaluation** & dual-user redesign for **Merat (Ara)** alongside a custom product design system.";
  }

  // Games
  if (/(game|khiaar|freedom park|shah gol|unity|بازی|خیار|پارک آزادی|شاه گل)/.test(q)) {
    return isFa
      ? "علیرضا ۳ بازی موبایل منتشرشده در Cafe Bazaar و Myket دارد: **Shah Gol** (بازی آنلاین چندنفره با چت زنده و همکاری با Unity)، **Freedom Park** (لید طراحی محصول، چیدمان نقشه و منتورینگ ۲ طراح جونیور) و **Khiaar** (بازی معمایی کلمات با چرخه‌های پلی‌تست)."
      : "Alireza shipped 3 mobile games live on Café Bazaar and Myket: **Shah Gol** (real-time multiplayer card game with live chat & Unity handoff), **Freedom Park** (Product Design Lead, map layout, MVP scoping & mentoring 2 juniors), and **Khiaar** (word puzzle game refined through playtesting).";
  }

  // Skills / Tools / Leadership / Mentoring
  if (/(skill|tool|figma|mentor|teach|leader|مهارت|ابزار|فیگما|منتور|تدریس)/.test(q)) {
    return isFa
      ? "مهارت‌های اصلی علیرضا در ۴ حوزه است: **کشف مسئله، طراحی و یوزر ریسرچ** (تست کاربردپذیری، معماری اطلاعات، دیزاین سیستم)، **گردش‌کار با AI** (تست A/B فلوها، شبیه‌سازی پرسونا، پالایش PRD)، **ابزارها** (Figma، Design Tokens، Material، Tailwind، UIKit) و **رهبری** (منتورینگ ۲ طراح جونیور و تدریس معماری اطلاعات و دیزاین سیستم در Part College)."
      : "Alireza's core capabilities span 4 pillars: **Design & Research** (UX research, usability testing, IA, design systems), **AI-Augmented Workflow** (A/B flow testing, persona simulation, PRD refinement), **Technical** (Figma, Design Tokens, Material/Tailwind, UIKit libraries), and **Leadership** (mentoring 2 juniors & teaching IA and Design Systems at Part College).";
  }

  // Education / Certifications
  if (/(education|university|degree|ibm|cert|تحصیل|دانشگاه|فردوسی|مدرک|گواهینامه)/.test(q)) {
    return isFa
      ? "علیرضا فارغ‌التحصیل **کارشناسی مهندسی کامپیوتر از دانشگاه فردوسی مشهد** (۱۳۹۶–۱۴۰۲) است و گواهینامه‌های **IBM Enterprise Design Thinking (Co-Creator & Practitioner)**، دوره تخصصی **you.I در Part College** (۱ نفر از ۱۷ نفر میان ۳۰۰ متقاضی) و لوح تقدیر مدرس UI/UX از Part College را دارد."
      : "Alireza holds a **B.S. in Computer Engineering from Ferdowsi University of Mashhad** (2017–2023), **IBM Enterprise Design Thinking Co-Creator & Practitioner** certifications, and graduated from Part Software Group's **you.I** program (1 of 17 selected from 300 applicants), later earning a Certificate of Appreciation as a UI/UX instructor.";
  }

  // Contact / Resume / Availability / Hire
  if (/(contact|email|hire|resume|cv|telegram|تماس|ایمیل|رزومه|همکاری|تلگرام)/.test(q)) {
    return isFa
      ? `می‌توانید همین الان از تب **«چت مستقیم (تلگرام)»** پیام بفرستید تا مستقیم به تلگرام علیرضا برسد، یا به **${PROFILE.email}** ایمیل بزنید. رزومه PDF هم از دکمه «رزومه» در منوی بالا در دسترس است.`
      : `You can message Alireza directly via the **Live Chat** tab here (connected to Telegram), or email **${PROFILE.email}**. His full PDF resume is also available from the Resume link in the header.`;
  }

  // Default balanced overview
  return isFa
    ? "علیرضا محمدزاده فرشچی طراح ارشد محصول با **بیش از ۵ سال تجربه** و تمرکز ویژه بر کشف مسئله و تفکر سیستمی در حوزه‌های B2B، B2C، GovTech، فینتک، بازی و هوش مصنوعی است (DeltaFX، Farano، IranServer، Made In Iran، Part Software Group). درباره هر پروژه (مثل IranServer، Farano، Made In Iran، Word+، Merat)، دیزاین سیستم، مهارت‌ها یا تحصیلاتش می‌توانید بپرسید."
    : "Alireza Mohammadzade Farshchi is a **Product Designer with 5+ years of experience** and strong problem discovery & systems thinking across B2B, B2C, GovTech, fintech, gaming, and AI (DeltaFX, Farano, IranServer, Made In Iran, Part Software Group). Ask me about any specific project, his design systems work, AI workflow, research process, or credentials!";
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
          <input
            type="text"
            id="ai-input"
            class="chat-composer__input"
            placeholder="${isFa ? "سوالی درباره رزومه یا پروژه‌ها بپرسید..." : "Ask about experience, projects, skills..."}"
            autocomplete="off"
          />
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
            placeholder="${isFa ? "نام شما (اختیاری)" : "Your name (optional)"}"
            autocomplete="name"
          />
          <div style="display:flex;gap:8px;width:100%;">
            <input
              type="text"
              id="tg-input"
              class="chat-composer__input"
              placeholder="${isFa ? "پیام خود را برای علیرضا بنویسید..." : "Write a message to Alireza..."}"
              autocomplete="off"
              required
            />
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

  const appendAiMsg = (text, who) => {
    const div = document.createElement("div");
    div.className = `chat-msg chat-msg--${who}`;
    div.innerHTML = escapeHtml(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    aiFeed.appendChild(div);
    aiFeed.scrollTop = aiFeed.scrollHeight;
  };

  const handleAiQuestion = async (question, source = "input") => {
    if (!question.trim()) return;
    trackEvent("ai_question_asked", { source, question_length: question.trim().length });
    appendAiMsg(question, "user");

    // If Worker AI endpoint is configured, try live LLM first
    if (SITE_CONFIG.WORKER_URL) {
      try {
        const res = await fetch(`${SITE_CONFIG.WORKER_URL.replace(/\/$/, "")}/api/ai`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question, lang: content.lang }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data.answer) {
            appendAiMsg(data.answer, "bot");
            return;
          }
        }
      } catch {
        // Fallback seamlessly to local grounded knowledge engine
      }
    }

    window.setTimeout(() => {
      appendAiMsg(answerFromKnowledgeBase(question, content.lang), "bot");
    }, 220);
  };

  aiForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = aiInput.value.trim();
    if (!q) return;
    aiInput.value = "";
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
      .map((m) => `<div class="chat-msg chat-msg--${m.who}">${escapeHtml(m.text)}</div>`)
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
