/* ==========================================================================
   IranServer UX Research Archive — Central Index (Sorted Newest-First)
   ========================================================================== */

import { REPORT_DOMAIN_BENCHMARK } from "./domain-benchmark.js?v=20261129-2319";
import { REPORT_CLOUD_SERVICES } from "./cloud-services.js?v=20261129-2319";
import { REPORT_CART_CHECKOUT } from "./cart-checkout.js?v=20261129-2319";
import { REPORT_HOMEPAGE_QUARTERLY } from "./homepage-quarterly.js?v=20261129-2319";

export const IRANSERVER_REPORTS = [
  REPORT_DOMAIN_BENCHMARK,
  REPORT_CLOUD_SERVICES,
  REPORT_CART_CHECKOUT,
  REPORT_HOMEPAGE_QUARTERLY,
];

export const IRANSERVER_HUB_META = {
  eyebrow: "IranServer · Product Design & UX Research Archive",
  title: "آرشیو گزارش‌های تحقیق و تحلیل UX ایران‌سرور",
  subtitle:
    "مجموعه ۴ پژوهش محصول و تجربه کاربری انجام‌شده در ایران‌سرور (تیر تا دی ۱۴۰۴) شامل تحلیل کمی سه‌ماهه صفحه اصلی، ممیزی قیف سبد خرید، دیسکاوری فلو سرورهای ابری و بنچمارک ۱۶ برند در فرآیند خرید دامنه.",
  filters: [
    { id: "all", label: "همه گزارش‌ها" },
    { id: "benchmark", label: "بنچمارک رقبا", slugs: ["domain-benchmark", "cloud-services", "cart-checkout"] },
    { id: "analytics", label: "تحلیل GA4 و Clarity", slugs: ["homepage-quarterly", "cart-checkout", "cloud-services"] },
    { id: "heuristics", label: "ارزیابی هیوریستیک نیلسن", slugs: ["cart-checkout", "cloud-services"] },
  ],
};

export function getResearchReportBySlug(slug) {
  return IRANSERVER_REPORTS.find((r) => r.slug === slug) || null;
}
