// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.biton-law.com",
    googleSiteVerification: "0Inf2hqQPfiBjtL4hlj6f7JVUNDZ6wshUxfiBQBxLD0"
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.biton-law.com/","title_tag":"עורכת דין באר שבע | חדוה ביטון","meta_description":"משרד עורכת דין ונוטריון בבאר שבע - משפט אזרחי, דיני נזיקין, חוזים, ירושה וייפוי כוח מתמשך. ניסיון מקצועי ומענה אישי של מעל 35 שנים."},{"page_url":"https://www.biton-law.com/practices","title_tag":"מקרקעין ונדל\"ן ודיני נזיקין באר שבע | חדוה ביטון","meta_description":"תחומי התמחות: מקרקעין ונדל\"ן, חוזים, תביעות נזיקין, תאונות דרכים, הסכמי ממון וייפוי כוח מתמשך. שירות משפטי מקצועי בבאר שבע."},{"page_url":"https://www.biton-law.com/about","title_tag":"משפט אזרחי באר שבע | חדוה ביטון","meta_description":"עו\"ד חדוה ביטון - 35 שנות ניסיון בבאר שבע בייעוץ וייצוג במשפט אזרחי, דיני נזיקין, מקרקעין, ירושות ושירותי נוטריון."},{"page_url":"https://www.biton-law.com/contact","title_tag":"נוטריון באר שבע | חדוה ביטון","meta_description":"צרו קשר עם משרד עורכת דין ונוטריון חדוה ביטון בבאר שבע לטיפול בנוטריון, ירושה, חוזים ודיני נזיקין. טלפון: 08-6281535."}],"keywords":["משפט אזרחי באר שבע","דיני נזיקין באר שבע","עורכת דין באר שבע","חוזים באר שבע","נוטריון באר שבע","ירושה ועיזבונות באר שבע","תאונות דרכים באר שבע","ייפוי כוח מתמשך באר שבע","מקרקעין ונדל\"ן באר שבע"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  "name": "חדוה ביטון - משרד עו\"ד ונוטריון בבאר שבע",
  "url": "https://www.biton-law.com/",
  "logo": "https://static.wixstatic.com/media/23c645_5cfacaf27cda44a2ae1ef631cc8213b2%7Emv2.png",
  "image": "https://static.wixstatic.com/media/23c645_20801b8e4c614d5984adb7af80a397ce%7Emv2.jpg",
  "description": "עו\"ד ונוטריון חדוה ביטון עוסקת בעריכת דין מזה כ-35 שנה. במשרדה העצמאי הממוקם בבאר שבע, היא מספקת מגוון שירותים משפטיים בתחומים: משפט אזרחי ומקרקעין, חוזים ותביעות כספיות שונות, הסכמי ממון, עריכת ייפוי כוח מתמשך, אפוטרופסות, נזיקין ותאונות דרכים, ירושה ועיזבונות, שירותי נוטריון.",
  "founder": {
    "@type": "Person",
    "name": "חדוה ביטון",
    "jobTitle": "עו\"ד ונוטריון",
    "alumniOf": "אוניברסיטת תל אביב",
    "description": "בוגרת לימודי משפטים באוניברסיטת תל אביב, חברה מן המניין בלשכת עורכי הדין, בעלת למעלה משלושה עשורים ניסיון. עוטרה בשנת 2013 באות \"יקיר המקצוע\" מטעם לשכת עורכי הדין."
  },
  "award": "יקיר המקצוע - לשכת עורכי הדין, 2013",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "שד' שז\"ר 31א', בית השקמה קומה 4",
    "addressLocality": "באר-שבע"
  },
  "telephone": "08-6281535",
  "faxNumber": "08-6281536",
  "email": "bitonlaw@gmail.com",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "08-6281535",
    "faxNumber": "08-6281536",
    "email": "bitonlaw@gmail.com",
    "contactType": "customer service",
    "areaServed": "באר-שבע",
    "availableLanguage": [
      "עברית",
      "אנגלית"
    ]
  },
  "areaServed": "באר-שבע",
  "service": [
    {
      "@type": "Service",
      "name": "נוטריון"
    },
    {
      "@type": "Service",
      "name": "ייפוי כוח"
    },
    {
      "@type": "Service",
      "name": "צוואה נוטריונית"
    },
    {
      "@type": "Service",
      "name": "משפט מסחרי"
    },
    {
      "@type": "Service",
      "name": "נזיקין, תאונות וביטוח"
    },
    {
      "@type": "Service",
      "name": "דיני משפחה וירושה"
    },
    {
      "@type": "Service",
      "name": "דיני עבודה"
    },
    {
      "@type": "Service",
      "name": "הוצאה לפועל"
    },
    {
      "@type": "Service",
      "name": "מקרקעין ונדל\"ן"
    }
  ],
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://www.biton-law.com/"
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
