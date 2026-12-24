/* ==========================================================================
   NEWS9 – THE VOICE OF TRUTH
   STEP 6: Reusable Category Page Renderer (All 9 Categories, 1 Template)
   Reads ?cat=<slug> and renders from window.NEWS9_DATA with working
   "और खबरें देखें" progressive batch loading.
   ========================================================================== */

(function () {
  "use strict";

  const PAGE_BATCH = 2; // Initial non-featured cards shown, +2 per click
  function getData() {
    return window.NEWS9_DATA;
  }

  const bcCurrent = document.getElementById("bc-current");
  const heroTitle = document.getElementById("news9-cat-title");
  const heroIntro = document.getElementById("news9-cat-intro");
  const heroCount = document.getElementById("news9-cat-count");
  const regionRow = document.getElementById("news9-cat-regions");
  const featuredRoot = document.getElementById("news9-cat-featured");
  const listGrid = document.getElementById("news9-cat-list");
  const loadMoreBtn = document.getElementById("news9-load-more-btn");
  const loadStatus = document.getElementById("news9-load-status");
  const loadWrap = document.getElementById("news9-load-more-wrap");
  const latestSidebar = document.getElementById("news9-sidebar-latest");
  const catPills = document.getElementById("news9-sidebar-categories");
  const catContent = document.getElementById("news9-cat-content");

  const FALLBACK_IMG = {
    src: "placeholders/latest-news.svg",
    alt: "डेमो प्लेसहोल्डर चित्र"
  };

  function applySafeImg(imgEl, record, eager) {
    const img = record && record.image && typeof record.image === "object" ? record.image : null;
    imgEl.src = img && typeof img.src === "string" && img.src.trim() ? img.src : FALLBACK_IMG.src;
    imgEl.alt = img && typeof img.alt === "string" && img.alt.trim() ? img.alt : FALLBACK_IMG.alt;
    imgEl.loading = eager ? "eager" : "lazy";
    imgEl.onerror = function () {
      if (imgEl.dataset.fallbackApplied) return;
      imgEl.dataset.fallbackApplied = "1";
      imgEl.src = FALLBACK_IMG.src;
      imgEl.alt = FALLBACK_IMG.alt;
    };
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function setActiveNav(navKey) {
    document.querySelectorAll("[data-nav-key]").forEach(function (link) {
      const match = link.getAttribute("data-nav-key") === navKey;
      link.classList.toggle("is-active", match);
      if (match) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function makeMedia(item) {
    const media = el("div", "news9-media");
    const img = el("img");
    applySafeImg(img, item, false);
    img.width = 800;
    img.height = 450;
    media.appendChild(img);
    if (item.isVideo) {
      const overlay = el("span", "news9-play-overlay");
      overlay.setAttribute("aria-hidden", "true");
      const pbtn = el("span", "news9-play-btn");
      pbtn.appendChild(el("span", "news9-play-triangle"));
      overlay.appendChild(pbtn);
      media.appendChild(overlay);
      media.appendChild(el("span", "news9-duration", item.duration || "00:00"));
    }
    return media;
  }

  function makeCard(item) {
    const card = el("article", "news9-card");
    const link = el("a", "news9-card-link");
    link.href = "news9-article.html?slug=" + encodeURIComponent(item.slug);

    const body = el("div", "news9-card__body");
    const meta = el("div", "news9-meta");
    meta.appendChild(el("span", "news9-kicker", item.kicker || item.category || "NEWS9"));
    if (item.isSample !== false) {
      meta.appendChild(el("span", "news9-sample-tag", "DEMO"));
    }
    body.appendChild(meta);
    body.appendChild(el("h3", "news9-card__title", item.title || "डेमो शीर्षक"));
    body.appendChild(el("p", "news9-card__summary", item.summary || ""));
    const footer = el("div", "news9-card__footer");
    footer.appendChild(el("span", "news9-time", item.date || "प्रकाशन तिथि व समय: SAMPLE"));
    body.appendChild(footer);

    link.append(makeMedia(item), body);
    card.appendChild(link);
    return card;
  }

  function renderSidebar(currentCatSlug) {
    const data = getData();
    if (!data) return;
    if (latestSidebar) {
      latestSidebar.textContent = "";
      data.getLatestArticles("", 5).forEach(function (item) {
        const li = el("li", "news9-side-latest-item");
        const mediaLink = el("a", "news9-media");
        mediaLink.href = "news9-article.html?slug=" + encodeURIComponent(item.slug);
        mediaLink.setAttribute("aria-label", item.headline);
        const img = el("img");
        applySafeImg(img, item, false);
        img.width = 800;
        img.height = 450;
        mediaLink.appendChild(img);

        const textWrap = el("div");
        textWrap.style.minWidth = "0";
        const link = el("a", "news9-card-link");
        link.href = "news9-article.html?slug=" + encodeURIComponent(item.slug);
        const meta = el("div", "news9-meta");
        meta.appendChild(el("span", "news9-kicker", item.kicker || item.category || "NEWS9"));
        if (item.isSample !== false) {
          meta.appendChild(el("span", "news9-sample-tag", "DEMO"));
        }
        link.appendChild(meta);
        link.appendChild(el("h3", "news9-side-latest-title", item.title || "डेमो शीर्षक"));
        textWrap.appendChild(link);
        textWrap.appendChild(el("span", "news9-time", item.date || "प्रकाशन तिथि व समय: SAMPLE"));

        li.append(mediaLink, textWrap);
        latestSidebar.appendChild(li);
      });
    }

    if (catPills) {
      catPills.textContent = "";
      data.categories.forEach(function (cat) {
        const pill = el("a", "news9-cat-pill", cat.label);
        pill.href = "news9-category.html?cat=" + encodeURIComponent(cat.slug);
        if (cat.slug === currentCatSlug) {
          pill.classList.add("is-current");
          pill.setAttribute("aria-current", "page");
        }
        catPills.appendChild(pill);
      });
    }
  }

  function renderUnknown(catSlug) {
    const data = getData();
    document.title = "श्रेणी नहीं मिली | NEWS9 – THE VOICE OF TRUTH";
    if (bcCurrent) bcCurrent.textContent = "श्रेणी नहीं मिली";
    if (heroTitle) heroTitle.textContent = "श्रेणी नहीं मिली";
    if (heroIntro) heroIntro.textContent = "अनुरोधित श्रेणी उपलब्ध नहीं है।";
    if (heroCount) heroCount.textContent = "0 SAMPLE";
    if (catContent) {
      catContent.textContent = "";
      const box = el("div", "news9-empty");
      box.appendChild(el("h2", "news9-empty__title", "अमान्य श्रेणी: " + catSlug));
      box.appendChild(el("p", "news9-empty__text", "कृपया नीचे दी गई किसी वैध NEWS9 श्रेणी को चुनें।"));
      const pills = el("div", "news9-cat-pills");
      data.categories.forEach(function (c) {
        const a = el("a", "news9-cat-pill", c.label);
        a.href = "news9-category.html?cat=" + encodeURIComponent(c.slug);
        pills.appendChild(a);
      });
      box.appendChild(pills);
      catContent.appendChild(box);
    }
    renderSidebar("");
  }

  function renderCategory() {
    const data = getData();
    if (!data) return;
    const params = new URLSearchParams(window.location.search);
    const catSlug = params.get("cat") || "gorakhpur";
    const category = data.getCategory(catSlug);

    if (!category) {
      renderUnknown(catSlug);
      return;
    }

    document.title = category.title + " | NEWS9 – THE VOICE OF TRUTH";
    setActiveNav(category.navKey);
    if (bcCurrent) bcCurrent.textContent = category.label;
    if (heroTitle) heroTitle.textContent = category.title;
    if (heroIntro) heroIntro.textContent = category.intro;

    if (regionRow) {
      regionRow.textContent = "";
      if (category.regions && category.regions.length) {
        regionRow.hidden = false;
        category.regions.forEach(function (r, idx) {
          const chip = el("span", "news9-chip" + (idx === 0 ? " news9-chip--active" : ""), r);
          regionRow.appendChild(chip);
        });
      } else {
        regionRow.hidden = true;
      }
    }

    const items = data.getArticlesByCategory(category.slug);
    if (heroCount) heroCount.textContent = items.length + " SAMPLE लेख";

    if (!items.length) {
      if (featuredRoot) featuredRoot.textContent = "";
      if (listGrid) listGrid.textContent = "";
      if (loadWrap) loadWrap.hidden = true;
      renderSidebar(category.slug);
      return;
    }

    const featured =
      items.find(function (a) { return a.featured; }) || items[0];
    const rest = items.filter(function (a) { return a.slug !== featured.slug; });

    // Featured story
    if (featuredRoot) {
      featuredRoot.textContent = "";
      const fCard = el("article", "news9-cat-featured");
      const mediaLink = el("a", "news9-card-link");
      mediaLink.href = "news9-article.html?slug=" + encodeURIComponent(featured.slug);
      const media = makeMedia(featured);
      const mImg = media.querySelector("img");
      if (mImg) mImg.loading = "eager";
      mediaLink.appendChild(media);

      const body = el("div", "news9-cat-featured__body");
      const bodyLink = el("a", "news9-card-link");
      bodyLink.href = "news9-article.html?slug=" + encodeURIComponent(featured.slug);
      const meta = el("div", "news9-meta");
      meta.appendChild(el("span", "news9-kicker", featured.kicker));
      if (featured.isSample !== false) {
        meta.appendChild(el("span", "news9-demo-pill news9-demo-pill--red", "FEATURED DEMO"));
      } else if (featured.featured) {
        meta.appendChild(el("span", "news9-demo-pill news9-demo-pill--red", "प्रमुख समाचार"));
      }
      bodyLink.appendChild(meta);
      bodyLink.appendChild(el("h2", "news9-cat-featured__title", featured.headline || featured.title));
      bodyLink.appendChild(el("p", "news9-card__summary", featured.summary));
      body.appendChild(bodyLink);
      const footer = el("div", "news9-card__footer");
      footer.appendChild(el("span", "news9-time", featured.publishedAt || featured.date));
      if (featured.isSample !== false) {
        footer.appendChild(el("span", "news9-sample-tag", featured.author));
      } else {
        footer.appendChild(el("span", "news9-time", featured.author));
      }
      body.appendChild(footer);

      fCard.append(mediaLink, body);
      featuredRoot.appendChild(fCard);
    }

    // Progressive batch listing with working "और खबरें देखें"
    let shownCount = 0;

    function updateStatus() {
      const totalShown = 1 + shownCount;
      if (loadStatus) {
        loadStatus.textContent =
          "कुल " + items.length + " में से " + totalShown + " डेमो खबरें प्रदर्शित";
      }
      if (loadMoreBtn) {
        if (shownCount >= rest.length) {
          loadMoreBtn.disabled = true;
          loadMoreBtn.textContent = "सभी डेमो खबरें प्रदर्शित हो चुकी हैं";
        } else {
          const remaining = rest.length - shownCount;
          loadMoreBtn.disabled = false;
          loadMoreBtn.textContent = "और खबरें देखें (" + remaining + " शेष)";
        }
      }
    }

    function appendNextBatch() {
      if (!listGrid) return;
      const next = rest.slice(shownCount, shownCount + PAGE_BATCH);
      next.forEach(function (item) {
        listGrid.appendChild(makeCard(item));
      });
      shownCount += next.length;
      updateStatus();
    }

    if (listGrid) listGrid.textContent = "";
    appendNextBatch();

    if (loadMoreBtn) {
      loadMoreBtn.onclick = function () {
        appendNextBatch();
      };
    }

    if (loadWrap) {
      loadWrap.hidden = rest.length === 0;
    }

    renderSidebar(category.slug);
  }

  if (window.NEWS9_DATA_READY && typeof window.NEWS9_DATA_READY.then === "function") {
    window.NEWS9_DATA_READY.then(renderCategory, renderCategory);
  } else {
    renderCategory();
  }
})();
