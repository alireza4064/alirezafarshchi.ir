/* ==========================================================================
   Site Integration Config
   - Cloudflare Worker URL powers:
     1. Two-way Live Chat <-> Telegram Bot replies
     2. Optional PostHog Reverse Proxy (bypasses Ad-Blockers when enabled)
   - PostHog Project API Key (phc_*) is public by design for client analytics.
   ========================================================================== */

export const SITE_CONFIG = {
  WORKER_URL: "https://portfolio-chat.farshchi78.workers.dev",

  // Optional direct Telegram username fallback (without @)
  TELEGRAM_USERNAME: "",

  POSTHOG: {
    ENABLED: true,
    API_KEY: "phc_rkfYTbGCrfhYdtwKwhUH3BhraEiQZWZ2df3CEW8RitRP",
    API_HOST: "https://eu.i.posthog.com",
    ASSETS_HOST: "https://eu-assets.i.posthog.com",
    UI_HOST: "https://eu.posthog.com",
    // Set to true after deploying the updated cloudflare-worker/telegram-chat-worker.js
    USE_PROXY: false,
    PROXY_PATH: "/m",
  },
};
