/* ==========================================================================
   PostHog Product Analytics, Session Replay, Heatmaps & Custom Events
   - Loads PostHog EU SDK asynchronously without blocking page render
   - Captures Pageviews, Pageleave, Autocapture, Session Replay & Heatmaps
   - Supports optional Cloudflare Worker reverse proxy (SITE_CONFIG.POSTHOG.USE_PROXY)
   - Tracks Scroll Depth milestones & Outbound Link clicks automatically
   ========================================================================== */

import { SITE_CONFIG } from "../config.js?v=20261210-1338";

const pendingEvents = [];
let initialized = false;
let sdkReady = false;

function isLocalhost() {
  const host = window.location.hostname;
  return host === "localhost" || host === "127.0.0.1" || host === "" || host.endsWith(".local");
}

function getEndpoints(cfg) {
  const workerBase = (SITE_CONFIG.WORKER_URL || "").replace(/\/$/, "");
  const proxyPath = (cfg.PROXY_PATH || "/m").replace(/\/$/, "");

  if (cfg.USE_PROXY && workerBase) {
    return {
      apiHost: `${workerBase}${proxyPath}`,
      assetsHost: `${workerBase}${proxyPath}`,
      uiHost: cfg.UI_HOST || "https://eu.posthog.com",
    };
  }

  return {
    apiHost: cfg.API_HOST || "https://eu.i.posthog.com",
    assetsHost: cfg.ASSETS_HOST || "https://eu-assets.i.posthog.com",
    uiHost: cfg.UI_HOST || "https://eu.posthog.com",
  };
}

function flushPendingEvents() {
  if (!sdkReady || !window.posthog?.capture) return;
  while (pendingEvents.length) {
    const { name, props } = pendingEvents.shift();
    try {
      window.posthog.capture(name, props);
    } catch {
      // ignore analytics errors
    }
  }
}

function initScrollDepthTracking() {
  const milestones = [25, 50, 75, 100];
  const reached = new Set();

  const checkScroll = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight <= 0) return;
    const pct = Math.min(100, Math.round(((window.scrollY || 0) / docHeight) * 100));

    for (const m of milestones) {
      if (pct >= m && !reached.has(m)) {
        reached.add(m);
        trackEvent("scroll_depth_reached", { depth_percent: m });
      }
    }

    if (reached.size === milestones.length) {
      window.removeEventListener("scroll", checkScroll);
    }
  };

  window.addEventListener("scroll", checkScroll, { passive: true });
}

function initOutboundLinkTracking() {
  document.addEventListener("click", (e) => {
    const anchor = e.target.closest("a[href]");
    if (!anchor) return;

    const href = anchor.getAttribute("href") || "";
    if (!href || href.startsWith("#") || href.startsWith("/")) return;

    const label = (anchor.textContent || "").trim().slice(0, 80);

    if (href.startsWith("mailto:")) {
      trackEvent("outbound_link_clicked", { type: "email", href, label });
      return;
    }

    try {
      const url = new URL(href, window.location.origin);
      if (url.origin !== window.location.origin) {
        trackEvent("outbound_link_clicked", {
          type: "external",
          host: url.hostname,
          href: url.href,
          label,
        });
      }
    } catch {
      // ignore invalid URLs
    }
  });
}

export function trackEvent(name, properties = {}) {
  const cfg = SITE_CONFIG.POSTHOG;
  if (!cfg?.ENABLED || !cfg?.API_KEY) return;

  const debugMode = new URLSearchParams(window.location.search).has("ph_debug");
  if (isLocalhost() && !debugMode) return;

  if (sdkReady && window.posthog?.capture) {
    try {
      window.posthog.capture(name, properties);
    } catch {
      // ignore
    }
  } else if (pendingEvents.length < 50) {
    pendingEvents.push({ name, props: properties });
  }
}

export function initAnalytics({ lang = "en", page = "home", slug = "" } = {}) {
  if (initialized) return;
  initialized = true;

  const cfg = SITE_CONFIG.POSTHOG;
  if (!cfg?.ENABLED || !cfg?.API_KEY) return;

  const debugMode = new URLSearchParams(window.location.search).has("ph_debug");
  if (isLocalhost() && !debugMode) return;

  const { apiHost, assetsHost, uiHost } = getEndpoints(cfg);

  initScrollDepthTracking();
  initOutboundLinkTracking();

  const script = document.createElement("script");
  script.async = true;
  script.crossOrigin = "anonymous";
  script.src = `${assetsHost}/static/array.js`;

  script.onload = () => {
    if (!window.posthog?.init) return;

    try {
      window.posthog.init(cfg.API_KEY, {
        api_host: apiHost,
        ui_host: uiHost,
        person_profiles: "identified_only",
        autocapture: true,
        capture_pageview: true,
        capture_pageleave: true,
        enable_heatmaps: true,
        session_recording: {
          maskAllInputs: false,
          maskInputOptions: {
            password: true,
          },
        },
        loaded: (ph) => {
          sdkReady = true;
          ph.register({
            site_lang: lang,
            page_type: page,
            project_slug: slug || undefined,
            theme: document.documentElement.getAttribute("data-theme") || "light",
          });
          if (debugMode) ph.debug(true);
          flushPendingEvents();
        },
      });
    } catch {
      // Never break portfolio rendering if analytics fails
    }
  };

  document.head.appendChild(script);
}
