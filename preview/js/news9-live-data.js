/* ==========================================================================
   NEWS9 – THE VOICE OF TRUTH
   Shared Public Supabase Live Data Loader (Vanilla JS — No Framework)
   --------------------------------------------------------------------------
   - Fetches ONLY public active categories and `status = 'published'` articles
     from Supabase REST API using the public `publishableKey` (anon RLS).
   - NEVER uses service_role keys or bypasses RLS.
   - Maps verified schema.sql columns into the existing `window.NEWS9_DATA`
     contract used by Homepage, Category, and Article Detail renderers.
   - Preserves `is_sample = true` (43 DEMO/SAMPLE articles) labels and
     falls back safely to static `data/news9-data.js` if offline/unavailable.
   ========================================================================== */

(function () {
  "use strict";

  const FALLBACK_DATA = window.NEWS9_DATA || null;
  const DEFAULT_PLACEHOLDER = "placeholders/latest-news.svg";
  const DEMO_DATE_FALLBACK = "प्रकाशन तिथि व समय: SAMPLE";
  const DEMO_AUTHOR_FALLBACK = "NEWS9 डेमो डेस्क (DEMO)";
  const REAL_AUTHOR_FALLBACK = "NEWS9 संपादकीय डेस्क";

  function getPublicConfig() {
    const cfg = window.NEWS9_SUPABASE_CONFIG;
    if (!cfg || !cfg.url || !cfg.publishableKey) return null;
    const url = String(cfg.url).trim().replace(/\/+$/, "");
    const key = String(cfg.publishableKey).trim();
    if (
      !url ||
      !key ||
      url.indexOf("YOUR_PROJECT_REF") !== -1 ||
      key.indexOf("YOUR_SUPABASE_") !== -1
    ) {
      return null;
    }
    return {
      url: url,
      publishableKey: key,
    };
  }

  function encodeStoragePath(storagePath) {
    return String(storagePath || "")
      .split("/")
      .filter(Boolean)
      .map(function (seg) { return encodeURIComponent(seg); })
      .join("/");
  }

  function buildPublicStorageUrl(cfg, bucket, storagePath) {
    if (!cfg || !bucket || !storagePath) return "";
    return (
      cfg.url +
      "/storage/v1/object/public/" +
      encodeURIComponent(bucket) +
      "/" +
      encodeStoragePath(storagePath)
    );
  }

  function formatPublishedDate(row) {
    if (row.is_sample) {
      return row.date_label || DEMO_DATE_FALLBACK;
    }
    if (row.date_label && String(row.date_label).trim()) {
      return String(row.date_label).trim();
    }
    const raw = row.published_at || row.created_at;
    if (!raw) return "ताज़ा अपडेट";
    try {
      const d = new Date(raw);
      if (isNaN(d.getTime())) return "ताज़ा अपडेट";
      return d.toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch (_e) {
      return "ताज़ा अपडेट";
    }
  }

  function categoryFallbackImage(catObj, isVideo) {
    if (isVideo) return "placeholders/video-thumb.svg";
    if (catObj && catObj.image_path) return catObj.image_path;
    return DEFAULT_PLACEHOLDER;
  }

  function mapCategory(row) {
    const fallbackCat =
      FALLBACK_DATA && typeof FALLBACK_DATA.getCategory === "function"
        ? FALLBACK_DATA.getCategory(row.slug)
        : null;
    return {
      id: row.id,
      slug: row.slug,
      label: row.label || (fallbackCat ? fallbackCat.label : row.slug),
      navKey: row.nav_key || row.slug,
      title: row.title || row.label || (fallbackCat ? fallbackCat.title : row.slug),
      intro: row.intro || (fallbackCat ? fallbackCat.intro : ""),
      image: row.image_path || (fallbackCat ? fallbackCat.image : DEFAULT_PLACEHOLDER),
      regions: Array.isArray(row.regions)
        ? row.regions
        : fallbackCat && Array.isArray(fallbackCat.regions)
        ? fallbackCat.regions
        : [],
      isVideoCategory: Boolean(row.is_video_category),
    };
  }

  function mapArticle(row, catById) {
    const relCat = row.categories || catById[row.category_id] || null;
    const catSlug = relCat && relCat.slug ? relCat.slug : "india";
    const catLabel = relCat && relCat.label ? relCat.label : "";
    const isSample = row.is_sample === true;
    const isVideo = row.is_video === true || catSlug === "video";
    const imgSrc =
      row.image_src && String(row.image_src).trim()
        ? String(row.image_src).trim()
        : categoryFallbackImage(relCat, isVideo);
    const imgAlt =
      row.image_alt && String(row.image_alt).trim()
        ? String(row.image_alt).trim()
        : (row.title || "NEWS9 समाचार") + (isSample ? " (DEMO)" : "");
    const contentArr = Array.isArray(row.content)
      ? row.content.map(function (p) { return String(p || "").trim(); }).filter(Boolean)
      : typeof row.content === "string" && row.content.trim()
      ? [row.content.trim()]
      : [];

    return {
      id: row.legacy_id || String(row.id),
      dbId: row.id,
      slug: row.slug,
      title: row.title || "",
      headline: row.title || "",
      category: catSlug,
      kicker:
        row.kicker && String(row.kicker).trim()
          ? String(row.kicker).trim()
          : catLabel || catSlug,
      summary: row.summary || "",
      content: contentArr,
      quote: row.quote || "",
      image: {
        src: imgSrc,
        alt: imgAlt,
        caption: row.image_caption || "",
        credit:
          row.image_credit ||
          (isSample ? "NEWS9 डेमो प्लेसहोल्डर" : "NEWS9 समाचार डेस्क"),
      },
      author:
        row.author_name && String(row.author_name).trim()
          ? String(row.author_name).trim()
          : isSample
          ? DEMO_AUTHOR_FALLBACK
          : REAL_AUTHOR_FALLBACK,
      date: formatPublishedDate(row),
      publishedAt: formatPublishedDate(row),
      publishedAtRaw: row.published_at || row.created_at || "",
      status: row.status,
      featured: Boolean(row.is_featured),
      isLead: Boolean(row.is_lead),
      isLatest: Boolean(row.is_latest),
      isTrending: Boolean(row.is_trending),
      isBreaking: Boolean(row.is_breaking),
      isVideo: isVideo,
      isSample: isSample,
      duration: row.video_duration || "",
      videoUrl: row.video_url || "",
      tags: Array.isArray(row.tags) ? row.tags : [],
    };
  }

  function buildDataApi(categories, articles) {
    function getPublishedArticles() {
      return articles.filter(function (a) {
        return a && a.status === "published" && a.slug && a.title;
      });
    }

    function getFeaturedArticles() {
      return getPublishedArticles().filter(function (a) {
        return a.featured === true;
      });
    }

    function getCategory(slug) {
      return categories.find(function (c) { return c.slug === slug; }) || null;
    }

    function getArticle(slug) {
      const target = String(slug || "").trim().toLowerCase();
      if (!target) return null;
      return (
        getPublishedArticles().find(function (a) {
          return String(a.slug || "").trim().toLowerCase() === target;
        }) || null
      );
    }

    function getArticlesByCategory(slug) {
      return getPublishedArticles().filter(function (a) {
        return a.category === slug;
      });
    }

    function getRelatedArticles(article, limit) {
      const max = limit || 3;
      const pool = getPublishedArticles().filter(function (a) {
        return a.isSample === false;
      });
      const sameCat = pool.filter(function (a) {
        return a.slug !== article.slug && a.category === article.category;
      });
      const others = pool.filter(function (a) {
        return a.slug !== article.slug && a.category !== article.category;
      });
      return sameCat.concat(others).slice(0, max);
    }

    function getLatestArticles(excludeSlug, limit) {
      const max = limit || 5;
      const pool = getPublishedArticles().filter(function (a) {
        return a.slug !== excludeSlug;
      });
      const realFirst = pool.filter(function (a) { return a.isSample === false; });
      const flaggedLatest = pool.filter(function (a) {
        return a.isSample !== false && a.isLatest;
      });
      const remaining = pool.filter(function (a) {
        return a.isSample !== false && !a.isLatest;
      });
      return realFirst.concat(flaggedLatest, remaining).slice(0, max);
    }

    return {
      SCHEMA_FIELDS: FALLBACK_DATA ? FALLBACK_DATA.SCHEMA_FIELDS : [],
      STATUSES: FALLBACK_DATA ? FALLBACK_DATA.STATUSES : ["published"],
      SOURCE: "supabase",
      categories: categories,
      articles: articles,
      getPublishedArticles: getPublishedArticles,
      getFeaturedArticles: getFeaturedArticles,
      getCategory: getCategory,
      getArticle: getArticle,
      getArticlesByCategory: getArticlesByCategory,
      getRelatedArticles: getRelatedArticles,
      getLatestArticles: getLatestArticles,
    };
  }

  const NEUTRAL_TICKER_MESSAGE = "NEWS9 पर खबरों के लिए जुड़े रहें।";

  function renderBreakingTicker(articles) {
    const track = document.querySelector(".news9-ticker__track");
    if (!track) return;

    const list = Array.isArray(articles) ? articles : [];
    const genuine = list.filter(function (a) {
      return a && a.status === "published" && a.isSample === false && a.slug && a.title;
    });
    const breakingOnly = genuine.filter(function (a) {
      return a.isBreaking === true;
    });
    const items = (breakingOnly.length > 0 ? breakingOnly : genuine).slice(0, 8);

    function buildGroup(isClone) {
      const ul = document.createElement("ul");
      ul.className = "news9-ticker__group" + (isClone ? " news9-ticker__group--clone" : "");
      ul.setAttribute("lang", "hi");
      if (isClone) ul.setAttribute("aria-hidden", "true");

      if (!items.length) {
        const li = document.createElement("li");
        li.className = "news9-ticker__item";
        li.textContent = NEUTRAL_TICKER_MESSAGE;
        ul.appendChild(li);
        return ul;
      }

      items.forEach(function (item) {
        const li = document.createElement("li");
        li.className = "news9-ticker__item";
        const a = document.createElement("a");
        a.href = "news9-article.html?slug=" + encodeURIComponent(item.slug);
        a.textContent = item.title;
        a.style.color = "inherit";
        a.style.textDecoration = "none";
        if (isClone) a.setAttribute("tabindex", "-1");
        li.appendChild(a);
        ul.appendChild(li);
      });
      return ul;
    }

    track.textContent = "";
    track.appendChild(buildGroup(false));
    track.appendChild(buildGroup(true));
  }

  function renderPublicPortraitStrip(cfg, portraits) {
    const strip = document.getElementById("news9-portrait-strip");
    if (!strip || !Array.isArray(portraits)) return;

    const approved = portraits.filter(function (p) {
      const path = String((p && p.image_path) || "").trim();
      return (
        p &&
        p.is_active !== false &&
        p.is_approved !== false &&
        path &&
        !path.startsWith("portraits-staging/")
      );
    });

    if (!approved.length) {
      strip.hidden = true;
      return;
    }

    strip.textContent = "";
    const inner = document.createElement("div");
    inner.className = "news9-portrait-strip__inner";
    const list = document.createElement("div");
    list.className = "news9-portrait-strip__list";

    approved.forEach(function (p) {
      const card = document.createElement("article");
      card.className = "news9-portrait-card";

      const img = document.createElement("img");
      img.className = "news9-portrait-card__img";
      const rawPath = String(p.image_path || "").trim();
      img.src = rawPath.startsWith("portraits/")
        ? buildPublicStorageUrl(cfg, "portraits", rawPath.slice("portraits/".length))
        : rawPath;
      img.alt = p.alt_text || p.name || "NEWS9 Portrait";
      img.loading = "lazy";
      img.width = 48;
      img.height = 58;

      const txt = document.createElement("div");
      txt.className = "news9-portrait-card__text";
      const nm = document.createElement("p");
      nm.className = "news9-portrait-card__name";
      nm.textContent = p.name || "";
      txt.appendChild(nm);

      if (p.caption) {
        const cap = document.createElement("p");
        cap.className = "news9-portrait-card__caption";
        cap.textContent = p.caption;
        txt.appendChild(cap);
      }

      card.append(img, txt);
      list.appendChild(card);
    });

    inner.appendChild(list);
    strip.appendChild(inner);
    strip.hidden = false;
  }

  async function fetchLiveNewsData() {
    const cfg = getPublicConfig();
    if (!cfg || typeof window.fetch !== "function") {
      return FALLBACK_DATA;
    }

    const headers = {
      apikey: cfg.publishableKey,
      Authorization: "Bearer " + cfg.publishableKey,
      Accept: "application/json",
    };

    const catUrl =
      cfg.url +
      "/rest/v1/categories?select=id,slug,label,nav_key,title,intro,image_path,regions,display_order,is_video_category,is_active&is_active=eq.true&order=display_order.asc";
    const artUrl =
      cfg.url +
      "/rest/v1/articles?select=id,legacy_id,slug,title,category_id,author_name,kicker,summary,content,quote,date_label,image_src,image_alt,image_caption,image_credit,video_url,video_duration,status,is_featured,is_lead,is_latest,is_trending,is_breaking,is_video,is_sample,tags,published_at,created_at,categories(id,slug,label,nav_key,image_path)&status=eq.published&order=published_at.desc.nullslast,created_at.desc";
    const mediaUrl =
      cfg.url +
      "/rest/v1/article_media?select=id,article_id,media_type,storage_bucket,storage_path,external_url,alt_text,caption,credit,duration,display_order,is_primary&order=display_order.asc,id.asc";
    const portraitUrl =
      cfg.url +
      "/rest/v1/portraits?select=id,name,caption,image_path,alt_text,display_order,is_approved,is_active&is_active=eq.true&is_approved=eq.true&order=display_order.asc,created_at.asc";

    const [catResp, artResp, mediaResp, ptResp] = await Promise.all([
      window.fetch(catUrl, { headers: headers }),
      window.fetch(artUrl, { headers: headers }),
      window.fetch(mediaUrl, { headers: headers }).catch(function () { return null; }),
      window.fetch(portraitUrl, { headers: headers }).catch(function () { return null; }),
    ]);

    if (!catResp.ok || !artResp.ok) {
      throw new Error(
        "Supabase public fetch failed (" + catResp.status + "/" + artResp.status + ")"
      );
    }

    const rawCats = await catResp.json();
    const rawArts = await artResp.json();
    const rawMedia =
      mediaResp && mediaResp.ok ? await mediaResp.json().catch(function () { return []; }) : [];
    const rawPortraits =
      ptResp && ptResp.ok ? await ptResp.json().catch(function () { return []; }) : [];
    renderPublicPortraitStrip(cfg, rawPortraits);
    if (!Array.isArray(rawCats) || !Array.isArray(rawArts)) {
      throw new Error("Invalid Supabase response payload.");
    }

    const mediaByArticle = {};
    if (Array.isArray(rawMedia)) {
      rawMedia.forEach(function (m) {
        if (!m || !m.article_id) return;
        const key = String(m.article_id);
        if (!mediaByArticle[key]) mediaByArticle[key] = [];
        const resolvedUrl =
          m.storage_bucket && m.storage_path
            ? buildPublicStorageUrl(cfg, m.storage_bucket, m.storage_path)
            : m.external_url || "";
        if (!resolvedUrl) return;
        mediaByArticle[key].push({
          id: m.id,
          mediaType: m.media_type,
          src: resolvedUrl,
          alt: m.alt_text || "",
          caption: m.caption || "",
          credit: m.credit || "",
          duration: m.duration || "",
          isPrimary: Boolean(m.is_primary),
        });
      });
    }

    const catById = {};
    rawCats.forEach(function (c) {
      catById[c.id] = c;
    });

    const mappedCats = rawCats.map(mapCategory);
    const mappedArts = rawArts.map(function (row) {
      const mapped = mapArticle(row, catById);
      const attached = mediaByArticle[String(row.id)] || [];
      const attachedImages = attached.filter(function (m) { return m.mediaType === "image"; });
      const attachedVideos = attached.filter(function (m) { return m.mediaType === "video"; });
      if (attachedImages.length > 0) {
        const primary =
          attachedImages.find(function (m) { return m.isPrimary; }) || attachedImages[0];
        if (!row.image_src || !String(row.image_src).trim()) {
          mapped.image = {
            src: primary.src,
            alt: primary.alt || mapped.image.alt,
            caption: primary.caption || mapped.image.caption,
            credit: primary.credit || mapped.image.credit,
          };
        }
        mapped.gallery = attachedImages;
      } else {
        mapped.gallery = [];
      }
      if (!mapped.videoUrl && attachedVideos.length > 0) {
        mapped.videoUrl = attachedVideos[0].src;
        mapped.isVideo = true;
        if (!mapped.duration && attachedVideos[0].duration) {
          mapped.duration = attachedVideos[0].duration;
        }
      }
      return mapped;
    });

    const liveApi = buildDataApi(mappedCats, mappedArts);
    window.NEWS9_DATA = liveApi;
    window.NEWS9_DATA_SOURCE = "supabase";
    renderBreakingTicker(mappedArts);
    return liveApi;
  }

  let readyPromise = null;

  window.NEWS9_LOAD_DATA = function () {
    if (!readyPromise) {
      readyPromise = fetchLiveNewsData().catch(function (err) {
        if (window.console && typeof window.console.warn === "function") {
          window.console.warn("NEWS9 live data fallback:", err && err.message ? err.message : err);
        }
        window.NEWS9_DATA_SOURCE = "fallback";
        const fb = window.NEWS9_DATA || FALLBACK_DATA;
        renderBreakingTicker(fb && Array.isArray(fb.articles) ? fb.articles : []);
        return fb;
      });
    }
    return readyPromise;
  };

  window.NEWS9_DATA_READY = window.NEWS9_LOAD_DATA();
})();
