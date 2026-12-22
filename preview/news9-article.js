/* ==========================================================================
   NEWS9 – THE VOICE OF TRUTH
   STEP 6: Reusable Article Detail Page Renderer (Safe DOM Construction)
   Reads ?slug=<slug> and renders from window.NEWS9_DATA.
   ========================================================================== */

(function () {
  "use strict";

  const data = window.NEWS9_DATA;
  const articleRoot = document.getElementById("news9-article-root");
  const relatedGrid = document.getElementById("news9-related-grid");
  const latestSidebar = document.getElementById("news9-sidebar-latest");
  const catPills = document.getElementById("news9-sidebar-categories");
  const breadcrumbCat = document.getElementById("bc-category");
  const breadcrumbTitle = document.getElementById("bc-title");
  const toast = document.getElementById("news9-preview-toast");
  const toastMsg = document.getElementById("news9-preview-toast-msg");
  const toastClose = document.getElementById("news9-preview-toast-close");
  let toastTimer = null;

  function showToast(msg) {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = msg;
    toast.hidden = false;
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.hidden = true;
    }, 4000);
  }

  if (toastClose && toast) {
    toastClose.addEventListener("click", function () {
      toast.hidden = true;
      if (toastTimer) window.clearTimeout(toastTimer);
    });
  }

  const FALLBACK_IMG = {
    src: "placeholders/latest-news.svg",
    alt: "डेमो प्लेसहोल्डर चित्र",
    caption: "",
    credit: "NEWS9 डेमो प्लेसहोल्डर"
  };

  function safeImage(record) {
    const img = record && record.image && typeof record.image === "object" ? record.image : null;
    return {
      src: img && typeof img.src === "string" && img.src.trim() ? img.src : FALLBACK_IMG.src,
      alt: img && typeof img.alt === "string" && img.alt.trim() ? img.alt : FALLBACK_IMG.alt,
      caption: img && typeof img.caption === "string" ? img.caption : "",
      credit: img && typeof img.credit === "string" && img.credit.trim() ? img.credit : FALLBACK_IMG.credit
    };
  }

  function applySafeImg(imgEl, record, eager) {
    const meta = safeImage(record);
    imgEl.src = meta.src;
    imgEl.alt = meta.alt;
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

  function buildShareBar(article) {
    const wrap = el("div", "news9-share");
    wrap.setAttribute("role", "group");
    wrap.setAttribute("aria-label", "लेख साझा करें");
    wrap.appendChild(el("span", "news9-share__label", "शेयर करें:"));

    const shareUrl = window.location.href;
    const shareText = article.headline + " | NEWS9 – THE VOICE OF TRUTH";

    const wa = el("a", "news9-share__btn news9-share__btn--wa", "WhatsApp");
    wa.href =
      "https://wa.me/?text=" + encodeURIComponent(shareText + " " + shareUrl);
    wa.target = "_blank";
    wa.rel = "noopener noreferrer";
    wa.setAttribute("data-share-network", "whatsapp");
    wa.setAttribute("aria-label", "WhatsApp पर साझा करें");

    const fb = el("a", "news9-share__btn news9-share__btn--fb", "Facebook");
    fb.href =
      "https://www.facebook.com/sharer/sharer.php?u=" +
      encodeURIComponent(shareUrl);
    fb.target = "_blank";
    fb.rel = "noopener noreferrer";
    fb.setAttribute("data-share-network", "facebook");
    fb.setAttribute("aria-label", "Facebook पर साझा करें");

    const x = el("a", "news9-share__btn news9-share__btn--x", "X");
    x.href =
      "https://twitter.com/intent/tweet?text=" +
      encodeURIComponent(shareText) +
      "&url=" +
      encodeURIComponent(shareUrl);
    x.target = "_blank";
    x.rel = "noopener noreferrer";
    x.setAttribute("data-share-network", "x");
    x.setAttribute("aria-label", "X पर साझा करें");

    const copyBtn = el("button", "news9-share__btn news9-share__btn--copy", "लिंक कॉपी");
    copyBtn.type = "button";
    copyBtn.setAttribute("data-share-copy", "true");
    copyBtn.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(shareUrl)
          .then(function () {
            showToast("लेख का लिंक कॉपी हो गया।");
          })
          .catch(function () {
            showToast("लिंक कॉपी करने हेतु एड्रेस बार से URL चुनें: " + shareUrl);
          });
      } else {
        showToast("लिंक कॉपी करने हेतु एड्रेस बार से URL चुनें: " + shareUrl);
      }
    });

    wrap.append(wa, fb, x, copyBtn);
    return wrap;
  }

  function renderNotFound(slug) {
    document.title = "लेख नहीं मिला | NEWS9 – THE VOICE OF TRUTH";
    if (breadcrumbCat) {
      breadcrumbCat.textContent = "लेख";
      breadcrumbCat.removeAttribute("href");
    }
    if (breadcrumbTitle) {
      breadcrumbTitle.textContent = "नहीं मिला";
    }
    articleRoot.textContent = "";
    const box = el("div", "news9-empty");
    box.appendChild(el("h1", "news9-empty__title", "लेख नहीं मिला"));
    box.appendChild(
      el(
        "p",
        "news9-empty__text",
        "अनुरोधित डेमो लेख (" + (slug || "अज्ञात") + ") उपलब्ध नहीं है। कृपया होमपेज या किसी श्रेणी पृष्ठ पर लौटें।"
      )
    );
    const back = el("a", "news9-btn-primary", "होमपेज पर जाएँ");
    back.href = "news9-homepage.html";
    box.appendChild(back);
    articleRoot.appendChild(box);
  }

  function renderSidebar(excludeSlug, currentCatSlug) {
    if (latestSidebar) {
      latestSidebar.textContent = "";
      data.getLatestArticles(excludeSlug, 5).forEach(function (item) {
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
        meta.appendChild(el("span", "news9-sample-tag", "DEMO"));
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
          pill.setAttribute("aria-current", "true");
        }
        catPills.appendChild(pill);
      });
    }
  }

  function renderRelated(article) {
    if (!relatedGrid) return;
    relatedGrid.textContent = "";
    data.getRelatedArticles(article, 3).forEach(function (item) {
      const card = el("article", "news9-card");
      const link = el("a", "news9-card-link");
      link.href = "news9-article.html?slug=" + encodeURIComponent(item.slug);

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

      const body = el("div", "news9-card__body");
      const meta = el("div", "news9-meta");
      meta.appendChild(el("span", "news9-kicker", item.kicker || item.category || "NEWS9"));
      meta.appendChild(el("span", "news9-sample-tag", "DEMO"));
      body.appendChild(meta);
      body.appendChild(el("h3", "news9-card__title", item.title || "डेमो शीर्षक"));
      const footer = el("div", "news9-card__footer");
      footer.appendChild(el("span", "news9-time", item.date || "प्रकाशन तिथि व समय: SAMPLE"));
      body.appendChild(footer);

      link.append(media, body);
      card.appendChild(link);
      relatedGrid.appendChild(card);
    });
  }

  function renderArticle() {
    if (!data || !articleRoot) return;
    const params = new URLSearchParams(window.location.search);
    const requestedSlug = params.get("slug") || "lead-demo-headline";
    const article = data.getArticle(requestedSlug);

    if (!article) {
      renderNotFound(requestedSlug);
      renderSidebar("", "");
      return;
    }

    const cat = data.getCategory(article.category);
    document.title = article.headline + " | NEWS9 – THE VOICE OF TRUTH";

    if (cat) {
      setActiveNav(cat.navKey);
      if (breadcrumbCat) {
        breadcrumbCat.textContent = cat.label;
        breadcrumbCat.href = "news9-category.html?cat=" + encodeURIComponent(cat.slug);
      }
    }
    if (breadcrumbTitle) {
      breadcrumbTitle.textContent = article.headline;
    }

    articleRoot.textContent = "";
    const wrap = el("article", "news9-article");

    // Category label + SAMPLE tags
    const kickerRow = el("div", "news9-article__kicker-row");
    const kickerLink = el("a", "news9-article__kicker-link", article.kicker);
    kickerLink.href =
      "news9-category.html?cat=" + encodeURIComponent(article.category);
    kickerRow.appendChild(kickerLink);
    kickerRow.appendChild(el("span", "news9-demo-pill", "SAMPLE ARTICLE"));
    if (article.isVideo) {
      kickerRow.appendChild(
        el("span", "news9-demo-pill news9-demo-pill--red", "VIDEO DEMO • " + (article.duration || "00:00"))
      );
    }
    wrap.appendChild(kickerRow);

    // Large Hindi H1 headline & summary deck
    wrap.appendChild(el("h1", "news9-article__headline", article.title || "डेमो शीर्षक"));
    wrap.appendChild(el("p", "news9-article__deck", article.summary || ""));

    // Meta bar: Author (DEMO), Date (SAMPLE), Share buttons
    const metaBar = el("div", "news9-article__meta-bar");
    const byline = el("div", "news9-article__byline");
    byline.appendChild(el("span", "news9-article__author", article.author || "NEWS9 डेमो डेस्क (DEMO)"));
    byline.appendChild(el("span", "news9-article__date", article.date || "प्रकाशन तिथि व समय: SAMPLE"));
    metaBar.appendChild(byline);
    metaBar.appendChild(buildShareBar(article));
    wrap.appendChild(metaBar);

    // Video placeholder notice if video item
    if (article.isVideo) {
      const vnote = el("div", "news9-article__video-note");
      vnote.appendChild(el("span", "news9-demo-pill news9-demo-pill--red", "DEMO VIDEO"));
      vnote.appendChild(
        el(
          "span",
          "",
          "यह केवल वीडियो समाचार लेआउट प्लेसहोल्डर है। वास्तविक वीडियो एम्बेड अगले चरण में जोड़ा जाएगा।"
        )
      );
      wrap.appendChild(vnote);
    }

    // Featured Image + Caption
    const fig = el("figure", "news9-article__figure");
    const media = el("div", "news9-media");
    const imgMeta = safeImage(article);
    const img = el("img");
    applySafeImg(img, article, true);
    img.width = 1200;
    img.height = 675;
    media.appendChild(img);
    if (article.isVideo) {
      const overlay = el("span", "news9-play-overlay");
      overlay.setAttribute("aria-hidden", "true");
      const pbtn = el("span", "news9-play-btn");
      pbtn.appendChild(el("span", "news9-play-triangle"));
      overlay.appendChild(pbtn);
      media.appendChild(overlay);
      media.appendChild(el("span", "news9-duration", article.duration || "00:00"));
    }
    fig.appendChild(media);
    if (imgMeta.caption) {
      const cap = el(
        "figcaption",
        "news9-article__figcaption",
        imgMeta.caption + " — " + imgMeta.credit
      );
      fig.appendChild(cap);
    }
    wrap.appendChild(fig);

    // Full Article Body (Readable Hindi Typography)
    const body = el("div", "news9-article__body");
    (article.content || []).forEach(function (para, idx) {
      body.appendChild(el("p", "", para));
      if (idx === 1 && article.quote) {
        body.appendChild(el("blockquote", "news9-article__quote", article.quote));
      }
    });
    wrap.appendChild(body);

    // Tags
    if (article.tags && article.tags.length) {
      const tagsRow = el("div", "news9-article__tags");
      tagsRow.appendChild(el("span", "news9-article__tags-label", "विषय टैग:"));
      article.tags.forEach(function (t) {
        tagsRow.appendChild(el("span", "news9-chip", t));
      });
      wrap.appendChild(tagsRow);
    }

    // Bottom Share Box
    const bottomShare = el("div", "news9-article__share-bottom");
    bottomShare.appendChild(buildShareBar(article));
    wrap.appendChild(bottomShare);

    articleRoot.appendChild(wrap);
    renderRelated(article);
    renderSidebar(article.slug, article.category);
  }

  renderArticle();
})();
