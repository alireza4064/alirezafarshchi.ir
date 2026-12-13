/* ==========================================================================
   Authentic Figma UI3 Interactive Multi-Tab Live Workspace
   - True Figma UI3 architecture: Full-bleed #1E1E1E canvas with floating
     rounded Left Island (File/Assets, Pages, Layers), floating Right Island
     (Design / Inspect + Zoom 75/100/125% dropdown), and floating Bottom Dock
     with UI3 pill-shaped Dev Mode (</>) switch.
   - Real Hand Tool (H) drag-to-pan, Zoom (75% / 100% / 125% / Reset),
     Comment Tool (C) with edge-aware pins, and interactive Layer selection.
   ========================================================================== */

import { ICON_ARROW_UP, ICON_ARROW_UP_RIGHT, ICON_CHECK, ICON_CLOSE, ICON_RESET } from "./icons.js?v=20261213-1535";

const ASSET_V = "20261213-1535";

const FIGMA_TABS = [
  {
    id: "signal",
    tabLabel: "Signal",
    fileName: "Signal — Landing & Watchlist",
    fileSub: "5M+ Users · 3 Full Pages",
    frameLabel: "❖ Signal / Full Mobile Landing, Web Watchlist & Search",
    image: `/assets/figma/signal/01-landing-mobile.jpg?v=${ASSET_V}`,
    aspect: "16 / 10",
    defaultZoom: 0.6,
    projectSlug: "signal",
    interactiveTargets: false,
    rows: [
      [
        { id: "sig-landing", label: "01 / Signal — Mobile Landing (Full)", src: `/assets/figma/signal/01-landing-mobile.jpg?v=${ASSET_V}`, w: 360, insp: { name: "Signal / Mobile Landing", x: 0, y: 0, w: 360, h: 5611, r: 12, gap: 16, pad: 20, fillHex: "#00B59D", fillName: "signal/teal", tokenVar: "--signal-primary" } },
        { id: "sig-watchlist", label: "02 / Signal — Web Watchlist & Chart (Full)", src: `/assets/figma/signal/02-watchlist.jpg?v=${ASSET_V}`, w: 860, insp: { name: "Signal / Web Watchlist", x: 400, y: 0, w: 1920, h: 2721, r: 12, gap: 16, pad: 20, fillHex: "#00C4A7", fillName: "signal/accent", tokenVar: "--signal-accent" } },
        { id: "sig-search", label: "03 / Signal — Quick Symbol Search", src: `/assets/figma/signal/03-search.jpg?v=${ASSET_V}`, w: 860, insp: { name: "Signal / Quick Search", x: 1300, y: 0, w: 1920, h: 1080, r: 12, gap: 12, pad: 16, fillHex: "#1E293B", fillName: "ink/primary", tokenVar: "--ink" } },
      ],
    ],
    layers: [
      { id: "layer-sig-1", frameId: "sig-landing", label: "❖ 01 / Mobile Landing (Full)" },
      { id: "layer-sig-2", frameId: "sig-watchlist", label: "❖ 02 / Web Watchlist & Chart" },
      { id: "layer-sig-3", frameId: "sig-search", label: "❖ 03 / Quick Symbol Search" },
    ],
    defaultInspector: {
      name: "Signal / Mobile Landing",
      x: 0,
      y: 0,
      w: 360,
      h: 5611,
      r: 12,
      gap: 16,
      pad: 20,
      fillHex: "#00B59D",
      fillName: "signal/teal",
      tokenVar: "--signal-primary",
    },
  },
  {
    id: "iranserver",
    tabLabel: "IranServer",
    fileName: "IranServer — 6 Public Pages",
    fileSub: "Senior Product Designer · 6 Pages",
    frameLabel: "❖ IranServer / Home, Domain AI, Cloud, VPS & Managed Apps",
    image: `/assets/figma/iranserver/01-home.jpg?v=${ASSET_V}`,
    aspect: "16 / 10",
    defaultZoom: 0.55,
    projectSlug: "iranserver",
    interactiveTargets: false,
    rows: [
      [
        { id: "is-home", label: "01 / Homepage & AI Domain Search", src: `/assets/figma/iranserver/01-home.jpg?v=${ASSET_V}`, w: 740, insp: { name: "IranServer / Homepage", x: 0, y: 0, w: 1440, h: 900, r: 16, gap: 16, pad: 24, fillHex: "#165EF6", fillName: "brand/primary", tokenVar: "--primary" } },
        { id: "is-domain", label: "02 / Domain Advanced Search", src: `/assets/figma/iranserver/02-domain-search.jpg?v=${ASSET_V}`, w: 740, insp: { name: "IranServer / Domain Search", x: 780, y: 0, w: 1440, h: 900, r: 16, gap: 16, pad: 24, fillHex: "#1048C4", fillName: "brand/deep", tokenVar: "--primary-deep" } },
        { id: "is-cloud", label: "03 / Cloud Services", src: `/assets/figma/iranserver/03-cloud.jpg?v=${ASSET_V}`, w: 740, insp: { name: "IranServer / Cloud Services", x: 1560, y: 0, w: 1440, h: 900, r: 20, gap: 20, pad: 24, fillHex: "#57C1FF", fillName: "cloud/sky", tokenVar: "--accent-sky" } },
      ],
      [
        { id: "is-vps", label: "04 / Iran VPS", src: `/assets/figma/iranserver/04-vps.jpg?v=${ASSET_V}`, w: 740, insp: { name: "IranServer / Iran VPS", x: 0, y: 540, w: 1440, h: 900, r: 16, gap: 16, pad: 24, fillHex: "#165EF6", fillName: "brand/primary", tokenVar: "--primary" } },
        { id: "is-apps", label: "05 / Managed Apps Catalog", src: `/assets/figma/iranserver/05-managedapp.jpg?v=${ASSET_V}`, w: 740, insp: { name: "IranServer / Managed Apps", x: 780, y: 540, w: 1440, h: 900, r: 16, gap: 16, pad: 24, fillHex: "#0F172A", fillName: "ink/heading", tokenVar: "--ink" } },
        { id: "is-n8n", label: "06 / n8n Managed Hosting", src: `/assets/figma/iranserver/06-n8n.jpg?v=${ASSET_V}`, w: 740, insp: { name: "IranServer / n8n Hosting", x: 1560, y: 540, w: 1440, h: 900, r: 16, gap: 16, pad: 24, fillHex: "#165EF6", fillName: "brand/primary", tokenVar: "--primary" } },
      ],
    ],
    layers: [
      { id: "is-l1", frameId: "is-home", label: "❖ 01 / Homepage & AI Search" },
      { id: "is-l2", frameId: "is-domain", label: "❖ 02 / Domain Advanced Search" },
      { id: "is-l3", frameId: "is-cloud", label: "❖ 03 / Cloud Services" },
      { id: "is-l4", frameId: "is-vps", label: "❖ 04 / Iran VPS" },
      { id: "is-l5", frameId: "is-apps", label: "❖ 05 / Managed Apps Catalog" },
      { id: "is-l6", frameId: "is-n8n", label: "❖ 06 / n8n Managed Hosting" },
    ],
    defaultInspector: {
      name: "IranServer / Homepage",
      x: 0,
      y: 0,
      w: 1440,
      h: 900,
      r: 16,
      gap: 16,
      pad: 24,
      fillHex: "#165EF6",
      fillName: "brand/primary",
      tokenVar: "--primary",
    },
  },
  {
    id: "made-in-iran",
    tabLabel: "Made In Iran",
    fileName: "Made In Iran — 5 Full Pages",
    fileSub: "26 Components · 5 Surfaces",
    frameLabel: "❖ Made In Iran / Dashboard, Chat, Website, Supplier & Blog (Full)",
    image: `/assets/figma/made-in-iran/01-dashboard.jpg?v=${ASSET_V}`,
    aspect: "16 / 10",
    defaultZoom: 0.55,
    projectSlug: "made-in-iran",
    interactiveTargets: false,
    rows: [
      [
        { id: "mi-dash", label: "01 / Buyer Dashboard (Full)", src: `/assets/figma/made-in-iran/01-dashboard.jpg?v=${ASSET_V}`, w: 780, insp: { name: "Made In Iran / Buyer Dashboard", x: 0, y: 0, w: 1920, h: 1398, r: 16, gap: 20, pad: 24, fillHex: "#0B6E5C", fillName: "b2b/emerald", tokenVar: "--b2b-primary" } },
        { id: "mi-chat", label: "02 / Inquiries Chat (Full)", src: `/assets/figma/made-in-iran/02-chat.jpg?v=${ASSET_V}`, w: 780, insp: { name: "Made In Iran / Inquiries Chat", x: 820, y: 0, w: 1920, h: 1080, r: 16, gap: 16, pad: 24, fillHex: "#0B6E5C", fillName: "b2b/emerald", tokenVar: "--b2b-primary" } },
        { id: "mi-web", label: "03 / Public Marketplace (Full)", src: `/assets/figma/made-in-iran/03-website.jpg?v=${ASSET_V}`, w: 680, insp: { name: "Made In Iran / Public Website", x: 1640, y: 0, w: 1920, h: 4900, r: 14, gap: 16, pad: 24, fillHex: "#111827", fillName: "surface/dark", tokenVar: "--surface-900" } },
        { id: "mi-comp", label: "04 / Supplier Profile (Full)", src: `/assets/figma/made-in-iran/04-company.jpg?v=${ASSET_V}`, w: 680, insp: { name: "Made In Iran / Supplier Profile", x: 2360, y: 0, w: 1920, h: 3765, r: 14, gap: 16, pad: 20, fillHex: "#0B6E5C", fillName: "b2b/emerald", tokenVar: "--b2b-primary" } },
        { id: "mi-blog", label: "05 / Blog & Content (Full)", src: `/assets/figma/made-in-iran/05-blog.jpg?v=${ASSET_V}`, w: 680, insp: { name: "Made In Iran / Blog", x: 3080, y: 0, w: 1920, h: 2974, r: 14, gap: 16, pad: 20, fillHex: "#C93B43", fillName: "blog/crimson", tokenVar: "--danger" } },
      ],
    ],
    layers: [
      { id: "mi-l1", frameId: "mi-dash", label: "❖ 01 / Buyer Dashboard" },
      { id: "mi-l2", frameId: "mi-chat", label: "❖ 02 / Inquiries Chat" },
      { id: "mi-l3", frameId: "mi-web", label: "❖ 03 / Public Marketplace" },
      { id: "mi-l4", frameId: "mi-comp", label: "❖ 04 / Supplier Profile" },
      { id: "mi-l5", frameId: "mi-blog", label: "❖ 05 / Blog & Content" },
    ],
    defaultInspector: {
      name: "Made In Iran / Buyer Dashboard",
      x: 0,
      y: 0,
      w: 1920,
      h: 1398,
      r: 16,
      gap: 20,
      pad: 24,
      fillHex: "#0B6E5C",
      fillName: "b2b/emerald",
      tokenVar: "--b2b-primary",
    },
  },
  {
    id: "word-plus",
    tabLabel: "Word+",
    fileName: "Word+ — 16 Full Screens",
    fileSub: "Material 3 · Onboarding, Study & Books",
    frameLabel: "❖ Word+ / Onboarding, Personalization, Book Suggestion, Study & Library",
    image: `/assets/figma/wordplus/02-onboarding-1.jpg?v=${ASSET_V}`,
    aspect: "16 / 10",
    defaultZoom: 0.55,
    projectSlug: "word-plus",
    interactiveTargets: false,
    rows: [
      [
        { id: "wp-splash", label: "01 / Splash", src: `/assets/figma/wordplus/01-splash.jpg?v=${ASSET_V}`, w: 300, insp: { name: "Word+ / Splash", x: 0, y: 0, w: 360, h: 780, r: 24, gap: 16, pad: 20, fillHex: "#2F80ED", fillName: "m3/primary", tokenVar: "--primary" } },
        { id: "wp-onb1", label: "02 / Onboarding — Leitner", src: `/assets/figma/wordplus/02-onboarding-1.jpg?v=${ASSET_V}`, w: 300, insp: { name: "Word+ / Onboarding 1", x: 340, y: 0, w: 360, h: 780, r: 24, gap: 16, pad: 20, fillHex: "#2F80ED", fillName: "m3/primary", tokenVar: "--primary" } },
        { id: "wp-onb2", label: "03 / Onboarding — Cinema", src: `/assets/figma/wordplus/03-onboarding-2.jpg?v=${ASSET_V}`, w: 300, insp: { name: "Word+ / Onboarding 2", x: 680, y: 0, w: 360, h: 780, r: 24, gap: 16, pad: 20, fillHex: "#2F80ED", fillName: "m3/primary", tokenVar: "--primary" } },
        { id: "wp-onb3", label: "04 / Onboarding — Progress", src: `/assets/figma/wordplus/04-onboarding-3.jpg?v=${ASSET_V}`, w: 300, insp: { name: "Word+ / Onboarding 3", x: 1020, y: 0, w: 360, h: 780, r: 24, gap: 16, pad: 20, fillHex: "#2F80ED", fillName: "m3/primary", tokenVar: "--primary" } },
        { id: "wp-goal", label: "05 / Learning Goal", src: `/assets/figma/wordplus/05-goal.jpg?v=${ASSET_V}`, w: 300, insp: { name: "Word+ / Learning Goal", x: 1360, y: 0, w: 360, h: 780, r: 24, gap: 16, pad: 20, fillHex: "#2F80ED", fillName: "m3/primary", tokenVar: "--primary" } },
        { id: "wp-bookpick", label: "06 / Book Suggestion", src: `/assets/figma/wordplus/06-book-pick.jpg?v=${ASSET_V}`, w: 300, insp: { name: "Word+ / Book Suggestion", x: 1700, y: 0, w: 360, h: 780, r: 24, gap: 16, pad: 20, fillHex: "#2F80ED", fillName: "m3/primary", tokenVar: "--primary" } },
        { id: "wp-accent", label: "07 / Preferred Accent", src: `/assets/figma/wordplus/07-accent.jpg?v=${ASSET_V}`, w: 300, insp: { name: "Word+ / Preferred Accent", x: 2040, y: 0, w: 360, h: 780, r: 24, gap: 16, pad: 20, fillHex: "#2F80ED", fillName: "m3/primary", tokenVar: "--primary" } },
        { id: "wp-ready", label: "08 / Personalized Ready", src: `/assets/figma/wordplus/09-ready.jpg?v=${ASSET_V}`, w: 300, insp: { name: "Word+ / Personalized Ready", x: 2380, y: 0, w: 360, h: 780, r: 24, gap: 16, pad: 20, fillHex: "#2F80ED", fillName: "m3/primary", tokenVar: "--primary" } },
      ],
      [
        { id: "wp-home", label: "09 / Dual Study Home", src: `/assets/figma/wordplus/10-home.jpg?v=${ASSET_V}`, w: 300, insp: { name: "Word+ / Study Home", x: 0, y: 740, w: 360, h: 879, r: 24, gap: 16, pad: 20, fillHex: "#2F80ED", fillName: "m3/primary", tokenVar: "--primary" } },
        { id: "wp-flash", label: "10 / Video Flashcard", src: `/assets/figma/wordplus/11-flashcard.jpg?v=${ASSET_V}`, w: 300, insp: { name: "Word+ / Video Flashcard", x: 340, y: 740, w: 360, h: 810, r: 24, gap: 12, pad: 16, fillHex: "#1E293B", fillName: "m3/media", tokenVar: "--surface-900" } },
        { id: "wp-review", label: "11 / Review Result", src: `/assets/figma/wordplus/12-review.jpg?v=${ASSET_V}`, w: 300, insp: { name: "Word+ / Review Result", x: 680, y: 740, w: 360, h: 780, r: 24, gap: 12, pad: 20, fillHex: "#27AE60", fillName: "m3/success", tokenVar: "--success" } },
        { id: "wp-lib", label: "12 / Library & Request Book", src: `/assets/figma/wordplus/13-library.jpg?v=${ASSET_V}`, w: 300, insp: { name: "Word+ / Library", x: 1020, y: 740, w: 360, h: 1012, r: 24, gap: 16, pad: 20, fillHex: "#2F80ED", fillName: "m3/primary", tokenVar: "--primary" } },
        { id: "wp-req", label: "13 / Book Request Sheet", src: `/assets/figma/wordplus/14-request-book.jpg?v=${ASSET_V}`, w: 300, insp: { name: "Word+ / Book Request", x: 1360, y: 740, w: 360, h: 770, r: 24, gap: 16, pad: 20, fillHex: "#2F80ED", fillName: "m3/primary", tokenVar: "--primary" } },
        { id: "wp-rem", label: "14 / Daily Reminder", src: `/assets/figma/wordplus/08-reminder.jpg?v=${ASSET_V}`, w: 300, insp: { name: "Word+ / Reminder", x: 1700, y: 740, w: 360, h: 780, r: 24, gap: 16, pad: 20, fillHex: "#2F80ED", fillName: "m3/primary", tokenVar: "--primary" } },
        { id: "wp-pay", label: "15 / Premium Paywall", src: `/assets/figma/wordplus/15-paywall.jpg?v=${ASSET_V}`, w: 300, insp: { name: "Word+ / Paywall", x: 2040, y: 740, w: 360, h: 780, r: 24, gap: 16, pad: 20, fillHex: "#2F80ED", fillName: "m3/primary", tokenVar: "--primary" } },
        { id: "wp-set", label: "16 / Settings & Goal", src: `/assets/figma/wordplus/16-settings.jpg?v=${ASSET_V}`, w: 300, insp: { name: "Word+ / Settings", x: 2380, y: 740, w: 360, h: 1162, r: 24, gap: 16, pad: 20, fillHex: "#2F80ED", fillName: "m3/primary", tokenVar: "--primary" } },
      ],
    ],
    layers: [
      { id: "wp-l1", frameId: "wp-onb1", label: "❖ Onboarding Flow (01–04)" },
      { id: "wp-l2", frameId: "wp-bookpick", label: "❖ Personalization & Books" },
      { id: "wp-l3", frameId: "wp-home", label: "❖ Study, Flashcard & Review" },
      { id: "wp-l4", frameId: "wp-lib", label: "❖ Library & Book Request" },
      { id: "wp-l5", frameId: "wp-pay", label: "❖ Paywall & Settings" },
    ],
    defaultInspector: {
      name: "Word+ / Onboarding 1",
      x: 340,
      y: 0,
      w: 360,
      h: 780,
      r: 24,
      gap: 16,
      pad: 20,
      fillHex: "#2F80ED",
      fillName: "m3/primary",
      tokenVar: "--primary",
    },
  },
  {
    id: "pulse",
    tabLabel: "Pulse",
    fileName: "Pulse — 3 Full Web Pages",
    fileSub: "Responsive Website · Full Height",
    frameLabel: "❖ Pulse / Landing Hero, Search Results & Full Blog Page",
    image: `/assets/figma/pulse/01-hero.jpg?v=${ASSET_V}`,
    aspect: "16 / 10",
    defaultZoom: 0.55,
    projectSlug: "pulse",
    interactiveTargets: false,
    rows: [
      [
        { id: "pl-hero", label: "01 / Pulse — Landing Hero (Full)", src: `/assets/figma/pulse/01-hero.jpg?v=${ASSET_V}`, w: 860, insp: { name: "Pulse / Landing Hero", x: 0, y: 0, w: 1920, h: 954, r: 16, gap: 20, pad: 24, fillHex: "#7C3AED", fillName: "pulse/violet", tokenVar: "--brand-violet" } },
        { id: "pl-search", label: "02 / Pulse — Search Results (Full)", src: `/assets/figma/pulse/02-search.jpg?v=${ASSET_V}`, w: 860, insp: { name: "Pulse / Search Results", x: 900, y: 0, w: 1920, h: 1334, r: 16, gap: 16, pad: 24, fillHex: "#A78BFA", fillName: "pulse/lavender", tokenVar: "--accent-lavender" } },
        { id: "pl-blog", label: "03 / Pulse — Full Blog Portal", src: `/assets/figma/pulse/03-blog.jpg?v=${ASSET_V}`, w: 780, insp: { name: "Pulse / Full Blog", x: 1800, y: 0, w: 1920, h: 4192, r: 16, gap: 20, pad: 24, fillHex: "#18181B", fillName: "surface/dark", tokenVar: "--ink" } },
      ],
    ],
    layers: [
      { id: "pl-l1", frameId: "pl-hero", label: "❖ 01 / Landing Hero (Full)" },
      { id: "pl-l2", frameId: "pl-search", label: "❖ 02 / Search Results (Full)" },
      { id: "pl-l3", frameId: "pl-blog", label: "❖ 03 / Full Blog Portal" },
    ],
    defaultInspector: {
      name: "Pulse / Landing Hero",
      x: 0,
      y: 0,
      w: 1920,
      h: 954,
      r: 16,
      gap: 20,
      pad: 24,
      fillHex: "#7C3AED",
      fillName: "pulse/violet",
      tokenVar: "--brand-violet",
    },
  },
  {
    id: "gol-ya-pooch",
    tabLabel: "Gol ya Pooch 🔒",
    fileName: "Gol ya Pooch — Preview (2 of 24)",
    fileSub: "Access-Limited · Request Full Figma View",
    frameLabel: "❖ Gol ya Pooch / Limited Preview · Full 24-Screen File Requires Approval",
    image: `/assets/figma/gol-ya-pooch/01-main-screen.jpg?v=${ASSET_V}`,
    aspect: "16 / 9",
    defaultZoom: 0.48,
    projectSlug: "gol-ya-pooch",
    interactiveTargets: false,
    lockedFullView: {
      totalScreens: 24,
      lockedCount: 22,
      slug: "gol-ya-pooch",
    },
    rows: [
      [
        { id: "gyp-main", label: "01 / Main Screen (Preview)", src: `/assets/figma/gol-ya-pooch/01-main-screen.jpg?v=${ASSET_V}`, w: 720, insp: { name: "Gol ya Pooch / Main Screen", x: 0, y: 0, w: 1280, h: 720, r: 16, gap: 16, pad: 24, fillHex: "#3E6E60", fillName: "game/teal", tokenVar: "--game-teal" } },
        { id: "gyp-mode", label: "02 / Choose Mode (Preview)", src: `/assets/figma/gol-ya-pooch/03-choose-mode.jpg?v=${ASSET_V}`, w: 720, insp: { name: "Gol ya Pooch / Choose Mode", x: 760, y: 0, w: 1280, h: 720, r: 16, gap: 16, pad: 24, fillHex: "#9C2F2B", fillName: "game/crimson", tokenVar: "--accent-red" } },
      ],
    ],
    layers: [
      { id: "gyp-l1", frameId: "gyp-main", label: "❖ 01 / Main Screen (Preview)" },
      { id: "gyp-l2", frameId: "gyp-mode", label: "❖ 02 / Choose Mode (Preview)" },
      { id: "gyp-l3", frameId: "gyp-locked", label: "🔒 +22 Screens (Request Access)" },
    ],
    defaultInspector: {
      name: "Gol ya Pooch / Main Screen",
      x: 0,
      y: 0,
      w: 1280,
      h: 720,
      r: 16,
      gap: 16,
      pad: 24,
      fillHex: "#3E6E60",
      fillName: "game/teal",
      tokenVar: "--game-teal",
    },
  },
];

