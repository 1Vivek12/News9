/* ==========================================================================
   NEWS9 – THE VOICE OF TRUTH
   Steps 5 & 9: Dynamic Homepage Rendering from Shared NEWS9_DATA Store
   - Preserves approved masthead, navigation, ticker, HTML, and CSS layout.
   - Renders only published articles (status === "published").
   - Prevents duplicate cards within each section & on repeated init.
   - Safe fallbacks for missing images and optional fields.
   ========================================================================== */

(function () {
  "use strict";

  const toast = document.getElementById("news9-preview-toast");
  const toastMsg = document.getElementById("news9-preview-toast-msg");
  const toastClose = document.getElementById("news9-preview-toast-close");
  let toastTimer = null;

  function showNotice(message) {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.hidden = false;
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.hidden = true;
    }, 4500);
  }

  if (toastClose && toast) {
    toastClose.addEventListener("click", function () {
      toast.hidden = true;
      if (toastTimer) window.clearTimeout(toastTimer);
    });
  }

  /* ------------------------------------------------------------------------
     1. Smooth section scrolling for same-page hash links
     ------------------------------------------------------------------------ */
  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function scrollToAnchor(hash) {
    if (!hash || !hash.startsWith("#")) return false;
    const id = hash.slice(1);
    const target = document.getElementById(id);
    if (!target) return false;
    target.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
    return true;
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    const href = link.getAttribute("href");
    if (!href || href === "#" || href.startsWith("#demo")) return;
    link.addEventListener("click", function () {
      window.requestAnimationFrame(function () {
        scrollToAnchor(href);
      });
    });
  });

  /* ------------------------------------------------------------------------
     2. Honest Preview Feedback for remaining DEMO actions (e.g. LIVE notice)
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-demo-action]").forEach(function (el) {
    el.addEventListener("click", function (event) {
      event.preventDefault();
      const action = el.getAttribute("data-demo-action");
      if (action === "live") {
        showNotice(
          "NEWS9 LIVE प्रीव्यू: लाइव स्ट्रीम प्लेयर अगले चरण में जोड़ा जाएगा।"
        );
      } else {
        showNotice(
          "डेमो प्रीव्यू: यह अनुभाग अभी केवल लेआउट परीक्षण के लिए उपलब्ध है।"
        );
      }
    });
  });

  /* ------------------------------------------------------------------------
     3. Safe DOM Helpers for Dynamic Card Rendering
     ------------------------------------------------------------------------ */
  const FALLBACK_IMG = {
    src: "placeholders/latest-news.svg",
    alt: "डेमो प्लेसहोल्डर चित्र",
  };
  const FALLBACK_DATE = "प्रकाशन तिथि व समय: SAMPLE";
  const FALLBACK_TITLE = "डेमो शीर्षक";

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function articleHref(item) {
    return "news9-article.html?slug=" + encodeURIComponent(item.slug || "");
  }

  function applySafeImg(imgEl, record, eager) {
    const img =
      record && record.image && typeof record.image === "object"
        ? record.image
        : null;
    imgEl.src =
      img && typeof img.src === "string" && img.src.trim()
        ? img.src
        : FALLBACK_IMG.src;
    imgEl.alt =
      img && typeof img.alt === "string" && img.alt.trim()
        ? img.alt
        : FALLBACK_IMG.alt;
    imgEl.loading = eager ? "eager" : "lazy";
    imgEl.onerror = function () {
      if (imgEl.dataset.fallbackApplied) return;
      imgEl.dataset.fallbackApplied = "1";
      imgEl.src = FALLBACK_IMG.src;
      imgEl.alt = FALLBACK_IMG.alt;
    };
  }

  function makeMedia(item, width, height, eager, isVideo) {
    const media = el("div", "news9-media");
    const img = el("img");
    applySafeImg(img, item, eager);
    img.width = width || 800;
    img.height = height || 450;
    media.appendChild(img);
    if (isVideo) {
      const overlay = el("span", "news9-play-overlay");
      overlay.setAttribute("aria-hidden", "true");
      const btn = el("span", "news9-play-btn");
      btn.appendChild(el("span", "news9-play-triangle"));
      overlay.appendChild(btn);
      media.appendChild(overlay);
      media.appendChild(el("span", "news9-duration", item.duration || "00:00"));
    }
    return media;
  }

  function makeMetaRow(item, tagLabel) {
    const meta = el("div", "news9-meta");
    meta.appendChild(
      el("span", "news9-kicker", item.kicker || item.category || "NEWS9")
    );
    if (item.isSample !== false) {
      const tag = el("span", "news9-sample-tag", tagLabel || "DEMO");
      tag.setAttribute("lang", "en");
      meta.appendChild(tag);
    }
    return meta;
  }

  function uniqueBySlug(list, limit) {
    const seen = new Set();
    const out = [];
    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      if (!item || !item.slug || seen.has(item.slug)) continue;
      seen.add(item.slug);
      out.push(item);
      if (limit && out.length >= limit) break;
    }
    return out;
  }

  /* ------------------------------------------------------------------------
     4. Dynamic Card Builders (Exact Approved Markup & CSS Classes)
     ------------------------------------------------------------------------ */
  function buildLeadCard(item) {
    const article = el("article", "news9-lead");
    const link = el("a", "news9-card-link");
    link.href = articleHref(item);
    link.appendChild(makeMedia(item, 1200, 675, true, false));

    const body = el("div", "news9-lead__body");
    const meta = makeMetaRow(item, "DEMO");
    meta.appendChild(el("span", "news9-time", item.date || FALLBACK_DATE));
    body.appendChild(meta);
    body.appendChild(el("h1", "news9-lead__title", item.title || FALLBACK_TITLE));
    body.appendChild(el("p", "news9-lead__summary", item.summary || ""));

    const byline = el("div", "news9-lead__byline");
    byline.appendChild(
      el("span", "", "स्रोत: " + (item.author || "डेमो प्लेसहोल्डर"))
    );
    const sep = el("span", "", "|");
    sep.setAttribute("aria-hidden", "true");
    byline.appendChild(sep);
    byline.appendChild(
      el("span", "", "श्रेणी: " + (item.kicker || item.category || "सामान्य"))
    );
    body.appendChild(byline);

    link.appendChild(body);
    article.appendChild(link);
    return article;
  }

  function buildStandardCard(item, includeSummary, eager) {
    const card = el("article", "news9-card");
    const link = el("a", "news9-card-link");
    link.href = articleHref(item);
    link.appendChild(makeMedia(item, 800, 450, eager, false));

    const body = el("div", "news9-card__body");
    body.appendChild(makeMetaRow(item, "DEMO"));
    body.appendChild(el("h3", "news9-card__title", item.title || FALLBACK_TITLE));
    if (includeSummary && item.summary) {
      body.appendChild(el("p", "news9-card__summary", item.summary));
    }
    const footer = el("div", "news9-card__footer");
    footer.appendChild(el("span", "news9-time", item.date || FALLBACK_DATE));
    body.appendChild(footer);

    link.appendChild(body);
    card.appendChild(link);
    return card;
  }

  function buildFeedItem(item) {
    const row = el("article", "news9-feed-item");
    const mediaLink = el("a", "news9-media");
    mediaLink.href = articleHref(item);
    mediaLink.setAttribute("aria-label", item.title || FALLBACK_TITLE);
    const img = el("img");
    applySafeImg(img, item, false);
    img.width = 800;
    img.height = 450;
    mediaLink.appendChild(img);

    const textCol = el("div");
    textCol.style.minWidth = "0";
    const link = el("a", "news9-card-link");
    link.href = articleHref(item);
    link.appendChild(makeMetaRow(item, "DEMO"));
    link.appendChild(el("h3", "news9-feed__title", item.title || FALLBACK_TITLE));
    const footer = el("div", "news9-feed__footer");
    footer.appendChild(el("span", "news9-time", item.date || FALLBACK_DATE));
    textCol.append(link, footer);

    row.append(mediaLink, textCol);
    return row;
  }

  function buildVideoCard(item) {
    const card = el("article", "news9-video-card");
    const link = el("a", "news9-card-link");
    link.href = articleHref(item);
    link.appendChild(makeMedia(item, 800, 450, false, true));

    const body = el("div", "news9-video__body");
    body.appendChild(el("h3", "news9-video__title", item.title || FALLBACK_TITLE));
    const meta = el("div", "news9-video__meta");
    if (item.isSample !== false) {
      const pill = el("span", "news9-demo-pill news9-demo-pill--light", "SAMPLE");
      pill.setAttribute("lang", "en");
      meta.appendChild(pill);
    }
    meta.appendChild(el("span", "", "अवधि: " + (item.duration || "प्लेसहोल्डर")));
    body.appendChild(meta);

    link.appendChild(body);
    card.appendChild(link);
    return card;
  }

  /* ------------------------------------------------------------------------
     5. Dynamic Homepage Section Renderer
     ------------------------------------------------------------------------ */
  function renderHomepage() {
    const data = window.NEWS9_DATA;
    if (!data || typeof data.getPublishedArticles !== "function") return;

    const mainEl = document.getElementById("main-content");
    if (mainEl && mainEl.dataset.news9Rendered === "1") return;

    const published = uniqueBySlug(data.getPublishedArticles());
    if (!published.length) return;

    // 1. Lead story + 2 supporting cards
    const leadGrid = document.querySelector("#home .news9-lead-grid");
    if (leadGrid) {
      const lead =
        published.find(function (a) { return a.isLead; }) ||
        published.find(function (a) { return a.featured; }) ||
        published[0];
      const supportCandidates = published.filter(function (a) {
        return a.slug !== lead.slug;
      });
      const support = uniqueBySlug(
        supportCandidates
          .filter(function (a) { return a.featured; })
          .concat(supportCandidates),
        2
      );

      leadGrid.textContent = "";
      leadGrid.appendChild(buildLeadCard(lead));

      const stack = el("div", "news9-lead-stack");
      support.forEach(function (item) {
        stack.appendChild(buildStandardCard(item, false, true));
      });
      leadGrid.appendChild(stack);
    }

    // 2. Latest News feed (4 unique published stories)
    const feedList = document.querySelector("#latest .news9-feed-list");
    if (feedList) {
      const latestPool = data.getLatestArticles
        ? data.getLatestArticles("lead-demo-headline", 10)
        : published;
      const latestItems = uniqueBySlug(latestPool, 4);
      feedList.textContent = "";
      latestItems.forEach(function (item) {
        feedList.appendChild(buildFeedItem(item));
      });
    }

    // 3. Sidebar Trending News (4 unique published stories)
    const trendingList = document.querySelector(".news9-trending-list");
    if (trendingList) {
      const trendingItems = uniqueBySlug(
        published.filter(function (a) { return a.isTrending; }).concat(published),
        4
      );
      trendingList.textContent = "";
      trendingItems.forEach(function (item) {
        const li = el("li", "news9-trending-item");
        const link = el("a", "news9-trending-link", item.title || FALLBACK_TITLE);
        link.href = articleHref(item);
        li.appendChild(link);
        li.appendChild(el("span", "news9-time", item.date || FALLBACK_DATE));
        trendingList.appendChild(li);
      });
    }

    // 4. Sidebar Most Read (5 unique published stories)
    const mostReadList = document.querySelector(".news9-mostread-list");
    if (mostReadList) {
      const mostReadItems = uniqueBySlug(published, 5);
      mostReadList.textContent = "";
      mostReadItems.forEach(function (item, idx) {
        const li = el("li", "news9-mostread-item");
        const rank = el("span", "news9-rank", String(idx + 1).padStart(2, "0"));
        rank.setAttribute("aria-hidden", "true");
        const link = el("a", "news9-trending-link", item.title || FALLBACK_TITLE);
        link.href = articleHref(item);
        li.append(rank, link);
        mostReadList.appendChild(li);
      });
    }

    // 5. Gorakhpur (4 cards) & Uttar Pradesh (3 cards)
    function renderCategoryGrid(selector, catSlug, limit) {
      const grid = document.querySelector(selector);
      if (!grid || !data.getArticlesByCategory) return;
      const items = uniqueBySlug(data.getArticlesByCategory(catSlug), limit);
      if (!items.length) return;
      grid.textContent = "";
      items.forEach(function (item) {
        grid.appendChild(buildStandardCard(item, true, false));
      });
    }

    renderCategoryGrid("#gorakhpur .news9-card-grid", "gorakhpur", 4);
    renderCategoryGrid("#up .news9-card-grid", "up", 3);

    // 6. Politics (1 feature card + 3 related list items)
    const polGrid = document.querySelector("#politics .news9-politics-grid");
    if (polGrid && data.getArticlesByCategory) {
      const polItems = uniqueBySlug(data.getArticlesByCategory("politics"));
      if (polItems.length) {
        const polFeature =
          polItems.find(function (a) { return a.featured; }) || polItems[0];
        const polRelated = polItems
          .filter(function (a) { return a.slug !== polFeature.slug; })
          .slice(0, 3);

        polGrid.textContent = "";
        const featureCard = el("article", "news9-card");
        const fLink = el("a", "news9-card-link");
        fLink.href = articleHref(polFeature);
        fLink.appendChild(makeMedia(polFeature, 800, 450, false, false));
        const fBody = el("div", "news9-card__body");
        fBody.appendChild(
          makeMetaRow(
            polFeature,
            polFeature.featured ? "DEMO FEATURE" : "DEMO"
          )
        );
        const fTitle = el(
          "h3",
          "news9-card__title",
          polFeature.title || FALLBACK_TITLE
        );
        fTitle.style.fontSize = "1.3rem";
        fBody.appendChild(fTitle);
        if (polFeature.summary) {
          fBody.appendChild(el("p", "news9-card__summary", polFeature.summary));
        }
        const fFooter = el("div", "news9-card__footer");
        fFooter.appendChild(
          el("span", "news9-time", polFeature.date || FALLBACK_DATE)
        );
        fBody.appendChild(fFooter);
        fLink.appendChild(fBody);
        featureCard.appendChild(fLink);
        polGrid.appendChild(featureCard);

        const relList = el("ul", "news9-related-list");
        relList.setAttribute("aria-label", "संबंधित डेमो राजनीतिक खबरें");
        polRelated.forEach(function (item) {
          const li = el("li", "news9-related-item");
          const rLink = el("a", "news9-card-link");
          rLink.href = articleHref(item);
          rLink.appendChild(makeMetaRow(item, "DEMO"));
          rLink.appendChild(
            el("h3", "news9-card__title", item.title || FALLBACK_TITLE)
          );
          rLink.appendChild(
            el("span", "news9-time", item.date || FALLBACK_DATE)
          );
          li.appendChild(rLink);
          relList.appendChild(li);
        });
        polGrid.appendChild(relList);
      }
    }

    // 7. Video News (4 video cards)
    const videoGrid = document.querySelector("#video .news9-video-grid");
    if (videoGrid && data.getArticlesByCategory) {
      const videoItems = uniqueBySlug(data.getArticlesByCategory("video"), 4);
      if (videoItems.length) {
        videoGrid.textContent = "";
        videoItems.forEach(function (item) {
          videoGrid.appendChild(buildVideoCard(item));
        });
      }
    }

    // 8. Other Categories (India, World, Sports, Entertainment, Business — 2 each)
    ["india", "world", "sports", "entertainment", "business"].forEach(
      function (slug) {
        const container = document.querySelector("#" + slug + " .news9-cat-cards");
        if (!container || !data.getArticlesByCategory) return;
        const items = uniqueBySlug(data.getArticlesByCategory(slug), 2);
        if (!items.length) return;

        container.textContent = "";
        const first = items[0];
        const firstLink = el("a", "news9-card-link");
        firstLink.href = articleHref(first);
        firstLink.appendChild(makeMedia(first, 800, 450, false, false));
        const firstTitle = el(
          "p",
          "news9-compact-card__title",
          first.title || FALLBACK_TITLE
        );
        firstTitle.style.marginTop = "10px";
        firstLink.appendChild(firstTitle);
        container.appendChild(firstLink);

        if (items[1]) {
          const second = items[1];
          const compact = el("article", "news9-compact-card");
          const sLink = el("a", "news9-card-link");
          sLink.href = articleHref(second);
          sLink.appendChild(
            el("p", "news9-compact-card__title", second.title || FALLBACK_TITLE)
          );
          sLink.appendChild(
            el("span", "news9-time", second.date || FALLBACK_DATE)
          );
          compact.appendChild(sLink);
          container.appendChild(compact);
        }
      }
    );

    if (mainEl) mainEl.dataset.news9Rendered = "1";
  }

  window.NEWS9_RENDER_HOMEPAGE = renderHomepage;
  if (window.NEWS9_DATA_READY && typeof window.NEWS9_DATA_READY.then === "function") {
    window.NEWS9_DATA_READY.then(renderHomepage, renderHomepage);
  } else {
    renderHomepage();
  }
})();
