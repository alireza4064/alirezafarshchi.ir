/* ==========================================================================
   Application Entry Point — Bootstraps Nav, Page View, Assistant & Footer
   ========================================================================== */

import { CONTENT_EN } from "./data/content-en.js?v=20261213-1602";
import { CONTENT_FA } from "./data/content-fa.js?v=20261213-1602";
import { renderNavigation, initNavigation } from "./components/nav.js?v=20261213-1602";
import { renderFooter } from "./components/footer.js?v=20261213-1602";
import { renderAssistantAndChat, initAssistantAndChat } from "./components/assistant.js?v=20261213-1602";
import { renderResumeModal, initResumeModal } from "./components/resume-modal.js?v=20261213-1602";
import { renderContactPopup, initContactPopup } from "./components/contact-popup.js?v=20261213-1602";
import { renderHomePage, initHomePage, initAboutDotPortrait } from "./pages/home.js?v=20261213-1602";
import { renderWorkPage, initWorkPage } from "./pages/work.js?v=20261213-1602";
import { renderProjectOverviewPage, initProjectOverviewPage } from "./pages/project-overview.js?v=20261213-1602";
import { renderCaseStudyPage, initCaseStudyPage } from "./pages/case-study.js?v=20261213-1602";
import { renderAboutPage } from "./pages/about.js?v=20261213-1602";
import { renderResearchHubPage, initResearchHubPage } from "./pages/research-hub.js?v=20261213-1602";
import { renderResearchReportPage, initResearchReportPage } from "./pages/research-report.js?v=20261213-1602";
import { renderFullFigmaPage, initFullFigmaPage } from "./pages/figma-full.js?v=20261213-1602";
import { initAnalytics } from "./lib/analytics.js?v=20261213-1602";

function initRevealObserver() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -32px 0px" }
  );

  els.forEach((el) => observer.observe(el));
}

function bootstrap() {
  const app = document.getElementById("app");
  if (!app) return;

  const lang = document.documentElement.dataset.lang === "fa" ? "fa" : "en";
  const page = document.documentElement.dataset.page || "home";
  const slug =
    document.documentElement.dataset.slug ||
    new URLSearchParams(window.location.search).get("slug") ||
    "";

  const content = lang === "fa" ? CONTENT_FA : CONTENT_EN;
  document.documentElement.lang = content.lang;
  document.documentElement.dir = content.dir;

  let mainHtml = "";
  if (page === "home") {
    mainHtml = renderHomePage(content);
  } else if (page === "work") {
    mainHtml = renderWorkPage(content);
  } else if (page === "overview") {
    mainHtml = renderProjectOverviewPage(content, slug);
  } else if (page === "case-study") {
    mainHtml = renderCaseStudyPage(content, slug);
  } else if (page === "about") {
    mainHtml = renderAboutPage(content);
  } else if (page === "research-hub") {
    mainHtml = renderResearchHubPage(content);
  } else if (page === "research-report") {
    mainHtml = renderResearchReportPage(slug);
  } else if (page === "figma-full") {
    mainHtml = renderFullFigmaPage(content, slug);
  }

  app.innerHTML = `
    ${renderNavigation(content, page)}
    <main id="main-content">${mainHtml}</main>
    ${renderFooter(content)}
    ${renderAssistantAndChat(content)}
    ${renderResumeModal(content)}
    ${renderContactPopup(content)}
  `;

  initNavigation(content);
  initAssistantAndChat(content);
  initResumeModal();
  initContactPopup(content);

  if (page === "home") initHomePage(content);
  if (page === "work") initWorkPage(content);
  if (page === "overview") initProjectOverviewPage();
  if (page === "case-study") initCaseStudyPage(content, slug);
  if (page === "about") initAboutDotPortrait();
  if (page === "research-hub") initResearchHubPage();
  if (page === "research-report") initResearchReportPage(slug);
  if (page === "figma-full") initFullFigmaPage(content, slug);

  initRevealObserver();
  initAnalytics({ lang, page, slug });
}

bootstrap();