const DASHIFY_TARGETS = [
  {
    id: "sig-chart",
    layerId: "layer-chart",
    name: "Frame / Signal Landing Hero",
    box: { left: 2.5, top: 5.2, width: 20.0, height: 90.5 },
    cursorAim: { x: 12.5, y: 40.0 },
    inspector: {
      x: 90,
      y: 110,
      w: 720,
      h: 1900,
      r: 12,
      gap: 16,
      pad: 20,
      fillHex: "#00B59D",
      fillName: "signal/teal",
      tokenVar: "--signal-primary",
    },
    dim: "720 × 1900",
    showGuide: false,
  },
  {
    id: "sig-watchlist",
    layerId: "layer-watchlist",
    name: "Frame / Signal Landing Features",
    box: { left: 24.2, top: 5.2, width: 20.0, height: 90.5 },
    cursorAim: { x: 34.0, y: 44.0 },
    inspector: {
      x: 870,
      y: 110,
      w: 720,
      h: 1900,
      r: 12,
      gap: 16,
      pad: 20,
      fillHex: "#00C4A7",
      fillName: "signal/accent",
      tokenVar: "--signal-accent",
    },
    dim: "720 × 1900",
    showGuide: true,
  },
  {
    id: "sig-orderbook",
    layerId: "layer-orderbook",
    name: "Frame / Web Watchlist & Chart",
    box: { left: 46.1, top: 5.2, width: 51.4, height: 54.0 },
    cursorAim: { x: 71.0, y: 31.0 },
    inspector: {
      x: 1660,
      y: 110,
      w: 1850,
      h: 1135,
      r: 12,
      gap: 12,
      pad: 16,
      fillHex: "#00B59D",
      fillName: "signal/teal",
      tokenVar: "--signal-primary",
    },
    dim: "1850 × 1135",
    showGuide: false,
  },
  {
    id: "sig-symbol",
    layerId: "layer-symbol",
    name: "Frame / Quick Symbol Search",
    box: { left: 46.1, top: 62.9, width: 51.4, height: 32.9 },
    cursorAim: { x: 71.0, y: 78.0 },
    inspector: {
      x: 1660,
      y: 1320,
      w: 1850,
      h: 690,
      r: 12,
      gap: 12,
      pad: 16,
      fillHex: "#1E293B",
      fillName: "ink/primary",
      tokenVar: "--ink",
    },
    dim: "1850 × 690",
    showGuide: false,
  },
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildCssSnippet(data) {
  const tokenVar = data.tokenVar || "--primary";
  const gap = data.gap ?? 16;
  const pad = data.pad ?? 20;
  return [
    `/* ${data.name} */`,
    `${tokenVar}: ${data.fillHex};`,
    `display: flex;`,
    `gap: ${gap}px;`,
    `padding: ${pad}px;`,
    `width: ${data.w}px;`,
    `height: ${data.h}px;`,
    `border-radius: ${data.r}px;`,
    `background: var(${tokenVar});`,
  ].join("\n");
}

function buildCssHtml(data) {
  const tokenVar = data.tokenVar || "--primary";
  const gap = data.gap ?? 16;
  const pad = data.pad ?? 20;
  return [
    `<span class="fg-tok-var">${tokenVar}</span>: <span class="fg-tok-val">${data.fillHex}</span>;`,
    `<span class="fg-tok-prop">display</span>: <span class="fg-tok-val">flex</span>;`,
    `<span class="fg-tok-prop">gap</span>: <span class="fg-tok-num">${gap}px</span>;`,
    `<span class="fg-tok-prop">padding</span>: <span class="fg-tok-num">${pad}px</span>;`,
    `<span class="fg-tok-prop">width</span>: <span class="fg-tok-num">${data.w}px</span>;`,
    `<span class="fg-tok-prop">height</span>: <span class="fg-tok-num">${data.h}px</span>;`,
    `<span class="fg-tok-prop">border-radius</span>: <span class="fg-tok-num">${data.r}px</span>;`,
    `<span class="fg-tok-prop">background</span>: <span class="fg-tok-fn">var</span>(<span class="fg-tok-var">${tokenVar}</span>);`,
  ].join("\n");
}

function renderBoardFramesHtml(tab, lang = "en") {
  if (!tab?.rows?.length) return "";
  const isFa = lang === "fa";
  let idx = 0;
  const rowsHtml = tab.rows
    .map(
      (row) => `
      <div class="fg-board-row">
        ${row
          .map((frame) => {
            const isFirst = idx === 0;
            idx++;
            return `
              <figure
                class="fg-frame ${isFirst ? "is-selected" : ""}"
                data-frame-id="${frame.id}"
                style="width:${frame.w}px;"
              >
                <figcaption class="fg-frame__label">
                  <span>${frame.label}</span>
                  <span>${frame.insp.w} × ${frame.insp.h}</span>
                </figcaption>
                <img
                  class="fg-frame__img"
                  src="${frame.src}"
                  alt="${frame.label}"
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                />
              </figure>
            `;
          })
          .join("")}
        ${
          tab.lockedFullView
            ? `
          <div class="fg-frame fg-locked-frame" data-frame-id="gyp-locked" style="width:720px;" dir="${isFa ? "rtl" : "ltr"}">
            <div class="fg-frame__label" dir="ltr">
              <span>🔒 Full File Locked · +${tab.lockedFullView.lockedCount} More Screens</span>
              <span>${tab.lockedFullView.totalScreens} Total Frames</span>
            </div>
            <div class="fg-locked-card">
              <div class="fg-locked-card__badge">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="5" y="11" width="14" height="9" rx="2.5" stroke="currentColor" stroke-width="1.8"/>
                  <path d="M8.5 11V8C8.5 6.067 10.067 4.5 12 4.5C13.933 4.5 15.5 6.067 15.5 8V11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
                </svg>
              </div>
              <h3 class="fg-locked-card__title">
                ${isFa ? "مشاهده کامل فایل فیگما (۲۴ صفحه)" : "Full Interactive Figma File (24 Screens)"}
              </h3>
              <p class="fg-locked-card__desc">
                ${
                  isFa
                    ? "این بازی با تصمیم سرمایه‌گذار منتشر نشد. برای مشاهده کامل تمام اسکرین‌ها، سیستم کارت‌ها و فلوهای بازی در صفحه تمام‌صفحه، درخواست دسترسی ثبت کنید تا لینک اختصاصی برایتان ایمیل شود."
                    : "This game was unreleased by investor decision. Request access to receive an email with your private link to explore all 24 screens, card mechanics, and flows in Full View."
                }
              </p>
              <a class="fg-locked-card__cta" href="/${lang}/figma/${tab.lockedFullView.slug}/">
                ${isFa ? "درخواست دسترسی و مشاهده کامل ←" : "Request Full Figma Access →"}
              </a>
            </div>
          </div>
        `
            : ""
        }
      </div>
    `
    )
    .join("");
  return rowsHtml;
}

export function renderHeroFigmaStage(lang = "en") {
  const initialTab = FIGMA_TABS[0];
  const initData = initialTab.defaultInspector;

  return `
    <div class="figma-ui3" id="figma-stage" data-lang="${lang}" dir="ltr" aria-label="Interactive Figma UI3 workspace showing Alireza's live design files">
      <!-- Authentic Minimal Figma Mobile App Header (Hidden on Desktop, Shown on <= 960px) -->
      <div class="fg-mob-header">
        <button type="button" class="fg-mob-icon-btn" id="fg-mob-to-recents" aria-label="Back to Recents">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M15 6L9 12L15 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>

        <button type="button" class="fg-mob-title-btn" id="fg-mob-title-trigger" aria-label="Open Recents">
          <span class="fg-mob-title" id="fg-mob-title">${initialTab.tabLabel}</span>
          <span class="fg-mob-sub" id="fg-mob-sub">${initialTab.fileSub}</span>
        </button>

        <div class="fg-mob-header-right">
          <button type="button" class="fg-mob-icon-btn" id="fg-mob-btn-comment" aria-label="Toggle comments" aria-pressed="false">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 4.5C16.14 4.5 19.5 7.63 19.5 11.5C19.5 15.37 16.14 18.5 12 18.5H5.5L7.3 15.1C5.55 13.95 4.5 12.8 4.5 11.5C4.5 7.63 7.86 4.5 12 4.5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
            </svg>
          </button>
          <button type="button" class="fg-mob-icon-btn" id="fg-mob-btn-more" aria-label="File info and inspect" aria-expanded="false">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="6" cy="12" r="1.6" fill="currentColor"/>
              <circle cx="12" cy="12" r="1.6" fill="currentColor"/>
              <circle cx="18" cy="12" r="1.6" fill="currentColor"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- Authentic Figma Desktop / Web File Tab Bar -->
      <div class="fg-tabbar">
        <div class="fg-tabs" role="tablist" aria-label="Figma Project Files">
          <span class="fg-figma-mark" aria-hidden="true">
            <svg width="11" height="15" viewBox="0 0 38 57" fill="none">
              <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" fill="#1ABCFE"/>
              <path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z" fill="#0ACF83"/>
              <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262"/>
              <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E"/>
              <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF"/>
            </svg>
          </span>
          ${FIGMA_TABS.map(
            (tab, i) => `
            <button
              type="button"
              role="tab"
              class="fg-tab ${i === 0 ? "fg-tab--active" : ""}"
              data-figma-tab="${tab.id}"
              aria-selected="${i === 0 ? "true" : "false"}"
            >
              <i class="fg-tab-dot" aria-hidden="true"></i>
              <span>${tab.tabLabel}</span>
            </button>
          `
          ).join("")}
        </div>
      </div>

      <!-- True Figma UI3 Workspace: Full-Bleed Flat #1E1E1E Canvas + Floating Rounded Islands -->
      <div class="fg-workspace">
        <!-- Full-Bleed Interactive Canvas -->
        <div class="fg-canvas is-multi-canvas" id="figma-canvas">
          <!-- Active Tool Toast Pill -->
          <div class="fg-tool-toast" id="fg-tool-toast" aria-live="polite"></div>

          <!-- Visitor Multiplayer "Guest" Cursor -->
          <div class="fg-guest-cursor" id="figma-guest-cursor" aria-hidden="true">
            <svg width="17" height="19" viewBox="0 0 16 18" fill="none">
              <path d="M1.5 1.5L6.3 15.6L8.7 9.8L14.5 7.6L1.5 1.5Z" fill="#0ACF83" stroke="#FFFFFF" stroke-width="1.35" stroke-linejoin="round"/>
            </svg>
            <span class="fg-guest-tag">Guest</span>
          </div>

          <!-- Artboard Container (Pan & Zoom Target) -->
          <div class="fg-artboard-block" id="fg-artboard-block">
            <div class="fg-artboard-label-row">
              <div class="fg-artboard-label" id="fg-artboard-label">${initialTab.frameLabel}</div>
              <span class="fg-mob-zoom-readout" id="fg-mob-zoom-readout">100%</span>
            </div>

            <div class="fg-artboard" id="fg-artboard" style="aspect-ratio:${initialTab.aspect};">
              <div class="fg-board-frames" id="fg-board-frames">
                ${renderBoardFramesHtml(initialTab, lang)}
              </div>
              <img
                class="fg-artboard-img"
                id="fg-artboard-img"
                src="${initialTab.image}"
                alt="${initialTab.fileName}"
                draggable="false"
                fetchpriority="high"
              />

              <!-- Interactive Hit Targets for Dashify -->
              <div id="fg-hotspots-layer">
                ${DASHIFY_TARGETS.map(
                  (t) => `
                  <div
                    class="fg-hotspot"
                    data-target-id="${t.id}"
                    style="left:${t.box.left}%;top:${t.box.top}%;width:${t.box.width}%;height:${t.box.height}%;"
                  ></div>
                `
                ).join("")}
              </div>

              <div class="fg-hover-box" id="fg-hover-box" aria-hidden="true"></div>

              <div class="fg-select-box" id="fg-select-box" aria-hidden="true">
                <i class="fg-h tl"></i><i class="fg-h tr"></i><i class="fg-h bl"></i><i class="fg-h br"></i>
                <span class="fg-dim-pill" id="fg-dim-pill">248 × 148</span>
              </div>

              <div class="fg-smart-guide" id="fg-smart-guide" aria-hidden="true">
                <span class="fg-smart-line"></span>
                <span class="fg-smart-pill">16</span>
              </div>

              <!-- Interactive Comment Pins Layer -->
              <div class="fg-comments-layer" id="fg-comments-layer"></div>

              <!-- Floating Comment Composer Popover (Strictly hidden when [hidden]) -->
              <form class="fg-comment-composer" id="fg-comment-composer" hidden>
                <input
                  type="text"
                  id="fg-comment-input"
                  maxlength="140"
                  autocomplete="off"
                  placeholder="${lang === "fa" ? "کامنت خود را بنویسید..." : "Add a comment..."}"
                />
                <button type="submit" class="fg-comment-submit" aria-label="Post comment">${ICON_ARROW_UP}</button>
              </form>

              <div class="fg-alireza-cursor" id="fg-alireza-cursor" aria-hidden="true">
                <svg width="17" height="19" viewBox="0 0 16 18" fill="none">
                  <path d="M1.5 1.5L6.3 15.6L8.7 9.8L14.5 7.6L1.5 1.5Z" fill="#0D99FF" stroke="#FFFFFF" stroke-width="1.35" stroke-linejoin="round"/>
                </svg>
                <span class="fg-alireza-tag">Alireza</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Floating Left Island (True UI3 Detached Panel) -->
        <aside class="fg-island fg-left" aria-label="Layers panel">
          <div class="fg-file-head">
            <div class="fg-file-name" id="fg-file-name">${initialTab.fileName} ▾</div>
            <div class="fg-file-sub" id="fg-file-sub">${initialTab.fileSub}</div>
          </div>

          <div class="fg-left-tabs" aria-hidden="true">
            <span class="is-active">File</span>
            <span>Assets</span>
          </div>

          <div class="fg-section-head">
            <span>Pages</span>
          </div>
          <div class="fg-page fg-page--active">Final Design</div>
          <div class="fg-page">Components</div>
          <div class="fg-page">Design Tokens</div>

          <div class="fg-section-head" style="margin-top:8px;">
            <span>Layers</span>
          </div>
          <div class="fg-layer fg-layer--frame">▾ # Main Artboard</div>
          <div id="fg-layers-list">
            ${initialTab.layers
              .map(
                (l, i) =>
                  `<button type="button" class="fg-layer fg-layer--comp ${i === 0 ? "is-selected" : ""}" id="${l.id}" data-layer-idx="${i}">${l.label}</button>`
              )
              .join("")}
          </div>
        </aside>

        <!-- Floating Right Island (True UI3 Detached Inspector + Zoom Dropdown) -->
        <aside class="fg-island fg-right" aria-label="Design and Dev Mode inspector">
          <div class="fg-right-top">
            <div class="fg-avatars" aria-hidden="true">
              <span class="fg-av fg-av--owner" title="Alireza Farshchi">AF</span>
              <span class="fg-av fg-av--guest" id="figma-guest-avatar" title="Guest (You)">G</span>
            </div>
            <div class="fg-right-actions">
              <span class="fg-share-btn" aria-hidden="true">Share</span>
            </div>
          </div>

          <div class="fg-right-tabs">
            <button type="button" class="fg-rtab is-active" id="fg-rtab-design">Design</button>
            <button type="button" class="fg-rtab" id="fg-rtab-inspect">Inspect</button>

            <!-- Native UI3 Zoom Dropdown in Right Panel Header -->
            <div class="fg-zoom-wrap">
              <button type="button" class="fg-zoom-trigger" id="fg-zoom-trigger" aria-expanded="false" aria-haspopup="menu">
                <span id="fg-zoom-readout">100%</span>
                <span aria-hidden="true">▾</span>
              </button>
              <div class="fg-zoom-menu" id="fg-zoom-menu" role="menu" hidden>
                <button type="button" class="fg-zoom-opt" data-zoom="0.35" role="menuitem">Zoom to 35%</button>
                <button type="button" class="fg-zoom-opt" data-zoom="0.5" role="menuitem">Zoom to 50%</button>
                <button type="button" class="fg-zoom-opt" data-zoom="0.75" role="menuitem">Zoom to 75%</button>
                <button type="button" class="fg-zoom-opt is-active" data-zoom="1" role="menuitem">Zoom to 100%</button>
                <button type="button" class="fg-zoom-opt" data-zoom="1.5" role="menuitem">Zoom to 150%</button>
                <button type="button" class="fg-zoom-opt" data-zoom="2" role="menuitem">Zoom to 200%</button>
                <div class="fg-zoom-divider"></div>
                <button type="button" class="fg-zoom-opt" id="fg-zoom-reset" role="menuitem"><span>Reset view</span> ${ICON_RESET}</button>
              </div>
            </div>
          </div>

          <!-- Design Mode Inspector -->
          <div id="fg-design-panel">
            <div class="fg-insp-block">
              <div class="fg-insp-title" id="insp-name">${initData.name}</div>
              <div class="fg-insp-label">Position & Layout</div>
              <div class="fg-insp-grid">
                <span>X <em id="insp-x">${initData.x}</em></span>
                <span>Y <em id="insp-y">${initData.y}</em></span>
                <span>W <em id="insp-w">${initData.w}</em></span>
                <span>H <em id="insp-h">${initData.h}</em></span>
                <span>R <em id="insp-r">${initData.r}</em></span>
                <span>Op <em>100%</em></span>
              </div>
            </div>

            <div class="fg-insp-block">
              <div class="fg-insp-label">Fill</div>
              <div class="fg-fill-row">
                <span class="fg-swatch" id="insp-swatch" style="background:${initData.fillHex};"></span>
                <span id="insp-fill-hex">${initData.fillHex}</span>
                <em id="insp-fill-name">${initData.fillName}</em>
              </div>
            </div>

            <div class="fg-insp-block" id="fg-project-link-wrap" hidden>
              <a class="fg-open-project-btn" id="fg-open-project-btn" href="/${lang}/work/">
                <span>${lang === "fa" ? "بررسی پروژه" : "Open project overview"}</span> ${ICON_ARROW_UP_RIGHT}
              </a>
            </div>

            <div class="fg-insp-block">
              <div class="fg-insp-label">Auto Layout</div>
              <div class="fg-al-row">
                <span id="insp-gap">→ ${initData.gap}</span>
                <span id="insp-pad">⊞ ${initData.pad}</span>
              </div>
            </div>
          </div>

          <!-- Dev Mode Inspect / CSS Tokens Panel -->
          <div id="fg-dev-panel" hidden>
            <div class="fg-dev-badge">
              <span class="fg-dev-dot" aria-hidden="true"></span>
              <span>DEV MODE · CSS</span>
            </div>

            <div class="fg-insp-block">
              <div class="fg-insp-title" id="dev-node-name">${initData.name}</div>
              <div class="fg-token-chips" id="dev-token-chips">
                <span>${initData.tokenVar}</span>
                <span>radius/${initData.r}</span>
                <span>space/${initData.gap}</span>
              </div>
            </div>

            <div class="fg-insp-block">
              <div class="fg-dev-code-head">
                <span class="fg-insp-label" style="margin:0;">CSS Tokens</span>
                <button type="button" class="fg-copy-css-btn" id="fg-copy-css-btn">Copy</button>
              </div>
              <pre class="fg-dev-code"><code id="dev-css-code">${buildCssHtml(initData)}</code></pre>
            </div>
          </div>
        </aside>

        <!-- Authentic Figma UI3 Floating Bottom Toolbar + Pill Dev Mode Switch -->
        <div class="fg-bottom-dock" role="toolbar" aria-label="Figma Tools">
          <button type="button" class="fg-dock-btn fg-dock-btn--active" data-tool="move" title="Move (V)" aria-pressed="true">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3.5 2L13 8.2L8.4 9.1L6.2 13.5L3.5 2Z" fill="currentColor"/></svg>
          </button>
          <button type="button" class="fg-dock-btn" data-tool="hand" title="Hand / Pan (H)" aria-pressed="false">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M5.2 8.2V4.3C5.2 3.7 5.7 3.2 6.3 3.2C6.9 3.2 7.3 3.7 7.3 4.3V7.2M7.3 6.8V3.5C7.3 2.9 7.8 2.4 8.4 2.4C9 2.4 9.4 2.9 9.4 3.5V7.2M9.4 6.8V4.2C9.4 3.6 9.9 3.1 10.5 3.1C11.1 3.1 11.5 3.6 11.5 4.2V8.8C11.5 11.4 9.8 13.4 7.4 13.4C5.4 13.4 4.1 12.1 3.2 10.3L2.5 8.9C2.2 8.3 2.5 7.6 3.1 7.4C3.7 7.2 4.3 7.5 4.6 8L5.2 9.1" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <button type="button" class="fg-dock-btn" data-tool="comment" title="Comment (C)" aria-pressed="false">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M8 2.8A5 5 0 0 1 13 7.8C13 10.6 10.8 12.8 8 12.8H3.2L4.4 10.3A5 5 0 0 1 8 2.8Z" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"/></svg>
          </button>

          <span class="fg-dock-sep" aria-hidden="true"></span>

          <!-- Quick Zoom Cycle Pill inside Bottom Dock (accessible on all viewports) -->
          <div class="fg-dock-zoom" role="group" aria-label="Zoom">
            <button type="button" class="fg-dz-btn" id="fg-zoom-out" title="Zoom Out (-)" aria-label="Zoom out">−</button>
            <button type="button" class="fg-dz-btn" data-zoom="0.5">50%</button>
            <button type="button" class="fg-dz-btn" data-zoom="0.75">75%</button>
            <button type="button" class="fg-dz-btn is-active" data-zoom="1">100%</button>
            <button type="button" class="fg-dz-btn" data-zoom="1.5">150%</button>
            <button type="button" class="fg-dz-btn" id="fg-zoom-in" title="Zoom In (+)" aria-label="Zoom in">+</button>
          </div>

          <span class="fg-dock-sep" aria-hidden="true"></span>

          <!-- Authentic UI3 Pill-Shaped Dev Mode Toggle Switch -->
          <button type="button" class="fg-dev-switch" id="fg-dev-toggle" title="Toggle Dev Mode (Shift+D)" aria-pressed="false">
            <span class="fg-dev-switch__opt fg-dev-switch__opt--design" aria-hidden="true">
              <svg width="11" height="11" viewBox="0 0 16 16" fill="none"><path d="M3 13L5.2 6.8L11.5 2.5L13.5 4.5L9.2 10.8L3 13Z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/></svg>
            </span>
            <span class="fg-dev-switch__opt fg-dev-switch__opt--code" aria-hidden="true">&lt;/&gt;</span>
          </button>
        </div>
        <!-- Quiet Floating Bottom Pill (Authentic Figma Mobile App, Hidden on Desktop) -->
        <div class="fg-mob-pill" role="toolbar" aria-label="Figma Mobile Quick Controls">
          <button type="button" class="fg-mob-pill-nav" id="fg-mob-prev" aria-label="Previous file">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M15 6L9 12L15 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <span class="fg-mob-pill-count" id="fg-mob-counter">1 / ${FIGMA_TABS.length}</span>
          <button type="button" class="fg-mob-pill-nav" id="fg-mob-next" aria-label="Next file">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 6L15 12L9 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <span class="fg-mob-pill-sep" aria-hidden="true"></span>
          <button type="button" class="fg-mob-pill-inspect" id="fg-mob-btn-inspect" aria-expanded="false">Inspect</button>
        </div>
      </div>

      <!-- Authentic Figma Mobile "Recents" File Browser Screen (Hidden on Desktop, Slides in on <= 960px) -->
      <div class="fg-mob-recents-screen" id="fg-mob-recents-screen" aria-hidden="true">
        <div class="fg-mob-recents-head">
          <div class="fg-mob-recents-brand">
            <svg width="11" height="15" viewBox="0 0 38 57" fill="none" aria-hidden="true">
              <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" fill="#1ABCFE"/>
              <path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z" fill="#0ACF83"/>
              <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262"/>
              <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E"/>
              <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF"/>
            </svg>
            <span>Recents</span>
          </div>
          <button type="button" class="fg-mob-recents-av" id="fg-mob-recents-close" aria-label="Return to canvas">AF</button>
        </div>

        <div class="fg-mob-recents-grid" id="fg-mob-recents-grid">
          ${FIGMA_TABS.map(
            (tab, i) => `
            <button type="button" class="fg-mob-recent-card ${i === 0 ? "is-active" : ""}" data-mob-recent-tab="${tab.id}">
              <div class="fg-mob-recent-thumb">
                <img src="${tab.image}" alt="${tab.fileName}" loading="lazy" draggable="false" />
              </div>
              <div class="fg-mob-recent-meta">
                <strong>${tab.tabLabel}</strong>
                <span>${tab.fileSub}</span>
              </div>
            </button>
          `
          ).join("")}
        </div>

        <div class="fg-mob-recents-nav" aria-hidden="true">
          <span class="is-active">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.9"/><path d="M12 8V12L15 14" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>
            <em>Recents</em>
          </span>
          <span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.8"/><path d="M16 16L20 20" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
            <em>Search</em>
          </span>
          <button type="button" class="fg-mob-recents-mirror" id="fg-mob-mirror-btn">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" stroke-width="1.8"/><path d="M9 12H15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
            <em>Mirror</em>
          </button>
        </div>
      </div>

      <!-- Native iOS-Style Slide-Up Minimal Inspect Sheet (Closed by default, Hidden on Desktop) -->
      <div class="fg-mob-backdrop" id="fg-mob-backdrop"></div>
      <div class="fg-mobile-sheet" id="fg-mobile-sheet" aria-hidden="true">
        <div class="fg-mobile-sheet__handle" aria-hidden="true"></div>
        <div class="fg-mobile-sheet__head">
          <div class="min-w-0">
            <div class="fg-insp-title" id="dev-mobile-name" style="margin-bottom:2px;">${initData.name}</div>
            <div class="fg-mob-sheet-sub" id="fg-mob-sheet-sub">${initialTab.fileSub} · ${initData.w} × ${initData.h}</div>
          </div>
          <button type="button" class="fg-mob-sheet-close" id="fg-mob-inspect-close" aria-label="Close inspect sheet">${ICON_CLOSE}</button>
        </div>

        <div class="fg-mob-props-row">
          <span class="fg-mob-prop-chip" id="fg-mob-prop-size">${initData.w} × ${initData.h}</span>
          <span class="fg-mob-prop-chip" id="fg-mob-prop-radius">R ${initData.r}</span>
          <span class="fg-mob-prop-chip fg-mob-prop-fill">
            <i class="fg-swatch" id="fg-mob-prop-swatch" style="background:${initData.fillHex};"></i>
            <em id="fg-mob-prop-hex">${initData.fillHex}</em>
          </span>
          <button type="button" class="fg-mob-copy-chip" id="fg-mobile-copy-btn">Copy CSS</button>
        </div>

        <a class="fg-open-project-btn fg-mob-open-project" id="fg-mobile-project-btn" href="/${lang}/work/">
          <span id="fg-mobile-project-label">${lang === "fa" ? "مشاهده همه پروژه‌ها" : "Explore All Projects"}</span> ${ICON_ARROW_UP_RIGHT}
        </a>
      </div>
    </div>
  `;
}

export function initHeroFigmaStage() {
  const stage = document.getElementById("figma-stage");
  const canvas = document.getElementById("figma-canvas");
  const artboardBlock = document.getElementById("fg-artboard-block");
  const artboard = document.getElementById("fg-artboard");
  const artboardImg = document.getElementById("fg-artboard-img");
  const artboardLabel = document.getElementById("fg-artboard-label");
  const hotspotsLayer = document.getElementById("fg-hotspots-layer");
  const fileNameEl = document.getElementById("fg-file-name");
  const fileSubEl = document.getElementById("fg-file-sub");
  const layersListEl = document.getElementById("fg-layers-list");
  const projectLinkWrap = document.getElementById("fg-project-link-wrap");
  const projectLinkBtn = document.getElementById("fg-open-project-btn");
  const guestCursor = document.getElementById("figma-guest-cursor");
  const alirezaCursor = document.getElementById("fg-alireza-cursor");
  const hoverBox = document.getElementById("fg-hover-box");
  const selectBox = document.getElementById("fg-select-box");
  const dimPill = document.getElementById("fg-dim-pill");
  const smartGuide = document.getElementById("fg-smart-guide");

  const devToggleBtn = document.getElementById("fg-dev-toggle");
  const designTabBtn = document.getElementById("fg-rtab-design");
  const inspectTabBtn = document.getElementById("fg-rtab-inspect");
  const designPanel = document.getElementById("fg-design-panel");
  const devPanel = document.getElementById("fg-dev-panel");
  const devNodeName = document.getElementById("dev-node-name");
  const devTokenChips = document.getElementById("dev-token-chips");
  const devCssCode = document.getElementById("dev-css-code");
  const copyCssBtn = document.getElementById("fg-copy-css-btn");
  const mobileSheet = document.getElementById("fg-mobile-sheet");
  const mobileBackdrop = document.getElementById("fg-mob-backdrop");
  const mobileDevName = document.getElementById("dev-mobile-name");
  const mobileSheetSub = document.getElementById("fg-mob-sheet-sub");
  const mobileCopyBtn = document.getElementById("fg-mobile-copy-btn");
  const mobilePropSize = document.getElementById("fg-mob-prop-size");
  const mobilePropRadius = document.getElementById("fg-mob-prop-radius");
  const mobilePropSwatch = document.getElementById("fg-mob-prop-swatch");
  const mobilePropHex = document.getElementById("fg-mob-prop-hex");
  const mobileProjectBtn = document.getElementById("fg-mobile-project-btn");
  const mobileProjectLabel = document.getElementById("fg-mobile-project-label");
  const mobileInspectClose = document.getElementById("fg-mob-inspect-close");

  const mobTitleEl = document.getElementById("fg-mob-title");
  const mobSubEl = document.getElementById("fg-mob-sub");
  const mobZoomReadout = document.getElementById("fg-mob-zoom-readout");
  const mobToRecentsBtn = document.getElementById("fg-mob-to-recents");
  const mobTitleTrigger = document.getElementById("fg-mob-title-trigger");
  const mobCommentBtn = document.getElementById("fg-mob-btn-comment");
  const mobMoreBtn = document.getElementById("fg-mob-btn-more");
  const mobInspectBtn = document.getElementById("fg-mob-btn-inspect");
  const mobPrevBtn = document.getElementById("fg-mob-prev");
  const mobNextBtn = document.getElementById("fg-mob-next");
  const mobCounterEl = document.getElementById("fg-mob-counter");
  const mobRecentsScreen = document.getElementById("fg-mob-recents-screen");
  const mobRecentsClose = document.getElementById("fg-mob-recents-close");
  const mobMirrorBtn = document.getElementById("fg-mob-mirror-btn");

  const zoomTrigger = document.getElementById("fg-zoom-trigger");
  const zoomMenu = document.getElementById("fg-zoom-menu");
  const zoomReadout = document.getElementById("fg-zoom-readout");
  const zoomResetBtn = document.getElementById("fg-zoom-reset");
  const toolToast = document.getElementById("fg-tool-toast");

  const commentsLayer = document.getElementById("fg-comments-layer");
  const commentComposer = document.getElementById("fg-comment-composer");
  const commentInput = document.getElementById("fg-comment-input");

  if (!stage || !canvas || !artboard || !alirezaCursor || !selectBox) return;

  const lang = stage.getAttribute("data-lang") === "fa" ? "fa" : "en";
  let activeTabId = "dashify";
  let activeTool = "move"; // "move" | "hand" | "comment"
  let isDevMode = false;
  let currentInspectorData = { ...FIGMA_TABS[0].defaultInspector };

  // Pan & Zoom State
  let zoom = 1;
  let panX = 0;
  let panY = 0;
  let isPanning = false;
  let panStartX = 0;
  let panStartY = 0;
  let panOriginX = 0;
  let panOriginY = 0;

  // Comments State (per tab)
  const commentsByTab = {
    dashify: [
      {
        id: "c-seed-1",
        x: 59.0,
        y: 23.0,
        author: "Alireza",
        initials: "AF",
        isOwner: true,
        text: lang === "fa" ? "کارت‌های KPI با توکن 16px Auto Layout ساخته شده‌اند." : "KPI cards built with 16px Auto Layout tokens.",
        open: false,
      },
    ],
  };
  let pendingCommentPos = null;
  let toastTimer = null;

  const insp = {
    name: document.getElementById("insp-name"),
    x: document.getElementById("insp-x"),
    y: document.getElementById("insp-y"),
    w: document.getElementById("insp-w"),
    h: document.getElementById("insp-h"),
    r: document.getElementById("insp-r"),
    gap: document.getElementById("insp-gap"),
    pad: document.getElementById("insp-pad"),
    swatch: document.getElementById("insp-swatch"),
    fillHex: document.getElementById("insp-fill-hex"),
    fillName: document.getElementById("insp-fill-name"),
  };

  function showToast(msg) {
    if (!toolToast) return;
    toolToast.textContent = msg;
    toolToast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toolToast.classList.remove("is-visible"), 1900);
  }

  function closeZoomMenu() {
    if (zoomMenu) zoomMenu.hidden = true;
    zoomTrigger?.setAttribute("aria-expanded", "false");
  }

  function applyTransform(animate = false) {
    if (!artboardBlock) return;
    artboardBlock.style.transition = animate ? "transform 240ms cubic-bezier(0.22, 1, 0.36, 1)" : "none";
    artboardBlock.style.transform = `translate3d(${panX.toFixed(1)}px, ${panY.toFixed(1)}px, 0) scale(${zoom})`;
    const pctLabel = `${Math.round(zoom * 100)}%`;
    if (zoomReadout) zoomReadout.textContent = pctLabel;
    if (mobZoomReadout) mobZoomReadout.textContent = pctLabel;

    stage.querySelectorAll("[data-zoom]").forEach((btn) => {
      const z = parseFloat(btn.getAttribute("data-zoom"));
      btn.classList.toggle("is-active", Math.abs(z - zoom) < 0.01);
    });
  }

  function getPanBounds() {
    const boardFramesEl = stage.querySelector("#fg-board-frames");
    const cW = canvas?.clientWidth || 1000;
    const cH = canvas?.clientHeight || 560;
    const bW = (boardFramesEl?.scrollWidth || artboard?.offsetWidth || 1200) * zoom;
    const bH = (boardFramesEl?.scrollHeight || artboard?.offsetHeight || 900) * zoom;
    const padLeft = window.innerWidth > 960 ? 228 : 16;
    const padRight = window.innerWidth > 960 ? 256 : 16;
    const maxX = Math.max(padLeft, cW - padRight - 140);
    const minX = Math.min(padLeft, cW - padRight - bW - 60);
    const maxY = 48;
    const minY = Math.min(24, cH - bH - 120);
    return { minX, maxX, minY, maxY };
  }

  function clampPan() {
    const { minX, maxX, minY, maxY } = getPanBounds();
    panX = Math.max(minX, Math.min(maxX, panX));
    panY = Math.max(minY, Math.min(maxY, panY));
  }

  function setZoom(nextZoom, animate = true) {
    zoom = Math.max(0.25, Math.min(2.5, Math.round(nextZoom * 100) / 100));
    clampPan();
    applyTransform(animate);
    closeZoomMenu();
  }

  function resetView() {
    const tab = FIGMA_TABS.find((t) => t.id === activeTabId) || FIGMA_TABS[0];
    zoom = window.innerWidth > 960 ? (tab.defaultZoom || 0.55) : 0.42;
    panX = window.innerWidth > 960 ? 228 : 16;
    panY = 20;
    applyTransform(true);
    closeZoomMenu();
  }

  function updateInspector(data) {
    currentInspectorData = data;
    if (insp.name) insp.name.textContent = data.name;
    if (insp.x) insp.x.textContent = String(data.x);
    if (insp.y) insp.y.textContent = String(data.y);
    if (insp.w) insp.w.textContent = String(data.w);
    if (insp.h) insp.h.textContent = String(data.h);
    if (insp.r) insp.r.textContent = String(data.r);
    if (insp.gap) insp.gap.textContent = `→ ${data.gap ?? 16}`;
    if (insp.pad) insp.pad.textContent = `⊞ ${data.pad ?? 20}`;
    if (insp.swatch) insp.swatch.style.background = data.fillHex;
    if (insp.fillHex) insp.fillHex.textContent = data.fillHex;
    if (insp.fillName) insp.fillName.textContent = data.fillName;

    if (devNodeName) devNodeName.textContent = data.name;
    if (devCssCode) devCssCode.innerHTML = buildCssHtml(data);
    if (mobileDevName) mobileDevName.textContent = data.name;
    const activeTabObj = FIGMA_TABS.find((t) => t.id === activeTabId);
    if (mobileSheetSub) mobileSheetSub.textContent = `${activeTabObj?.fileSub || "Design"} · ${data.w} × ${data.h}`;
    if (mobilePropSize) mobilePropSize.textContent = `${data.w} × ${data.h}`;
    if (mobilePropRadius) mobilePropRadius.textContent = `R ${data.r}`;
    if (mobilePropSwatch) mobilePropSwatch.style.background = data.fillHex;
    if (mobilePropHex) mobilePropHex.textContent = data.fillHex;
    if (devTokenChips) {
      devTokenChips.innerHTML = `
        <span>${data.tokenVar || "--primary"}</span>
        <span>radius/${data.r}</span>
        <span>space/${data.gap ?? 16}</span>
      `;
    }
  }

  let isMobSheetOpen = false;
  function setMobSheetOpen(open) {
    isMobSheetOpen = open;
    mobileSheet?.classList.toggle("is-open", open);
    mobileSheet?.setAttribute("aria-hidden", String(!open));
    mobileBackdrop?.classList.toggle("is-open", open);
    mobMoreBtn?.setAttribute("aria-expanded", String(open));
    mobInspectBtn?.setAttribute("aria-expanded", String(open));
    mobInspectBtn?.classList.toggle("is-active", open);
  }

  function setMobRecentsOpen(open) {
    if (!mobRecentsScreen) return;
    if (open) setMobSheetOpen(false);
    mobRecentsScreen.classList.toggle("is-open", open);
    mobRecentsScreen.setAttribute("aria-hidden", String(!open));
    stage.classList.toggle("is-mob-recents", open);
  }

  function setDevMode(enabled) {
    isDevMode = enabled;
    stage.classList.toggle("is-dev-mode", isDevMode);
    if (devToggleBtn) {
      devToggleBtn.classList.toggle("is-active", isDevMode);
      devToggleBtn.setAttribute("aria-pressed", String(isDevMode));
    }
    if (designPanel) designPanel.hidden = isDevMode;
    if (devPanel) devPanel.hidden = !isDevMode;
    designTabBtn?.classList.toggle("is-active", !isDevMode);
    inspectTabBtn?.classList.toggle("is-active", isDevMode);
    if (isDevMode && window.innerWidth > 960) {
      showToast(lang === "fa" ? "حالت Dev Mode فعال شد — توکن‌های CSS" : "Dev Mode ON — Inspecting CSS Tokens");
    }
  }

  function setTool(tool) {
    activeTool = tool;
    canvas.classList.toggle("is-hand-tool", tool === "hand");
    canvas.classList.toggle("is-comment-tool", tool === "comment");
    stage.classList.toggle("is-mob-comments-open", tool === "comment");
    if (hotspotsLayer) {
      hotspotsLayer.style.pointerEvents = tool === "move" ? "auto" : "none";
    }
    if (tool !== "comment") closeComposer();
    if (tool !== "move") showHover(null);

    stage.querySelectorAll("[data-tool]").forEach((btn) => {
      const isActive = btn.getAttribute("data-tool") === tool;
      btn.classList.toggle("fg-dock-btn--active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    if (mobCommentBtn) {
      const isComm = tool === "comment";
      mobCommentBtn.classList.toggle("is-active", isComm);
      mobCommentBtn.setAttribute("aria-pressed", String(isComm));
    }

    if (tool === "hand") {
      showToast(lang === "fa" ? "ابزار دست (H): بوم را بکشید و جابه‌جا کنید" : "Hand Tool (H): Drag canvas to pan");
    } else if (tool === "comment") {
      showToast(lang === "fa" ? "ابزار کامنت: روی هر جای طرح بزنید" : "Comments ON — Tap design to drop a pin");
    }
  }

  function closeComposer() {
    pendingCommentPos = null;
    if (commentComposer) {
      commentComposer.hidden = true;
      commentComposer.classList.remove("flip-x", "flip-y");
    }
    if (commentInput) commentInput.value = "";
  }

  function renderComments() {
    if (!commentsLayer) return;
    const list = commentsByTab[activeTabId] || [];
    commentsLayer.innerHTML = list
      .map((c, idx) => {
        const flipX = c.x > 58 ? "flip-x" : "";
        const flipY = c.y > 58 ? "flip-y" : "";
        return `
      <div class="fg-comment-pin ${c.open ? "is-open" : ""} ${c.isOwner ? "is-owner" : ""} ${flipX} ${flipY}" style="left:${c.x.toFixed(2)}%;top:${c.y.toFixed(2)}%;" data-comment-id="${c.id}">
        <button type="button" class="fg-pin-badge" data-pin-toggle="${c.id}" aria-label="Comment ${idx + 1}">
          ${c.initials}
        </button>
        ${
          c.open
            ? `
          <div class="fg-pin-card">
            <div class="fg-pin-card__head">
              <strong>${escapeHtml(c.author)}</strong>
              <button type="button" class="fg-pin-resolve" data-pin-resolve="${c.id}" title="Resolve comment">${ICON_CHECK}</button>
            </div>
            <p class="fg-pin-card__text">${escapeHtml(c.text)}</p>
          </div>
        `
            : ""
        }
      </div>
    `;
      })
      .join("");
  }

  commentsLayer?.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
  });

  commentsLayer?.addEventListener("click", (e) => {
    e.stopPropagation();
    const toggleBtn = e.target.closest("[data-pin-toggle]");
    if (toggleBtn) {
      closeComposer();
      const id = toggleBtn.getAttribute("data-pin-toggle");
      const list = commentsByTab[activeTabId] || [];
      list.forEach((c) => {
        c.open = c.id === id ? !c.open : false;
      });
      renderComments();
      return;
    }

    const resolveBtn = e.target.closest("[data-pin-resolve]");
    if (resolveBtn) {
      const id = resolveBtn.getAttribute("data-pin-resolve");
      commentsByTab[activeTabId] = (commentsByTab[activeTabId] || []).filter((c) => c.id !== id);
      renderComments();
    }
  });

  commentComposer?.addEventListener("pointerdown", (e) => e.stopPropagation());
  commentComposer?.addEventListener("click", (e) => e.stopPropagation());
  commentComposer?.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = (commentInput?.value || "").trim();
    if (!text || !pendingCommentPos) {
      closeComposer();
      return;
    }
    if (!commentsByTab[activeTabId]) commentsByTab[activeTabId] = [];
    commentsByTab[activeTabId].forEach((c) => {
      c.open = false;
    });
    commentsByTab[activeTabId].push({
      id: `c-${Date.now()}`,
      x: pendingCommentPos.x,
      y: pendingCommentPos.y,
      author: "Guest",
      initials: "G",
      isOwner: false,
      text,
      open: true,
    });
    closeComposer();
    renderComments();
  });

  function applyBox(el, box) {
    el.style.left = `${box.left}%`;
    el.style.top = `${box.top}%`;
    el.style.width = `${box.width}%`;
    el.style.height = `${box.height}%`;
  }

  function showHover(target) {
    if (!hoverBox) return;
    if (!target || activeTabId !== "dashify" || activeTool !== "move") {
      hoverBox.classList.remove("is-visible");
      return;
    }
    applyBox(hoverBox, target.box);
    hoverBox.classList.add("is-visible");
  }

  function selectTarget(target) {
    if (!target || activeTabId !== "dashify") return;
    applyBox(selectBox, target.box);
    selectBox.classList.add("is-visible");
    if (dimPill) dimPill.textContent = target.dim;
    if (smartGuide) smartGuide.classList.toggle("is-visible", Boolean(target.showGuide));

    layersListEl?.querySelectorAll(".fg-layer--comp").forEach((el) => {
      el.classList.toggle("is-selected", el.id === target.layerId);
    });

    updateInspector({ name: target.name, ...target.inspector });
  }

  function focusFrameById(frameId, shouldPan = true) {
    const tab = FIGMA_TABS.find((t) => t.id === activeTabId);
    const boardFramesEl = stage.querySelector("#fg-board-frames");
    if (!tab || !boardFramesEl) return;

    const allFrames = (tab.rows || []).flat();
    const frameObj = allFrames.find((f) => f.id === frameId);
    if (!frameObj) return;

    boardFramesEl.querySelectorAll(".fg-frame").forEach((el) => {
      el.classList.toggle("is-selected", el.getAttribute("data-frame-id") === frameId);
    });

    const layerIdx = tab.layers.findIndex((l) => l.frameId === frameId);
    if (layerIdx >= 0) {
      layersListEl?.querySelectorAll(".fg-layer--comp").forEach((el, i) => {
        el.classList.toggle("is-selected", i === layerIdx);
      });
    }

    if (frameObj.insp) updateInspector(frameObj.insp);

    if (shouldPan) {
      const frameEl = boardFramesEl.querySelector(`[data-frame-id="${frameId}"]`);
      if (frameEl) {
        const padLeft = window.innerWidth > 960 ? 228 : 16;
        panX = padLeft - frameEl.offsetLeft * zoom;
        panY = 20 - frameEl.offsetTop * zoom;
        clampPan();
        applyTransform(true);
      }
    }
  }

  function selectLayerByIndex(idx) {
    const tab = FIGMA_TABS.find((t) => t.id === activeTabId);
    if (!tab || !tab.layers[idx]) return;

    guestOverrideUntil = Date.now() + 6000;
    const layer = tab.layers[idx];

    layersListEl?.querySelectorAll(".fg-layer--comp").forEach((el, i) => {
      el.classList.toggle("is-selected", i === idx);
    });

    if (layer.frameId) {
      focusFrameById(layer.frameId, true);
      return;
    }

    if (layer.inspector) {
      updateInspector(layer.inspector);
    }
  }

  // Click any frame on the canvas to select & inspect it
  stage.querySelector("#fg-board-frames")?.addEventListener("click", (e) => {
    const frameEl = e.target.closest("[data-frame-id]");
    if (!frameEl) return;
    focusFrameById(frameEl.getAttribute("data-frame-id"), false);
  });

  // Interactive Layer Selection in Left Island (works for ALL tabs!)
  layersListEl?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-layer-idx]");
    if (!btn) return;
    selectLayerByIndex(parseInt(btn.getAttribute("data-layer-idx"), 10));
  });

  // Switch between interactive Figma project tabs!
  function switchTab(tabId) {
    const tabIdx = FIGMA_TABS.findIndex((t) => t.id === tabId);
    const tab = FIGMA_TABS[tabIdx];
    if (!tab) return;
    activeTabId = tab.id;
    closeComposer();

    const boardFramesEl = stage.querySelector("#fg-board-frames");
    if (boardFramesEl) {
      boardFramesEl.innerHTML = renderBoardFramesHtml(tab, stage.dataset.lang || "en");
    }

    resetView();

    stage.querySelectorAll("[data-figma-tab]").forEach((btn) => {
      const isActive = btn.getAttribute("data-figma-tab") === tabId;
      btn.classList.toggle("fg-tab--active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    stage.querySelectorAll("[data-mob-recent-tab]").forEach((card) => {
      card.classList.toggle("is-active", card.getAttribute("data-mob-recent-tab") === tabId);
    });

    if (fileNameEl) fileNameEl.textContent = `${tab.fileName} ▾`;
    if (fileSubEl) fileSubEl.textContent = tab.fileSub;
    if (mobTitleEl) mobTitleEl.textContent = tab.tabLabel;
    if (mobSubEl) mobSubEl.textContent = tab.fileSub;
    if (mobCounterEl) mobCounterEl.textContent = `${tabIdx + 1} / ${FIGMA_TABS.length}`;
    if (artboardLabel) artboardLabel.textContent = tab.frameLabel;
    if (artboardImg) {
      artboardImg.src = tab.image;
      artboardImg.alt = tab.fileName;
    }
    artboard.style.aspectRatio = tab.aspect;

    if (layersListEl) {
      layersListEl.innerHTML = tab.layers
        .map(
          (l, i) =>
            `<button type="button" class="fg-layer fg-layer--comp ${i === 0 ? "is-selected" : ""}" id="${l.id}" data-layer-idx="${i}">${l.label}</button>`
        )
        .join("");
    }

    if (projectLinkWrap && projectLinkBtn) {
      if (tab.projectSlug) {
        projectLinkWrap.hidden = false;
        projectLinkBtn.href = `/${lang}/work/${tab.projectSlug}/`;
      } else {
        projectLinkWrap.hidden = true;
      }
    }

    if (mobileProjectBtn && mobileProjectLabel) {
      if (tab.projectSlug) {
        mobileProjectBtn.href = `/${lang}/work/${tab.projectSlug}/`;
        mobileProjectLabel.textContent = lang === "fa" ? "بررسی پروژه" : "Open Project Overview";
      } else {
        mobileProjectBtn.href = `/${lang}/work/`;
        mobileProjectLabel.textContent = lang === "fa" ? "مشاهده همه پروژه‌ها" : "Explore All Projects";
      }
    }

    if (tab.interactiveTargets) {
      if (hotspotsLayer) hotspotsLayer.style.display = "block";
      alirezaCursor.style.opacity = "1";
      selectTarget(DASHIFY_TARGETS[0]);
    } else {
      if (hotspotsLayer) hotspotsLayer.style.display = "none";
      hoverBox.classList.remove("is-visible");
      smartGuide?.classList.remove("is-visible");
      alirezaCursor.style.opacity = "0";
      updateInspector(tab.defaultInspector);
      applyBox(selectBox, { left: 1.5, top: 1.5, width: 97, height: 97 });
      selectBox.classList.add("is-visible");
      if (dimPill) dimPill.textContent = `${tab.defaultInspector.w} × ${tab.defaultInspector.h}`;
    }

    renderComments();
  }

  // Wire up Tabs, Dock Tools, Dev Mode, Zoom Dropdown, Copy CSS
  stage.querySelectorAll("[data-figma-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.getAttribute("data-figma-tab")));
  });

  stage.querySelectorAll("[data-tool]").forEach((btn) => {
    btn.addEventListener("click", () => setTool(btn.getAttribute("data-tool")));
  });

  devToggleBtn?.addEventListener("click", () => setDevMode(!isDevMode));
  designTabBtn?.addEventListener("click", () => setDevMode(false));
  inspectTabBtn?.addEventListener("click", () => setDevMode(true));

  zoomTrigger?.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = !zoomMenu.hidden;
    zoomMenu.hidden = isOpen;
    zoomTrigger.setAttribute("aria-expanded", String(!isOpen));
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".fg-zoom-wrap")) closeZoomMenu();
  });

  stage.querySelectorAll("[data-zoom]").forEach((btn) => {
    btn.addEventListener("click", () => setZoom(parseFloat(btn.getAttribute("data-zoom"))));
  });
  stage.querySelector("#fg-zoom-in")?.addEventListener("click", () => setZoom(zoom + 0.25));
  stage.querySelector("#fg-zoom-out")?.addEventListener("click", () => setZoom(zoom - 0.25));
  zoomResetBtn?.addEventListener("click", resetView);

  // Authentic Figma Ctrl+Wheel / Trackpad Pinch Zoom directly on Canvas
  canvas.addEventListener(
    "wheel",
    (e) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.18 : -0.18;
        setZoom(zoom + delta, false);
        guestOverrideUntil = Date.now() + 6000;
      }
    },
    { passive: false }
  );

  const handleCopyCss = async (btn) => {
    const css = buildCssSnippet(currentInspectorData);
    const orig = btn.textContent;
    try {
      await navigator.clipboard.writeText(css);
      btn.textContent = "Copied ✓";
      window.setTimeout(() => {
        btn.textContent = orig;
      }, 1500);
    } catch {
      btn.textContent = "Copied";
    }
  };

  copyCssBtn?.addEventListener("click", () => handleCopyCss(copyCssBtn));
  mobileCopyBtn?.addEventListener("click", () => handleCopyCss(mobileCopyBtn));

  // Authentic Minimal Figma Mobile App Controls (<= 960px)
  mobToRecentsBtn?.addEventListener("click", () => setMobRecentsOpen(true));
  mobTitleTrigger?.addEventListener("click", () => setMobRecentsOpen(true));
  mobRecentsClose?.addEventListener("click", () => setMobRecentsOpen(false));
  mobMirrorBtn?.addEventListener("click", () => setMobRecentsOpen(false));

  stage.querySelectorAll("[data-mob-recent-tab]").forEach((card) => {
    card.addEventListener("click", () => {
      switchTab(card.getAttribute("data-mob-recent-tab"));
      setMobRecentsOpen(false);
    });
  });

  const cycleMobFile = (dir) => {
    const curIdx = FIGMA_TABS.findIndex((t) => t.id === activeTabId);
    const nextIdx = (curIdx + dir + FIGMA_TABS.length) % FIGMA_TABS.length;
    switchTab(FIGMA_TABS[nextIdx].id);
  };
  mobPrevBtn?.addEventListener("click", () => cycleMobFile(-1));
  mobNextBtn?.addEventListener("click", () => cycleMobFile(1));

  mobMoreBtn?.addEventListener("click", () => setMobSheetOpen(!isMobSheetOpen));
  mobInspectBtn?.addEventListener("click", () => setMobSheetOpen(!isMobSheetOpen));
  mobileInspectClose?.addEventListener("click", () => setMobSheetOpen(false));
  mobileBackdrop?.addEventListener("click", () => setMobSheetOpen(false));

  mobCommentBtn?.addEventListener("click", () => {
    setMobSheetOpen(false);
    setTool(activeTool === "comment" ? "move" : "comment");
  });

  // Mobile tap on artboard toggles clean 100% <-> 120% zoom (when not in comment mode)
  artboard.addEventListener("click", (e) => {
    if (window.innerWidth > 960 || activeTool === "comment") return;
    if (e.target.closest(".fg-comment-pin, .fg-comment-composer")) return;
    if (zoom > 1.05) {
      resetView();
    } else {
      setZoom(1.2);
    }
  });

  // Keyboard shortcuts when stage is hovered
  let stageHovered = false;
  stage.addEventListener("pointerenter", () => {
    stageHovered = true;
  });
  stage.addEventListener("pointerleave", () => {
    stageHovered = false;
  });

  window.addEventListener("keydown", (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
      if (e.key === "Escape") closeComposer();
      return;
    }
    if (!stageHovered) return;

    const key = e.key.toLowerCase();
    if (e.shiftKey && key === "d") {
      e.preventDefault();
      setDevMode(!isDevMode);
    } else if (key === "=" || key === "+") {
      e.preventDefault();
      setZoom(zoom + 0.25);
    } else if (key === "-" || key === "_") {
      e.preventDefault();
      setZoom(zoom - 0.25);
    } else if (key === "0") {
      e.preventDefault();
      resetView();
    } else if (key === "v") {
      setTool("move");
    } else if (key === "h") {
      setTool("hand");
    } else if (key === "c") {
      setTool("comment");
    } else if (key === "escape") {
      closeComposer();
      closeZoomMenu();
      setTool("move");
    }
  });

  // Initial state
  resetView();
  updateInspector(FIGMA_TABS[0].defaultInspector);
  renderComments();

  let guestOverrideUntil = 0;

  // Universal Panning move handler (works on BOTH mouse & touchscreens across the ENTIRE full-height board!)
  canvas.addEventListener("pointermove", (e) => {
    if (!isPanning) return;
    const dx = e.clientX - panStartX;
    const dy = e.clientY - panStartY;
    panX = panOriginX + dx;
    panY = panOriginY + dy;
    clampPan();
    applyTransform(false);
  });

  // Interactive Guest Cursor (hidden when hovering floating islands or bottom dock!)
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  if (guestCursor && finePointer) {
    canvas.addEventListener("pointerenter", () => {
      canvas.classList.add("is-guest-hover");
      stage.classList.add("is-guest-active");
    });

    canvas.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      guestCursor.style.transform = `translate3d(${(e.clientX - rect.left).toFixed(1)}px, ${(e.clientY - rect.top).toFixed(1)}px, 0)`;
    });

    canvas.addEventListener("pointerleave", () => {
      canvas.classList.remove("is-guest-hover");
      stage.classList.remove("is-guest-active");
      showHover(null);
      if (isPanning) {
        isPanning = false;
        canvas.classList.remove("is-panning");
      }
    });

    // Hide Guest cursor whenever pointer enters floating islands or dock
    stage.querySelectorAll(".fg-island, .fg-bottom-dock").forEach((el) => {
      el.addEventListener("pointerenter", () => canvas.classList.remove("is-guest-hover"));
    });
  }

  // Hand Tool Panning & Comment Dropping
  canvas.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".fg-bottom-dock, .fg-island, .fg-comment-composer, .fg-comment-pin")) return;

    if (activeTool === "hand" || activeTool === "move") {
      isPanning = true;
      panStartX = e.clientX;
      panStartY = e.clientY;
      panOriginX = panX;
      panOriginY = panY;
      canvas.classList.add("is-panning");
      canvas.setPointerCapture?.(e.pointerId);
      guestOverrideUntil = Date.now() + 6000;
      return;
    }

    if (activeTool === "comment") {
      const abRect = artboard.getBoundingClientRect();
      const relX = ((e.clientX - abRect.left) / abRect.width) * 100;
      const relY = ((e.clientY - abRect.top) / abRect.height) * 100;

      if (relX >= 0 && relX <= 100 && relY >= 0 && relY <= 100) {
        pendingCommentPos = {
          x: Math.max(4, Math.min(92, relX)),
          y: Math.max(6, Math.min(90, relY)),
        };
        if (commentComposer) {
          commentComposer.style.left = `${pendingCommentPos.x.toFixed(2)}%`;
          commentComposer.style.top = `${pendingCommentPos.y.toFixed(2)}%`;
          commentComposer.classList.toggle("flip-x", pendingCommentPos.x > 58);
          commentComposer.classList.toggle("flip-y", pendingCommentPos.y > 68);
          commentComposer.hidden = false;
          window.setTimeout(() => commentInput?.focus(), 20);
        }
        guestOverrideUntil = Date.now() + 8000;
      } else {
        closeComposer();
      }
      return;
    }

    // Default Move tool click ping
    const rect = canvas.getBoundingClientRect();
    const ping = document.createElement("span");
    ping.className = "fg-click-ping";
    ping.style.left = `${(e.clientX - rect.left).toFixed(1)}px`;
    ping.style.top = `${(e.clientY - rect.top).toFixed(1)}px`;
    canvas.appendChild(ping);
    window.setTimeout(() => ping.remove(), 520);
  });

  window.addEventListener("pointerup", () => {
    if (isPanning) {
      isPanning = false;
      canvas.classList.remove("is-panning");
    }
  });

  artboard.querySelectorAll("[data-target-id]").forEach((el) => {
    const target = DASHIFY_TARGETS.find((t) => t.id === el.getAttribute("data-target-id"));
    if (!target) return;

    el.addEventListener("pointerenter", () => showHover(target));
    el.addEventListener("pointerleave", () => showHover(null));
    el.addEventListener("pointerdown", () => {
      if (activeTool !== "move") return;
      guestOverrideUntil = Date.now() + 5500;
      showHover(null);
      selectTarget(target);
    });
  });

  // Subtle Scroll Expansion on Hero Figma Stage
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReduced) {
    const onScrollExpand = () => {
      const rect = stage.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, 1 - rect.top / 420));
      const scale = 0.975 + progress * 0.025;
      stage.style.transform = `scale(${scale.toFixed(4)})`;
    };
    window.addEventListener("scroll", onScrollExpand, { passive: true });
    onScrollExpand();
  }

  if (prefersReduced) return;

  // Human-Like Curved Bezier Motion for Alireza's Cursor
  let currentIdx = 0;
  let pos = { ...DASHIFY_TARGETS[0].cursorAim };

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function animateCurveTo(dest, durationMs) {
    return new Promise((resolve) => {
      const start = { ...pos };
      const dx = dest.x - start.x;
      const dy = dest.y - start.y;
      const arcOffset = (Math.random() > 0.5 ? 1 : -1) * (5 + Math.random() * 5);
      const ctrl = {
        x: start.x + dx * 0.5 - dy * 0.14 + arcOffset * 0.35,
        y: start.y + dy * 0.5 + dx * 0.12 + arcOffset * 0.35,
      };

      const t0 = performance.now();
      function frame(now) {
        const rawT = Math.min(1, (now - t0) / durationMs);
        const t = easeInOutCubic(rawT);
        const inv = 1 - t;
        pos.x = inv * inv * start.x + 2 * inv * t * ctrl.x + t * t * dest.x;
        pos.y = inv * inv * start.y + 2 * inv * t * ctrl.y + t * t * dest.y;

        alirezaCursor.style.left = `${pos.x.toFixed(2)}%`;
        alirezaCursor.style.top = `${pos.y.toFixed(2)}%`;

        if (rawT < 1) requestAnimationFrame(frame);
        else resolve();
      }
      requestAnimationFrame(frame);
    });
  }

  const sleep = (ms) => new Promise((r) => window.setTimeout(r, ms));

  async function runHumanDesignLoop() {
    while (document.body.contains(stage)) {
      await sleep(2300);
      if (activeTabId !== "signal" || activeTool !== "move" || Date.now() < guestOverrideUntil) continue;

      currentIdx = (currentIdx + 1) % DASHIFY_TARGETS.length;
      const next = DASHIFY_TARGETS[currentIdx];

      const aim = {
        x: next.cursorAim.x + (Math.random() - 0.5) * 2.0,
        y: next.cursorAim.y + (Math.random() - 0.5) * 2.0,
      };

      await animateCurveTo(aim, 960 + Math.random() * 260);
      if (activeTabId !== "signal" || activeTool !== "move" || Date.now() < guestOverrideUntil) continue;

      showHover(next);
      await sleep(220);

      alirezaCursor.classList.add("is-clicking");
      showHover(null);
      selectTarget(next);
      await sleep(160);
      alirezaCursor.classList.remove("is-clicking");
    }
  }

  runHumanDesignLoop();
}
