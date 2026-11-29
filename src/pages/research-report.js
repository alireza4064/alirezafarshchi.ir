/* ==========================================================================
   Interactive UX Research Report Renderer
   Pattern adapted from sji-design.vercel.app/crm-benchmark.html
   100% styled in alirezafarshchi.ir design tokens (Light + Dark Theme)
   ========================================================================== */

import { IRANSERVER_REPORTS, getResearchReportBySlug } from "../data/iranserver-research/index.js?v=20261129-2319";

const FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
const toFa = (n) => String(n).replace(/\d/g, (d) => FA_DIGITS[d]);

const esc = (s) =>
  String(s ?? "").replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));

const norm = (s) =>
  String(s ?? "")
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\u200c/g, " ");

const SEV_LABEL = {
  crit: "بحرانی / اولویت فوری",
  high: "مهم / نیازمند بهینه‌سازی",
  med: "بهبود / پایش",
  ok: "مطلوب / نقطه قوت",
};

const SEV_SHORT = {
  crit: "بحرانی · P0",
  high: "مهم · P1",
  med: "بهبود · P2",
  ok: "مطلوب · ✓",
};

function calcScore(txt, brandName, bestTxt) {
  if (!txt || !txt.trim()) return null;
  const g = (txt.match(/✅/g) || []).length;
  const w = (txt.match(/⚠️/g) || []).length;
  const b = (txt.match(/❌/g) || []).length;
  let s = 6.0;
  if (g && !b && !w) s = 8.5 + (g > 1 ? 0.5 : 0);
  else if (g && w && !b) s = 7.2;
  else if (g && b) s = 5.5;
  else if (w && !b) s = 6.0;
  else if (w && b) s = 4.2;
  else if (b && !g && !w) s = 3.0;
  if (bestTxt && brandName && norm(bestTxt).includes(norm(brandName))) {
    s = Math.min(9.5, s + 0.8);
  }
  return Math.round(s * 10) / 10;
}

function scoreColor(s) {
  if (s === null) return "var(--ink-subtle)";
  if (s >= 7.5) return "var(--rr-ok)";
  if (s >= 5.5) return "var(--rr-high)";
  return "var(--rr-crit)";
}

