/* くらしのナビ：アクセス・収益導線の計測
 * Measurement ID: G-J79VXDWMTV
 * Do not collect personal details or email addresses.
 */
(function (window, document) {
  "use strict";

  if (window.__kurashiAnalyticsInitialized) return;
  window.__kurashiAnalyticsInitialized = true;

  var measurementId = "G-J79VXDWMTV";
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", measurementId);

  var script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(measurementId);
  document.head.appendChild(script);

  function sendEvent(name, params) {
    if (typeof window.gtag === "function") {
      window.gtag("event", name, params || {});
    }
  }

  document.addEventListener("click", function (event) {
    var target = event.target;
    if (!target || typeof target.closest !== "function") return;

    var link = target.closest("a");
    if (!link) return;

    var href = link.getAttribute("href") || "";
    var page = window.location.pathname || "/";
    var leadType = link.getAttribute("data-analytics-lead");

    if (href.indexOf("mailto:") === 0) {
      sendEvent("business_inquiry_click", {
        inquiry_type: leadType || "email_inquiry",
        source_page: page,
        link_type: "mailto"
      });
      return;
    }

    if (href.indexOf("tel:") === 0 && link.closest(".local-company-card, .contact-card")) {
      sendEvent("business_phone_click", {
        source_page: page,
        business_category: link.closest(".local-company-card") ? "local_directory" : "official_contact"
      });
      return;
    }

    if (link.closest(".local-company-card") && /^https?:\/\//i.test(href)) {
      sendEvent("business_website_click", {
        lead_source_page: page,
        link_domain: (function () {
          try { return new URL(href).hostname; } catch (_) { return ""; }
        })()
      });
      return;
    }

    if (href.indexOf("contractors.html") !== -1 && link.closest(".area-cta, .howto")) {
      sendEvent("area_cta_click", { link_source_page: page });
      return;
    }

    if (href.indexOf("business-partners.html") !== -1) {
      sendEvent("business_partner_page_click", { link_source_page: page });
    }
  });

  document.addEventListener("change", function (event) {
    var target = event.target;
    if (!target || !target.matches || !target.matches(".local-company-select")) return;
    sendEvent("company_directory_prefecture_select", {
      prefecture: target.value || "not_selected",
      directory_id: target.id || "unknown"
    });
  });

  if (window.location.pathname.indexOf("business-partners.html") !== -1) {
    sendEvent("business_partner_page_view", { page_location: window.location.pathname });
  }
})(window, document);