function renderExecSection(report) {
  const ex = report.exec;
  if (!ex) return "";

  return `
    <div id="rr-exec-section" class="rr-exec-wrap">
      <section class="rr-section">
        <div class="rr-sh">
          <i class="rr-dot" style="background:var(--rr-high)"></i>
          <h2>روش تحقیق، دامنه داده‌ها و مرجع‌ها</h2>
          <small>Methodology &amp; Scope</small>
        </div>
        <div class="rr-diff">
          <div class="rr-box">
            <h4>روش و منابع داده <small>DATA SOURCES</small></h4>
            <ul class="rr-exec-list">
              ${(ex.methodology || []).map((li) => `<li>${li}</li>`).join("")}
            </ul>
          </div>
          <div class="rr-box">
            <h4>استانداردها و نکات کلیدی زمینه <small>BENCHMARKS &amp; CONTEXT</small></h4>
            <ul class="rr-exec-list">
              ${(ex.benchmarks || []).map((li) => `<li>${li}</li>`).join("")}
            </ul>
          </div>
        </div>
      </section>

      <section class="rr-section">
        <div class="rr-sh">
          <i class="rr-dot" style="background:var(--primary)"></i>
          <h2>جمع‌بندی تحلیل: نقاط قوت در برابر شکاف‌های کلیدی</h2>
          <small>Executive Summary</small>
        </div>
        <div class="rr-diff">
          <div class="rr-box best">
            <h4>۱. نقاط قوت و دستاوردها <small>STRENGTHS</small></h4>
            <ul class="rr-exec-list">
              ${(ex.strengths || []).map((li) => `<li>${li}</li>`).join("")}
            </ul>
          </div>
          <div class="rr-box crit">
            <h4>۲. شکاف‌ها و چالش‌های بحرانی <small>CRITICAL GAPS</small></h4>
            <ul class="rr-exec-list">
              ${(ex.gaps || []).map((li) => `<li>${li}</li>`).join("")}
            </ul>
          </div>
        </div>
      </section>

      ${
        ex.roadmap?.length
          ? `
        <section class="rr-section">
          <div class="rr-sh">
            <i class="rr-dot" style="background:var(--rr-ok)"></i>
            <h2>۳. نقشه راه پیشنهادی بهبود</h2>
            <small>Phased Roadmap</small>
          </div>
          <div class="rr-tbl-wrap">
            <table class="rr-rm">
              <thead>
                <tr>
                  <th>محور / بخش</th>
                  <th>اولویت P0 (اقدام فوری و اثرگذار)</th>
                  <th>اولویت P1 (ارتقا و تکمیل تجربه)</th>
                  <th>الگوی مرجع</th>
                </tr>
              </thead>
              <tbody>
                ${ex.roadmap
                  .map(
                    (row) => `
                  <tr>
                    <td class="rr-rm-flow">${esc(row.flow)}</td>
                    <td>${esc(row.p0)}</td>
                    <td>${esc(row.p1)}</td>
                    <td class="rr-rm-ref">${esc(row.ref)}</td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </section>`
          : ""
      }
    </div>
  `;
}

export function renderResearchReportPage(slug) {
  const report = getResearchReportBySlug(slug);
  if (!report) {
    return `
      <div class="rr-shell">
        <div class="rr-wrap rr-wrap--hub">
          <a class="rr-back" href="/fa/work/iranserver/research/">→ بازگشت به آرشیو گزارش‌ها</a>
          <h1 class="rr-h1" style="margin-top:20px;">گزارش مورد نظر پیدا نشد</h1>
        </div>
      </div>
    `;
  }

  const totalItems = report.categories.reduce((acc, c) => acc + c.items.length, 0);
  const totalImgs = Object.keys(report.images || {}).length;
  const idx = IRANSERVER_REPORTS.findIndex((r) => r.slug === report.slug);
  const prevReport = idx > 0 ? IRANSERVER_REPORTS[idx - 1] : IRANSERVER_REPORTS[IRANSERVER_REPORTS.length - 1];
  const nextReport = idx >= 0 && idx < IRANSERVER_REPORTS.length - 1 ? IRANSERVER_REPORTS[idx + 1] : IRANSERVER_REPORTS[0];

  return `
    <div class="rr-shell" data-report-slug="${esc(report.slug)}">
      <div class="rr-aura" aria-hidden="true"></div>
      <div class="rr-wrap">
        <div class="rr-top-bar">
          <div class="rr-breadcrumb-links">
            <a class="rr-back" href="/fa/work/iranserver/research/">→ بازگشت به همه گزارش‌های ایران‌سرور</a>
            <a class="rr-back" href="/fa/work/iranserver/">صفحه پروژه ایران‌سرور</a>
          </div>
          <span class="rr-meta-chip">${report.dateFa} · ${report.dateEn}</span>
        </div>

        <header>
          <div class="rr-eyebrow">
            <span class="rr-eyebrow__dot" aria-hidden="true"></span>
            <span>${esc(report.eyebrow)}</span>
          </div>
          <h1 class="rr-h1">${esc(report.title)}</h1>
          <p class="rr-sub">${report.subtitle}</p>

          <div class="rr-meta-row">
            <div class="rr-author">
              <img class="rr-author__av" src="/assets/alireza-portrait-cutout.jpg" alt="${esc(report.author)}" width="26" height="26" />
              <span>نویسنده: <strong>${esc(report.author)}</strong></span>
            </div>
            <span class="rr-meta-chip">${toFa(totalItems)} معیار و یافته مستند</span>
            ${totalImgs ? `<span class="rr-meta-chip">${toFa(totalImgs)} مستند تصویری و نمودار</span>` : ""}
            ${(report.metaChips || []).map((c) => `<span class="rr-meta-chip">${esc(c)}</span>`).join("")}
          </div>
        </header>

        <div class="rr-cards" id="rr-cards"></div>

        <div class="rr-fbar">
          <div class="rr-tabs" id="rr-tabs"></div>
          <div class="rr-frow">
            <div class="rr-fgrp" id="rr-view-pills"></div>
            <div class="rr-fgrp" id="rr-prio-pills"></div>
            <div class="rr-sw" id="rr-sw">
              <svg class="rr-s-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
              <input class="rr-search" id="rr-q" type="text" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="rr-sug" placeholder="جستجو در معیار، رقیب، عدد یا پیشنهاد..." aria-label="جستجو" />
              <button type="button" class="rr-s-x" id="rr-sx" hidden aria-label="پاک کردن">×</button>
              <div class="rr-sug" id="rr-sug" role="listbox" hidden></div>
            </div>
          </div>
        </div>

        <div id="rr-sections"></div>
        <p class="rr-none" id="rr-none" hidden>موردی با این فیلتر پیدا نشد.</p>

        ${renderExecSection(report)}

        <nav class="rr-pager" aria-label="سایر گزارش‌های ایران‌سرور">
          <a class="rr-pager__card" href="/fa/work/iranserver/research/${prevReport.slug}/">
            <span class="rr-pager__dir">→ گزارش قبلی</span>
            <strong>${esc(prevReport.title)}</strong>
            <span class="rr-pager__meta">${prevReport.dateFa} · ${prevReport.categoryTag}</span>
          </a>
          <a class="rr-pager__card rr-pager__card--next" href="/fa/work/iranserver/research/${nextReport.slug}/">
            <span class="rr-pager__dir">گزارش بعدی ←</span>
            <strong>${esc(nextReport.title)}</strong>
            <span class="rr-pager__meta">${nextReport.dateFa} · ${nextReport.categoryTag}</span>
          </a>
        </nav>
      </div>
    </div>

    <div class="rr-cur-arr" id="rr-cur-arr" aria-hidden="true"></div>

    <div class="rr-mb" id="rr-mdl">
      <div class="rr-m" role="dialog" aria-modal="true">
        <div class="rr-mh" id="rr-mh"></div>
        <div class="rr-mbody" id="rr-mb"></div>
      </div>
    </div>

    <div class="rr-lb" id="rr-lb">
      <img id="rr-lbi" alt="" />
    </div>
  `;
}

export function initResearchReportPage(slug) {
  const report = getResearchReportBySlug(slug);
  if (!report) return;

  const CATS = report.categories || [];
  const COMPS = report.competitors || [];
  const IM = report.images || {};
  const VIEWS = report.views || [["all", "نمای کامل"]];
  const PRIOS = report.prios || [["all", "همه"]];
  const ALL_TOTAL = CATS.reduce((s, c) => s + c.items.length, 0);

  const ST = { cat: "all", prio: "all", view: "all", q: "" };

  const cardsEl = document.getElementById("rr-cards");
  const tabsEl = document.getElementById("rr-tabs");
  const viewPillsEl = document.getElementById("rr-view-pills");
  const prioPillsEl = document.getElementById("rr-prio-pills");
  const sectionsEl = document.getElementById("rr-sections");
  const noneEl = document.getElementById("rr-none");
  const execEl = document.getElementById("rr-exec-section");
  const qi = document.getElementById("rr-q");
  const sug = document.getElementById("rr-sug");
  const sx = document.getElementById("rr-sx");
  const sw = document.getElementById("rr-sw");
  const mdl = document.getElementById("rr-mdl");
  const mh = document.getElementById("rr-mh");
  const mb = document.getElementById("rr-mb");
  const lb = document.getElementById("rr-lb");
  const lbi = document.getElementById("rr-lbi");
  const curArr = document.getElementById("rr-cur-arr");

  if (!cardsEl || !tabsEl || !sectionsEl) return;

  const SVG_L = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>';
  const SVG_R = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>';
  let activeEdge = { sc: null, dir: 0 };

  function hideCurArr() {
    if (activeEdge.sc) activeEdge.sc.classList.remove("edge-scroll");
    activeEdge = { sc: null, dir: 0 };
    curArr?.classList.remove("show");
  }

  function initCursorScroll() {
    hideCurArr();
    document.querySelectorAll(".rr-tscroll").forEach((sc) => {
      const update = (e) => {
        if (mdl?.classList.contains("open")) {
          hideCurArr();
          return;
        }
        const maxS = sc.scrollWidth - sc.clientWidth;
        if (maxS <= 12) {
          hideCurArr();
          return;
        }
        if (e.target.closest("button,a,input")) {
          hideCurArr();
          return;
        }
        const rect = sc.getBoundingClientRect();
        const zone = Math.min(130, rect.width * 0.16);
        const scrolled = Math.abs(sc.scrollLeft);
        const canLeft = maxS - scrolled > 8;
        const canRight = scrolled > 8;
        let dir = 0;
        if (e.clientX - rect.left <= zone && canLeft) dir = -1;
        else if (rect.right - e.clientX <= zone && canRight) dir = 1;
        if (dir !== 0) {
          if (activeEdge.sc && activeEdge.sc !== sc) activeEdge.sc.classList.remove("edge-scroll");
          activeEdge = { sc, dir };
          sc.classList.add("edge-scroll");
          curArr.innerHTML = dir === -1 ? SVG_L : SVG_R;
          curArr.style.left = `${e.clientX}px`;
          curArr.style.top = `${e.clientY}px`;
          curArr.classList.add("show");
        } else {
          hideCurArr();
        }
      };
      sc.addEventListener("mousemove", update);
      sc.addEventListener("mouseleave", hideCurArr);
      sc.addEventListener("click", (e) => {
        if (activeEdge.sc === sc && activeEdge.dir !== 0 && !e.target.closest("button,a,input")) {
          const step = Math.max(320, Math.round(sc.clientWidth * 0.45));
          sc.scrollBy({ left: activeEdge.dir * step, behavior: "smooth" });
          curArr.classList.add("pulse");
          setTimeout(() => curArr.classList.remove("pulse"), 130);
        }
      });
      sc.addEventListener(
        "scroll",
        () => {
          if (activeEdge.sc !== sc) return;
          const maxS = sc.scrollWidth - sc.clientWidth;
          const scrolled = Math.abs(sc.scrollLeft);
          if ((activeEdge.dir === -1 && maxS - scrolled <= 8) || (activeEdge.dir === 1 && scrolled <= 8)) {
            hideCurArr();
          }
        },
        { passive: true }
      );
    });
  }

  function visibleComps(catObj) {
    if (catObj.hideCompetitors || !COMPS.length || ST.view === "summary") return [];
    if (ST.view === "all") return COMPS;
    return COMPS.filter((c) => c.grp === ST.view);
  }

  function matchItem(it, prio, q) {
    if (prio !== "all" && it.sev !== prio) return false;
    if (!q) return true;
    const blob = [it.title, it.ux, it.base, it.best, it.rec, ...Object.keys(it.crms || {}), ...Object.values(it.crms || {})].join(" ");
    return norm(blob).includes(q);
  }

  function countMatches(catId, prio, q) {
    return CATS.reduce((sum, c) => {
      if (catId !== "all" && c.id !== catId) return sum;
      return sum + c.items.filter((it) => matchItem(it, prio, q)).length;
    }, 0);
  }

  function renderCards() {
    const hasSel = ST.cat !== "all" && ST.cat !== "exec";
    cardsEl.classList.toggle("has-sel", hasSel);
    cardsEl.innerHTML = CATS.map((c) => {
      const pct = ALL_TOTAL ? Math.round((c.items.length / ALL_TOTAL) * 100) : 0;
      const on = ST.cat === c.id;
      return `
        <button type="button" class="rr-card${on ? " on" : ""}" style="--a:${c.color}" data-card-cat="${esc(c.id)}">
          <div class="rr-ct">
            <b>${toFa(c.items.length)}</b>
            <i class="rr-pc">${toFa(pct)}٪</i>
          </div>
          <span class="rr-card__title">${esc(c.shortFa)}</span>
          <div class="rr-card__foot">
            <span class="rr-card__en">${esc(c.shortEn)}</span>
            <span class="rr-card__st">✓ فیلتر فعال</span>
          </div>
        </button>`;
    }).join("");
  }

  function renderSections() {
    const q = norm(ST.q.trim());
    let totalVis = 0;

    const html = CATS.map((c, ci) => {
      if (ST.cat !== "all" && ST.cat !== c.id) return "";
      const rows = [];
      c.items.forEach((it, ii) => {
        if (matchItem(it, ST.prio, q)) rows.push({ it, ii });
      });
      if (!rows.length) return "";
      totalVis += rows.length;

      const vComps = visibleComps(c);
      const isSummaryOnly = ST.view === "summary" && !COMPS.length;

      return `
        <section class="rr-section" id="sec-${esc(c.id)}">
          <div class="rr-sh">
            <i class="rr-dot" style="background:${c.color}"></i>
            <h2>${esc(c.shortFa)}</h2>
            <small>${esc(c.shortEn)}</small>
            <span class="rr-cnt">${toFa(rows.length)} مورد</span>
          </div>
          <div class="rr-tscroll">
            <table class="rr-mx">
              <thead>
                <tr>
                  <th class="rr-col-crit">معیار و وضعیت<span class="rr-th-sub">برای جزئیات کامل کلیک کنید</span></th>
                  <th class="rr-col-base">🟦 ${esc(report.baseName)}<span class="rr-th-sub">${esc(report.baseSub)}</span></th>
                  ${!isSummaryOnly ? `<th class="rr-col-best">${esc(report.bestLabel)}<span class="rr-th-sub">مرجع مقایسه</span></th>` : ""}
                  <th class="rr-col-rec">${esc(report.recLabel)}<span class="rr-th-sub">پیشنهاد و اقدام UX</span></th>
                  ${vComps.map((cp) => `<th class="rr-col-comp">${esc(cp.name)}<span class="rr-th-sub">${esc(cp.grpFa)}</span></th>`).join("")}
                </tr>
              </thead>
              <tbody>
                ${rows
                  .map(({ it, ii }) => {
                    const baseImgs = (it.imgs && it.imgs.base) || [];
                    return `
                      <tr>
                        <td class="rr-col-crit">
                          <button type="button" class="rr-crit-btn" data-open-full="${ci}:${ii}">
                            <div class="rr-cmeta">
                              <i class="rr-tag ${it.sev}">${SEV_SHORT[it.sev] || it.sev}</i>
                              ${it.ux ? `<span class="rr-ux-pill">${esc(it.ux)}</span>` : ""}
                            </div>
                            <span class="rr-ctitle">${esc(it.title)}</span>
                          </button>
                        </td>
                        <td class="rr-col-base">
                          ${it.base ? `<div class="rr-cell-txt">${esc(it.base)}</div>` : `<span class="rr-cell-empty">—</span>`}
                          ${
                            baseImgs.length
                              ? `<button type="button" class="rr-img-btn base-btn" data-open-cmp="${ci}:${ii}:__base__">📷 مشاهده مستند تصویری${baseImgs.length > 1 ? ` (${toFa(baseImgs.length)})` : ""}</button>`
                              : ""
                          }
                        </td>
                        ${
                          !isSummaryOnly
                            ? `<td class="rr-col-best">${it.best ? `<div class="rr-cell-txt">${esc(it.best)}</div>` : `<span class="rr-cell-empty">—</span>`}</td>`
                            : ""
                        }
                        <td class="rr-col-rec">
                          ${it.rec ? `<div class="rr-cell-txt">${esc(it.rec)}</div>` : `<span class="rr-cell-empty">—</span>`}
                        </td>
                        ${vComps
                          .map((cp) => {
                            const txt = (it.crms && it.crms[cp.name]) || "";
                            return `
                              <td class="rr-col-comp">
                                ${txt ? `<div class="rr-cell-txt">${esc(txt)}</div>` : `<span class="rr-cell-empty">—</span>`}
                                ${txt ? `<button type="button" class="rr-img-btn" data-open-cmp="${ci}:${ii}:${esc(cp.name)}">⚖️ مقایسه</button>` : ""}
                              </td>`;
                          })
                          .join("")}
                      </tr>`;
                  })
                  .join("")}
              </tbody>
            </table>
          </div>
        </section>`;
    }).join("");

    sectionsEl.innerHTML = html;
    noneEl.hidden = totalVis > 0;
    initCursorScroll();
  }

  function apply() {
    renderCards();
    const q = norm(ST.q.trim());
    const isExec = ST.cat === "exec";

    const tabList = [["all", "همه", null, countMatches("all", ST.prio, q)]]
      .concat(CATS.map((c) => [c.id, c.shortFa, c.color, countMatches(c.id, ST.prio, q)]))
      .concat([["exec", "جمع‌بندی و نقشه راه", "#16a34a", null]]);

    tabsEl.innerHTML = tabList
      .map(
        (t) =>
          `<button type="button" class="rr-tab${ST.cat === t[0] ? " on" : ""}" data-tab-cat="${esc(t[0])}">${t[2] ? `<i style="background:${t[2]}"></i>` : ""}${esc(t[1])}${t[3] !== null ? `<small>${toFa(t[3])}</small>` : ""}</button>`
      )
      .join("");

    viewPillsEl.innerHTML = VIEWS.map(
      (v) =>
        `<button type="button" class="rr-pill${ST.view === v[0] && !isExec ? " v-on" : ""}" data-view="${esc(v[0])}">${esc(v[1])}</button>`
    ).join("");

    prioPillsEl.innerHTML = PRIOS.map(
      (p) =>
        `<button type="button" class="rr-pill${ST.prio === p[0] && !isExec ? " on" : ""}" data-prio="${esc(p[0])}">${esc(p[1])} (${toFa(countMatches(isExec ? "all" : ST.cat, p[0], q))})</button>`
    ).join("");

    if (isExec) {
      hideCurArr();
      sectionsEl.hidden = true;
      noneEl.hidden = true;
      if (execEl) execEl.hidden = false;
      return;
    }

    sectionsEl.hidden = false;
    if (execEl) execEl.hidden = ST.cat !== "all" || ST.prio !== "all" || q.length > 0;
    renderSections();
  }

  function showM() {
    mdl.classList.add("open");
    document.body.style.overflow = "hidden";
    mdl.scrollTop = 0;
  }

  function closeM() {
    mdl.classList.remove("open");
    document.body.style.overflow = "";
  }

  function renderFigs(keys) {
    return (keys || [])
      .filter((k) => IM[k])
      .map(
        (k) =>
          `<figure class="rr-fig"><figcaption>${esc(IM[k].caption)}</figcaption><img src="${IM[k].src}" alt="${esc(IM[k].caption)}" data-zoom-img="1" loading="lazy" /></figure>`
      )
      .join("");
  }

  function openCompare(ci, ii, compName) {
    hideCurArr();
    const c = CATS[ci];
    const it = c?.items?.[ii];
    if (!c || !it) return;

    const isOnlyBase = compName === "__base__";
    const baseImgs = (it.imgs && it.imgs.base) || [];

    mh.innerHTML = `
      <div>
        <div class="rr-chips">
          <i class="rr-tag" style="background:color-mix(in srgb,${c.color} 14%,transparent);color:${c.color}">${esc(c.shortFa)}</i>
          <i class="rr-tag ${it.sev}">${SEV_LABEL[it.sev] || it.sev}</i>
          <span class="rr-ux-pill">${isOnlyBase ? `مستندات ${esc(report.baseName)}` : `مقایسه: ${esc(report.baseName)} در برابر ${esc(compName)}`}</span>
        </div>
        <h3>${esc(it.title)}</h3>
      </div>
      <button type="button" class="rr-x" data-close-mdl="1" aria-label="بستن">×</button>`;

    if (isOnlyBase) {
      const sBase = calcScore(it.base, report.baseName, it.best);
      const rateHtml =
        sBase !== null
          ? `<div class="rr-rate-banner" style="grid-template-columns:1fr"><div class="rr-rate-side"><div class="rr-rate-top"><strong>🟦 ارزیابی وضعیت ${esc(report.baseName)} در این شاخص</strong><span class="rr-rate-num" style="color:${scoreColor(sBase)}">${toFa(sBase)} <small>/ ۱۰</small></span></div><div class="rr-rate-track"><div class="rr-rate-fill" style="width:${sBase * 10}%;background:${scoreColor(sBase)}"></div></div></div></div>`
          : "";

      mb.innerHTML = `
        ${rateHtml}
        ${it.rec ? `<div class="rr-why ${it.sev}"><b>🎯 راهکار پیشنهادی</b><p>${esc(it.rec)}</p></div>` : ""}
        <div class="rr-box base">
          <h4>🟦 ${esc(report.baseName)} <small>EVIDENCE</small></h4>
          <div class="rr-box-txt">${esc(it.base || "—")}</div>
          ${baseImgs.length ? `<div class="rr-diff${baseImgs.length === 1 ? " rr-diff--1" : ""}">${renderFigs(baseImgs)}</div>` : ""}
        </div>`;
    } else {
      const compTxt = (it.crms && it.crms[compName]) || "—";
      const sBase = calcScore(it.base, report.baseName, it.best);
      const sComp = calcScore(compTxt, compName, it.best);
      let vsCls = "";
      let vsTxt = "هم‌سطح";
      if (sBase !== null && sComp !== null) {
        const d = Math.round((sComp - sBase) * 10) / 10;
        if (d > 0.2) {
          vsCls = "win-comp";
          vsTxt = `برتری ${esc(compName)} (+${toFa(d)})`;
        } else if (d < -0.2) {
          vsCls = "win-base";
          vsTxt = `برتری ${esc(report.baseName)} (+${toFa(Math.abs(d))})`;
        }
      }

      mb.innerHTML = `
        <div class="rr-rate-banner">
          <div>
            <div class="rr-rate-top"><strong>🟦 ${esc(report.baseName)}</strong><span class="rr-rate-num" style="color:${scoreColor(sBase)}">${sBase !== null ? `${toFa(sBase)} <small>/ ۱۰</small>` : "—"}</span></div>
            <div class="rr-rate-track"><div class="rr-rate-fill" style="width:${sBase !== null ? sBase * 10 : 0}%;background:${scoreColor(sBase)}"></div></div>
          </div>
          <div class="rr-rate-vs ${vsCls}">${vsTxt}</div>
          <div>
            <div class="rr-rate-top"><strong>${esc(compName)}</strong><span class="rr-rate-num" style="color:${scoreColor(sComp)}">${sComp !== null ? `${toFa(sComp)} <small>/ ۱۰</small>` : "—"}</span></div>
            <div class="rr-rate-track"><div class="rr-rate-fill" style="width:${sComp !== null ? sComp * 10 : 0}%;background:${scoreColor(sComp)}"></div></div>
          </div>
        </div>
        ${it.rec ? `<div class="rr-why ${it.sev}"><b>🎯 راهکار پیشنهادی برای ایران‌سرور</b><p>${esc(it.rec)}</p></div>` : ""}
        <div class="rr-diff">
          <div class="rr-box base">
            <h4>🟦 ${esc(report.baseName)} <small>BASELINE</small></h4>
            <div class="rr-box-txt">${esc(it.base || "—")}</div>
          </div>
          <div class="rr-box best">
            <h4>${esc(compName)} <small>COMPETITOR</small></h4>
            <div class="rr-box-txt">${esc(compTxt)}</div>
          </div>
        </div>
        ${baseImgs.length ? `<div class="rr-sec-lbl">مستندات تصویری مرتبط (برای بزرگ‌نمایی کلیک کنید)</div><div class="rr-diff${baseImgs.length === 1 ? " rr-diff--1" : ""}">${renderFigs(baseImgs)}</div>` : ""}`;
    }
    showM();
  }

  function openFull(ci, ii) {
    hideCurArr();
    const c = CATS[ci];
    const it = c?.items?.[ii];
    if (!c || !it) return;

    const baseImgs = (it.imgs && it.imgs.base) || [];
    const compEntries = COMPS.filter((cp) => it.crms && it.crms[cp.name]);

    mh.innerHTML = `
      <div>
        <div class="rr-chips">
          <i class="rr-tag" style="background:color-mix(in srgb,${c.color} 14%,transparent);color:${c.color}">${esc(c.shortFa)}</i>
          <i class="rr-tag ${it.sev}">${SEV_LABEL[it.sev] || it.sev}</i>
          ${it.ux ? `<span class="rr-ux-pill">${esc(it.ux)}</span>` : ""}
        </div>
        <h3>${esc(it.title)}</h3>
      </div>
      <button type="button" class="rr-x" data-close-mdl="1" aria-label="بستن">×</button>`;

    mb.innerHTML = `
      ${it.rec ? `<div class="rr-why ${it.sev}"><b>🎯 راهکار و اقدام پیشنهادی UX</b><p>${esc(it.rec)}</p></div>` : ""}
      <div class="rr-diff">
        <div class="rr-box base">
          <h4>🟦 ${esc(report.baseName)} <small>BASELINE</small></h4>
          <div class="rr-box-txt">${esc(it.base || "—")}</div>
        </div>
        <div class="rr-box best">
          <h4>${esc(report.bestLabel)} <small>BENCHMARK</small></h4>
          <div class="rr-box-txt">${esc(it.best || "—")}</div>
        </div>
      </div>
      ${
        compEntries.length
          ? `<div class="rr-sec-lbl">مقایسه رقبا (${toFa(compEntries.length)} برند)</div>
             <div class="rr-comp-grid">
               ${compEntries
                 .map(
                   (cp) => `
                 <div class="rr-cbox">
                   <div class="rr-cbox-h"><strong>${esc(cp.name)}</strong><span>${esc(cp.grpFa)}</span></div>
                   <div>${esc(it.crms[cp.name])}</div>
                   <button type="button" class="rr-img-btn" data-open-cmp="${ci}:${ii}:${esc(cp.name)}">⚖️ مقایسه امتیازی با ایران‌سرور</button>
                 </div>`
                 )
                 .join("")}
             </div>`
          : ""
      }
      ${
        baseImgs.length
          ? `<div class="rr-sec-lbl">مستندات تصویری این معیار (${toFa(baseImgs.length)} تصویر — برای بزرگ‌نمایی کلیک کنید)</div>
             <div class="rr-diff${baseImgs.length === 1 ? " rr-diff--1" : ""}">${renderFigs(baseImgs)}</div>`
          : ""
      }`;
    showM();
  }

  /* Search Autocomplete */
  let sel = -1;
  let SI = [];
  const hl = (t, q) => {
    const i = q ? norm(t).indexOf(q) : -1;
    return i < 0 ? esc(t) : esc(t.slice(0, i)) + "<mark>" + esc(t.slice(i, i + q.length)) + "</mark>" + esc(t.slice(i + q.length));
  };
  const SUGGEST_BRANDS = COMPS.length ? [report.baseName, ...COMPS.map((c) => c.name)] : CATS.map((c) => c.shortFa);

  function buildSug() {
    const q = norm(qi.value.trim());
    SI = [];
    let h = "";
    const add = (s, main, meta) => {
      SI.push(s);
      return `<button type="button" class="rr-si" role="option" data-sug-k="${SI.length - 1}"><span>${main}</span><em>${esc(meta)}</em></button>`;
    };

    const cs = SUGGEST_BRANDS.filter((name) => !q || norm(name).includes(q)).slice(0, q ? 5 : 6);
    if (cs.length) {
      h += `<h5>${COMPS.length ? (q ? "رقبا و برندها" : "جستجوی سریع بر اساس رقیب") : "بخش‌های گزارش"}</h5>`;
      cs.forEach((name) => {
        h += add({ t: "q", v: name }, hl(name, q), "فیلتر");
      });
    }

    if (q) {
      const ms = [];
      CATS.forEach((c, ci) =>
        c.items.forEach((it, ii) => {
          if (norm(it.title).includes(q) || norm(it.ux).includes(q)) ms.push([ci, ii]);
        })
      );
      if (ms.length) {
        h += "<h5>معیارها و یافته‌ها</h5>";
        ms.slice(0, 6).forEach(([ci, ii]) => {
          h += add({ t: "i", ci, ii }, hl(CATS[ci].items[ii].title, q), CATS[ci].shortFa);
        });
      }
    }

    if (!SI.length) h = '<div class="rr-sug-empty">نتیجه‌ای پیدا نشد</div>';
    sug.innerHTML = h;
  }

  function paintSug() {
    sug.querySelectorAll(".rr-si").forEach((b, i) => b.classList.toggle("on", i === sel));
  }
  function openSug() {
    buildSug();
    sug.hidden = false;
    qi.setAttribute("aria-expanded", "true");
  }
  function closeSug() {
    sug.hidden = true;
    sel = -1;
    qi.setAttribute("aria-expanded", "false");
  }
  function pickSug(k) {
    const s = SI[k];
    if (!s) return;
    closeSug();
    if (s.t === "i") {
      openFull(s.ci, s.ii);
    } else {
      if (ST.cat === "exec") ST.cat = "all";
      qi.value = s.v;
      ST.q = s.v;
      sx.hidden = false;
      apply();
    }
  }

  /* Event Delegation */
  cardsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-card-cat]");
    if (!btn) return;
    const id = btn.getAttribute("data-card-cat");
    ST.cat = ST.cat === id ? "all" : id;
    apply();
  });

  tabsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-tab-cat]");
    if (!btn) return;
    ST.cat = btn.getAttribute("data-tab-cat");
    apply();
  });

  viewPillsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-view]");
    if (!btn) return;
    if (ST.cat === "exec") ST.cat = "all";
    ST.view = btn.getAttribute("data-view");
    apply();
  });

  prioPillsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-prio]");
    if (!btn) return;
    if (ST.cat === "exec") ST.cat = "all";
    ST.prio = btn.getAttribute("data-prio");
    apply();
  });

  document.addEventListener("click", (e) => {
    const fullBtn = e.target.closest("[data-open-full]");
    if (fullBtn) {
      const [ci, ii] = fullBtn.getAttribute("data-open-full").split(":").map(Number);
      openFull(ci, ii);
      return;
    }
    const cmpBtn = e.target.closest("[data-open-cmp]");
    if (cmpBtn) {
      const raw = cmpBtn.getAttribute("data-open-cmp");
      const first = raw.indexOf(":");
      const second = raw.indexOf(":", first + 1);
      const ci = Number(raw.slice(0, first));
      const ii = Number(raw.slice(first + 1, second));
      const compName = raw.slice(second + 1);
      openCompare(ci, ii, compName);
      return;
    }
    if (e.target.closest("[data-close-mdl]")) {
      closeM();
      return;
    }
    const zImg = e.target.closest("[data-zoom-img]");
    if (zImg) {
      lbi.src = zImg.src;
      lbi.alt = zImg.alt || "";
      lb.classList.add("open");
    }
  });

  mdl.addEventListener("click", (e) => {
    if (e.target === mdl) closeM();
  });
  lb.addEventListener("click", () => lb.classList.remove("open"));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lb.classList.contains("open")) lb.classList.remove("open");
      else if (mdl.classList.contains("open")) closeM();
    }
  });

  qi.addEventListener("input", () => {
    if (ST.cat === "exec") ST.cat = "all";
    ST.q = qi.value;
    sx.hidden = !qi.value;
    apply();
    sel = -1;
    openSug();
  });
  qi.addEventListener("focus", openSug);
  qi.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (sug.hidden) openSug();
      if (!SI.length) return;
      sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + SI.length) % SI.length;
      paintSug();
    } else if (e.key === "Enter") {
      if (sel >= 0) {
        e.preventDefault();
        pickSug(sel);
      } else {
        closeSug();
      }
    } else if (e.key === "Escape") {
      closeSug();
    }
  });
  sug.addEventListener("mousedown", (e) => {
    const b = e.target.closest("[data-sug-k]");
    if (b) {
      e.preventDefault();
      pickSug(Number(b.getAttribute("data-sug-k")));
    }
  });
  sx.addEventListener("click", () => {
    qi.value = "";
    ST.q = "";
    sx.hidden = true;
    apply();
    qi.focus();
  });
  document.addEventListener("mousedown", (e) => {
    if (sw && !sw.contains(e.target)) closeSug();
  });

  apply();
}
