/* ==========================================================================
   NEWS9 – THE VOICE OF TRUTH
   Phase 3A & 3B: Reporter Dashboard Controller (Vanilla JS)
   - Enforces Supabase Auth + active role==='reporter' + reporter_profiles row
     via verifyReporterAccess() using isolated `news9_reporter_session`.
   - Phase 3B: Submit News (Draft / Submit for Review) & My Articles
     (Draft, Pending Review, Approved, Published, Rejected).
   - Strictly enforces reporter-only editing (draft & rejected only);
     never allows direct publishing or viewing other reporters' submissions.
   ========================================================================== */

(function () {
  "use strict";

  const gateWrap = document.getElementById("rep-auth-gate-wrap");
  const shell = document.getElementById("rep-shell");
  const logoutBtn = document.getElementById("rep-logout-btn");
  const sidebar = document.getElementById("rep-sidebar");
  const sidebarToggle = document.getElementById("rep-sidebar-toggle");
  const sidebarClose = document.getElementById("rep-sidebar-close");
  const sidebarBackdrop = document.getElementById("rep-sidebar-backdrop");
  const dashAlert = document.getElementById("rep-dash-alert");
  const dashInfo = document.getElementById("rep-dash-info");

  const viewOverview = document.getElementById("rep-view-overview");
  const viewSubmit = document.getElementById("rep-view-submit");
  const viewArticles = document.getElementById("rep-view-articles");
  const viewProfile = document.getElementById("rep-view-profile");

  // Phase 3B: Submit News Form DOM
  const edForm = document.getElementById("rep-article-form");
  const edHeading = document.getElementById("rep-ed-heading");
  const edSubheading = document.getElementById("rep-ed-subheading");
  const edBackBtn = document.getElementById("rep-ed-back-btn");
  const edRejBanner = document.getElementById("rep-ed-rej-banner");
  const edId = document.getElementById("rep-ed-id");
  const edTitle = document.getElementById("rep-ed-title");
  const edSlug = document.getElementById("rep-ed-slug");
  const edCategory = document.getElementById("rep-ed-category");
  const edKicker = document.getElementById("rep-ed-kicker");
  const edSummary = document.getElementById("rep-ed-summary");
  const edContent = document.getElementById("rep-ed-content");
  const btnDraft = document.getElementById("rep-btn-draft");
  const btnSubmit = document.getElementById("rep-btn-submit");

  // Phase 3C: Media Upload DOM
  const repImageInput = document.getElementById("rep-image-input");
  const repCameraInput = document.getElementById("rep-camera-input");
  const repUploadProgress = document.getElementById("rep-upload-progress");
  const repUploadProgressFill = document.getElementById("rep-upload-progress-fill");
  const repUploadProgressText = document.getElementById("rep-upload-progress-text");
  const repMediaError = document.getElementById("rep-media-error");
  const repMediaGallery = document.getElementById("rep-media-gallery");
  const repVideoUrl = document.getElementById("rep-video-url");
  const repVideoDuration = document.getElementById("rep-video-duration");

  const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB (news-images bucket limit)
  const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
  let currentArticleMedia = [];
  let localMediaSeq = 1;

  // Phase 3B: My Articles DOM
  const repNewBtn = document.getElementById("rep-new-btn");
  const repRefreshBtn = document.getElementById("rep-refresh-btn");
  const repArticlesCount = document.getElementById("rep-articles-count");
  const repArticlesTbody = document.getElementById("rep-articles-tbody");

  const sb = window.NEWS9_SUPABASE;
  let currentUser = null;
  let currentProfile = null;
  let currentReporterProfile = null;
  let activeCategories = [];
  let myArticles = [];
  let currentStatusTab = "all";
  let slugManuallyEdited = false;

  function redirectToLogin(reason) {
    window.location.replace(
      "reporter-login.html?reason=" + encodeURIComponent(reason || "unauthenticated")
    );
  }

  function showError(msg) {
    if (dashInfo) dashInfo.hidden = true;
    if (!dashAlert) return;
    dashAlert.textContent = msg;
    dashAlert.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showInfo(msg) {
    if (dashAlert) dashAlert.hidden = true;
    if (!dashInfo) return;
    dashInfo.textContent = msg;
    dashInfo.hidden = false;
  }

  function clearAlerts() {
    if (dashAlert) dashAlert.hidden = true;
    if (dashInfo) dashInfo.hidden = true;
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function setText(id, val) {
    const node = document.getElementById(id);
    if (node) node.textContent = val || "—";
  }

  function makeSlug(text) {
    const ascii = String(text || "")
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[^\x00-\x7F]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    if (ascii) return ascii.slice(0, 90);
    return "news9-" + Date.now();
  }

  function formatDate(raw) {
    if (!raw) return "—";
    try {
      return new Date(raw).toLocaleDateString("en-IN", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch (_e) {
      return String(raw).slice(0, 10);
    }
  }

  function statusBadgeClass(status) {
    switch (status) {
      case "published": return "admin-badge admin-badge--published";
      case "pending_review": return "admin-badge admin-badge--pending";
      case "approved": return "admin-badge admin-badge--approved";
      case "rejected": return "admin-badge admin-badge--rejected";
      default: return "admin-badge admin-badge--draft";
    }
  }

  function switchView(name) {
    if (viewOverview) viewOverview.hidden = name !== "overview";
    if (viewSubmit) viewSubmit.hidden = name !== "submit";
    if (viewArticles) viewArticles.hidden = name !== "my-articles";
    if (viewProfile) viewProfile.hidden = name !== "profile";
  }

  function setActiveNav(name) {
    document.querySelectorAll("[data-rep-section]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-rep-section") === name);
    });
  }

  function setSidebarOpen(open) {
    if (!sidebar || !sidebarToggle || !sidebarBackdrop) return;
    sidebar.classList.toggle("is-open", open);
    sidebarToggle.setAttribute("aria-expanded", String(open));
    sidebarBackdrop.hidden = !open;
  }

  if (sidebarToggle) {
    sidebarToggle.addEventListener("click", function () {
      setSidebarOpen(!(sidebar && sidebar.classList.contains("is-open")));
    });
  }
  if (sidebarClose) {
    sidebarClose.addEventListener("click", function () {
      setSidebarOpen(false);
      if (sidebarToggle) sidebarToggle.focus();
    });
  }
  if (sidebarBackdrop) {
    sidebarBackdrop.addEventListener("click", function () {
      setSidebarOpen(false);
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && sidebar && sidebar.classList.contains("is-open")) {
      setSidebarOpen(false);
      if (sidebarToggle) sidebarToggle.focus();
    }
  });

  document.querySelectorAll("[data-rep-section]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const sec = btn.getAttribute("data-rep-section");
      clearAlerts();
      if (sec === "submit") {
        openCreateForm();
      } else {
        setActiveNav(sec);
        switchView(sec);
        if (sec === "my-articles") renderMyArticles();
      }
      if (window.innerWidth < 1024) setSidebarOpen(false);
    });
  });

  if (logoutBtn) {
    logoutBtn.addEventListener("click", async function () {
      logoutBtn.disabled = true;
      logoutBtn.textContent = "Signing Out...";
      if (sb) await sb.reporterSignOut();
      window.location.replace("reporter-login.html?logged_out=1");
    });
  }

  /* ------------------------------------------------------------------------
     Phase 3B: Categories & My Articles Loader (Own Submissions Only)
     ------------------------------------------------------------------------ */
  function populateCategoriesSelect(selectedId) {
    if (!edCategory) return;
    const prev = selectedId ? String(selectedId) : (edCategory.value || "");
    edCategory.textContent = "";
    edCategory.appendChild(el("option", "", "Select Category")).value = "";
    activeCategories.forEach(function (c) {
      const opt = el("option", "", c.label);
      opt.value = String(c.id);
      edCategory.appendChild(opt);
    });
    if (prev) edCategory.value = prev;
  }

  async function loadReporterData() {
    if (!sb || !currentUser) return;
    try {
      const results = await Promise.all([
        sb.reporterRestGet(
          "categories",
          "select=id,slug,label,display_order,is_active&is_active=eq.true&order=display_order.asc,id.asc"
        ),
        sb.reporterRestGet(
          "articles",
          "select=id,slug,title,kicker,summary,content,status,is_sample,rejection_reason,published_at,created_at,updated_at,category_id,author_id,categories(id,label,slug)&author_id=eq." +
            encodeURIComponent(currentUser.id) +
            "&is_sample=eq.false&order=created_at.desc"
        ),
      ]);

      activeCategories = Array.isArray(results[0]) ? results[0] : [];
      const rows = Array.isArray(results[1]) ? results[1] : [];
      // Extra defense-in-depth: never render another user's or sample records
      myArticles = rows.filter(function (a) {
        return a && a.author_id === currentUser.id && a.is_sample !== true;
      });

      populateCategoriesSelect(null);
      renderMyArticles();
    } catch (err) {
      if (err && (err.status === 401 || err.status === 403)) {
        await sb.reporterSignOut();
        redirectToLogin("unauthenticated");
        return;
      }
      showError("Failed to load your submissions: " + ((err && err.message) || "Unknown error"));
    }
  }

  function renderMyArticles() {
    if (!repArticlesTbody) return;
    const filtered = myArticles.filter(function (a) {
      return currentStatusTab === "all" || a.status === currentStatusTab;
    });

    if (repArticlesCount) {
      repArticlesCount.textContent =
        "Showing " + filtered.length + " of " + myArticles.length + " submission(s)";
    }
    repArticlesTbody.textContent = "";

    if (!filtered.length) {
      const tr = el("tr");
      const td = el("td", "admin-empty-text", "No articles found in this status.");
      td.colSpan = 5;
      tr.appendChild(td);
      repArticlesTbody.appendChild(tr);
      return;
    }

    filtered.forEach(function (a) {
      const tr = el("tr");

      const tdTitle = el("td");
      tdTitle.appendChild(el("strong", "", a.title || "(Untitled)"));
      tdTitle.appendChild(el("span", "admin-subtext", "/" + (a.slug || "")));

      const catLabel = (a.categories && a.categories.label) || "—";
      const tdCat = el("td", "", catLabel);

      const tdDate = el("td", "", formatDate(a.published_at || a.created_at));

      const tdStatus = el("td");
      tdStatus.appendChild(
        el("span", statusBadgeClass(a.status), String(a.status || "draft").replace("_", " ").toUpperCase())
      );
      if (a.status === "rejected" && a.rejection_reason) {
        tdStatus.appendChild(
          el("span", "admin-subtext", "Reason: " + a.rejection_reason)
        );
      }

      const tdAct = el("td");
      const canEdit = a.status === "draft" || a.status === "rejected";
      if (canEdit) {
        const editBtn = el("button", "admin-mini-btn", "Edit");
        editBtn.type = "button";
        editBtn.addEventListener("click", function () {
          openEditForm(a);
        });
        tdAct.appendChild(editBtn);
      } else {
        tdAct.appendChild(el("span", "admin-subtext", "Locked (" + a.status + ")"));
      }

      tr.append(tdTitle, tdCat, tdDate, tdStatus, tdAct);
      repArticlesTbody.appendChild(tr);
    });
  }

  /* ------------------------------------------------------------------------
     Phase 3B: Submit / Edit Article Form (Draft & Rejected Only)
     ------------------------------------------------------------------------ */
  function openCreateForm() {
    clearAlerts();
    if (!edForm) return;
    edForm.reset();
    if (edId) edId.value = "";
    slugManuallyEdited = false;
    if (edHeading) edHeading.textContent = "Submit News";
    if (edSubheading) {
      edSubheading.textContent = "Save as Draft or Submit for Editorial Review. Reporters cannot publish directly.";
    }
    if (edRejBanner) edRejBanner.hidden = true;
    if (edKicker && currentReporterProfile && currentReporterProfile.region) {
      edKicker.value = currentReporterProfile.region;
    }
    if (repVideoUrl) repVideoUrl.value = "";
    if (repVideoDuration) repVideoDuration.value = "";
    currentArticleMedia = [];
    clearMediaError();
    setUploadProgress(false, 0, "");
    renderArticleMediaGallery();
    populateCategoriesSelect(null);
    setActiveNav("submit");
    switchView("submit");
  }

  /* ------------------------------------------------------------------------
     Phase 3C: Multiple Photo Upload & article_media Sync
     ------------------------------------------------------------------------ */
  function showMediaError(msg) {
    if (!repMediaError) return;
    repMediaError.textContent = msg;
    repMediaError.hidden = false;
  }

  function clearMediaError() {
    if (!repMediaError) return;
    repMediaError.textContent = "";
    repMediaError.hidden = true;
  }

  function setUploadProgress(visible, pct, label) {
    if (!repUploadProgress) return;
    repUploadProgress.hidden = !visible;
    if (repUploadProgressFill) {
      repUploadProgressFill.style.width = Math.max(0, Math.min(100, pct || 0)) + "%";
    }
    if (repUploadProgressText) {
      repUploadProgressText.textContent = label || ("Uploading " + (pct || 0) + "%");
    }
  }

  function sanitizeFileName(name) {
    const base = String(name || "photo")
      .toLowerCase()
      .replace(/[^a-z0-9._-]+/g, "-")
      .replace(/^-+|-+$/g, "");
    return base || "photo";
  }

  function formatBytes(bytes) {
    const n = Number(bytes) || 0;
    if (n < 1024) return n + " B";
    if (n < 1024 * 1024) return (n / 1024).toFixed(1) + " KB";
    return (n / (1024 * 1024)).toFixed(2) + " MB";
  }

  function getActiveMediaItems() {
    return currentArticleMedia.filter(function (m) { return !m.isDeleted; });
  }

  function ensurePrimaryImage() {
    const active = getActiveMediaItems().filter(function (m) { return m.media_type === "image"; });
    if (!active.length) return;
    if (!active.some(function (m) { return m.is_primary; })) {
      active[0].is_primary = true;
    }
  }

  function renderArticleMediaGallery() {
    if (!repMediaGallery) return;
    repMediaGallery.textContent = "";
    const active = getActiveMediaItems();
    if (!active.length) {
      repMediaGallery.appendChild(
        el("p", "admin-empty-text", "No images attached yet. Upload from gallery or camera above.")
      );
      return;
    }

    active.forEach(function (item, idx) {
      const card = el("div", "admin-media-item" + (item.is_primary ? " is-primary" : ""));
      const thumbWrap = el("div", "admin-media-thumb-wrap");
      const mediaUrl =
        item.publicUrl ||
        (item.storage_bucket && item.storage_path
          ? sb.getPublicStorageUrl(item.storage_bucket, item.storage_path)
          : "");
      const img = el("img", "admin-media-thumb");
      img.src = mediaUrl || "placeholders/latest-news.svg";
      img.alt = item.alt_text || "Uploaded preview";
      thumbWrap.appendChild(img);

      const right = el("div", "");
      const fields = el("div", "admin-media-fields");

      const altInput = el("input", "admin-input");
      altInput.type = "text";
      altInput.placeholder = "Alt Text (accessibility)";
      altInput.value = item.alt_text || "";
      altInput.addEventListener("input", function () { item.alt_text = altInput.value; });

      const capInput = el("input", "admin-input");
      capInput.type = "text";
      capInput.placeholder = "Image Caption";
      capInput.value = item.caption || "";
      capInput.addEventListener("input", function () { item.caption = capInput.value; });

      const credInput = el("input", "admin-input");
      credInput.type = "text";
      credInput.placeholder = "Photo Credit";
      credInput.value = item.credit || "";
      credInput.addEventListener("input", function () { item.credit = credInput.value; });

      fields.append(altInput, capInput, credInput);

      const controls = el("div", "admin-media-controls");
      if (item.is_primary) {
        controls.appendChild(el("span", "admin-badge admin-badge--published", "Featured Image"));
      } else {
        const setFeatBtn = el("button", "admin-mini-btn", "Set Featured");
        setFeatBtn.type = "button";
        setFeatBtn.addEventListener("click", function () {
          currentArticleMedia.forEach(function (m) { m.is_primary = false; });
          item.is_primary = true;
          renderArticleMediaGallery();
        });
        controls.appendChild(setFeatBtn);
      }

      controls.appendChild(
        el("span", "admin-ml-card__meta", formatBytes(item.file_size_bytes) + (item.mime_type ? " • " + item.mime_type : ""))
      );

      if (idx > 0) {
        const upBtn = el("button", "admin-mini-btn", "↑");
        upBtn.type = "button";
        upBtn.title = "Move up";
        upBtn.addEventListener("click", function () {
          const prev = active[idx - 1];
          const iA = currentArticleMedia.indexOf(prev);
          const iB = currentArticleMedia.indexOf(item);
          if (iA >= 0 && iB >= 0) {
            currentArticleMedia[iA] = item;
            currentArticleMedia[iB] = prev;
            renderArticleMediaGallery();
          }
        });
        controls.appendChild(upBtn);
      }

      const removeBtn = el("button", "admin-mini-btn", "Remove");
      removeBtn.type = "button";
      removeBtn.addEventListener("click", async function () {
        if (item.id) {
          item.isDeleted = true;
          item.is_primary = false;
        } else {
          const pos = currentArticleMedia.indexOf(item);
          if (pos >= 0) currentArticleMedia.splice(pos, 1);
          if (item.storage_bucket && item.storage_path) {
            try {
              await sb.reporterDeleteStorageObject(item.storage_bucket, item.storage_path);
            } catch (_e) {
              // Ignore best-effort cleanup failure
            }
          }
        }
        ensurePrimaryImage();
        renderArticleMediaGallery();
      });
      controls.appendChild(removeBtn);

      right.append(fields, controls);
      card.append(thumbWrap, right);
      repMediaGallery.appendChild(card);
    });
  }

  async function handleReporterImagesSelected(fileList) {
    clearMediaError();
    if (!sb || !currentUser || !fileList || !fileList.length) return;
    const files = Array.prototype.slice.call(fileList);

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (ALLOWED_IMAGE_TYPES.indexOf(file.type) === -1) {
        showMediaError("Unsupported image type (" + (file.type || file.name) + "). Use JPEG, PNG, or WebP.");
        continue;
      }
      if (file.size > MAX_IMAGE_BYTES) {
        showMediaError("Image '" + file.name + "' exceeds 10 MB limit.");
        continue;
      }

      const storagePath =
        currentUser.id + "/" + Date.now() + "-" + sanitizeFileName(file.name);
      try {
        setUploadProgress(true, 0, "Uploading image " + (i + 1) + "/" + files.length + " (0%)");
        const uploaded = await sb.reporterUploadStorageFile(
          "news-images",
          storagePath,
          file,
          function (pct) {
            setUploadProgress(true, pct, "Uploading image " + (i + 1) + "/" + files.length + " (" + pct + "%)");
          }
        );

        const defaultAlt = (edTitle && edTitle.value.trim()) || file.name.replace(/\.[^.]+$/, "");
        currentArticleMedia.push({
          localId: "new-" + localMediaSeq++,
          id: null,
          media_type: "image",
          storage_bucket: uploaded.bucket,
          storage_path: uploaded.path,
          publicUrl: uploaded.publicUrl,
          alt_text: defaultAlt,
          caption: "",
          credit: (currentReporterProfile && currentReporterProfile.display_name) || "NEWS9 Reporter",
          mime_type: file.type,
          file_size_bytes: file.size,
          display_order: currentArticleMedia.length,
          is_primary: false,
          isDeleted: false,
        });
        ensurePrimaryImage();
        renderArticleMediaGallery();
      } catch (err) {
        showMediaError("Image upload failed: " + ((err && err.message) || "Unknown error"));
      }
    }
    setUploadProgress(false, 0, "");
  }

  if (repImageInput) {
    repImageInput.addEventListener("change", function () {
      handleReporterImagesSelected(repImageInput.files);
      repImageInput.value = "";
    });
  }
  if (repCameraInput) {
    repCameraInput.addEventListener("change", function () {
      handleReporterImagesSelected(repCameraInput.files);
      repCameraInput.value = "";
    });
  }

  async function loadReporterArticleMedia(articleId) {
    currentArticleMedia = [];
    clearMediaError();
    renderArticleMediaGallery();
    if (!sb || !articleId) return;
    try {
      const rows = await sb.reporterRestGet(
        "article_media",
        "select=id,article_id,media_type,storage_bucket,storage_path,external_url,alt_text,caption,credit,mime_type,file_size_bytes,display_order,is_primary&article_id=eq." +
          encodeURIComponent(articleId) +
          "&order=display_order.asc,id.asc"
      );
      if (Array.isArray(rows)) {
        currentArticleMedia = rows.map(function (r) {
          return {
            localId: "db-" + r.id,
            id: r.id,
            media_type: r.media_type,
            storage_bucket: r.storage_bucket,
            storage_path: r.storage_path,
            publicUrl:
              r.storage_bucket && r.storage_path
                ? sb.getPublicStorageUrl(r.storage_bucket, r.storage_path)
                : r.external_url || "",
            alt_text: r.alt_text || "",
            caption: r.caption || "",
            credit: r.credit || "",
            mime_type: r.mime_type || "",
            file_size_bytes: r.file_size_bytes || 0,
            display_order: r.display_order || 0,
            is_primary: Boolean(r.is_primary),
            was_primary: Boolean(r.is_primary),
            isDeleted: false,
          };
        });
        renderArticleMediaGallery();
      }
    } catch (err) {
      showMediaError("Could not load attached photos: " + ((err && err.message) || ""));
    }
  }

  async function syncReporterArticleMedia(articleId) {
    if (!articleId || !sb || !currentUser) return;

    const deleted = currentArticleMedia.filter(function (m) {
      return m.isDeleted && m.id;
    });
    for (let i = 0; i < deleted.length; i++) {
      await sb.reporterRestDelete("article_media", "id=eq." + encodeURIComponent(deleted[i].id));
    }

    const active = getActiveMediaItems();
    for (let i = 0; i < active.length; i++) {
      const m = active[i];
      if (m.id && m.was_primary && !m.is_primary) {
        await sb.reporterRestPatch(
          "article_media",
          "id=eq." + encodeURIComponent(m.id),
          { is_primary: false }
        );
      }
    }

    for (let i = 0; i < active.length; i++) {
      const m = active[i];
      const rowPayload = {
        media_type: "image",
        storage_bucket: m.storage_bucket || null,
        storage_path: m.storage_path || null,
        alt_text: m.alt_text || "",
        caption: m.caption || null,
        credit: m.credit || null,
        mime_type: m.mime_type || null,
        file_size_bytes: m.file_size_bytes || null,
        display_order: i,
        is_primary: Boolean(m.is_primary),
      };
      if (m.id) {
        await sb.reporterRestPatch(
          "article_media",
          "id=eq." + encodeURIComponent(m.id),
          rowPayload
        );
      } else {
        rowPayload.article_id = Number(articleId);
        rowPayload.uploaded_by = currentUser.id;
        await sb.reporterRestPost("article_media", rowPayload);
      }
    }
  }

  function openEditForm(article) {
    clearAlerts();
    if (!edForm || !article) return;
    if (article.status !== "draft" && article.status !== "rejected") {
      showError("Only Draft or Rejected articles can be edited.");
      return;
    }
    if (edId) edId.value = String(article.id);
    if (edTitle) edTitle.value = article.title || "";
    if (edSlug) edSlug.value = article.slug || "";
    slugManuallyEdited = true;
    populateCategoriesSelect(article.category_id);
    if (edKicker) edKicker.value = article.kicker || "";
    if (edSummary) edSummary.value = article.summary || "";
    if (edContent) {
      const paras = Array.isArray(article.content) ? article.content : [];
      edContent.value = paras.join("\n\n");
    }
    if (edHeading) edHeading.textContent = "Edit Submission";
    if (edSubheading) {
      edSubheading.textContent = "Status: " + String(article.status).toUpperCase();
    }
    if (edRejBanner) {
      if (article.status === "rejected" && article.rejection_reason) {
        edRejBanner.textContent = "Editor Rejection Note: " + article.rejection_reason;
        edRejBanner.hidden = false;
      } else {
        edRejBanner.hidden = true;
      }
    }
    setActiveNav("submit");
    switchView("submit");
  }

  if (edTitle && edSlug) {
    edTitle.addEventListener("input", function () {
      if (!slugManuallyEdited && !(edId && edId.value)) {
        edSlug.value = makeSlug(edTitle.value);
      }
    });
    edSlug.addEventListener("input", function () {
      slugManuallyEdited = true;
    });
  }

  async function saveReporterArticle(targetStatus) {
    clearAlerts();
    if (!sb || !currentUser || !currentProfile) return;

    // Strict reporter workflow guard (DB trigger + RLS also enforce this)
    if (targetStatus !== "draft" && targetStatus !== "pending_review") {
      showError("Reporters can only Save as Draft or Submit for Review.");
      return;
    }

    const existingId = edId ? edId.value.trim() : "";
    const title = edTitle ? edTitle.value.trim() : "";
    const slug = edSlug ? edSlug.value.trim().toLowerCase().replace(/\s+/g, "-") : "";
    const categoryId = edCategory ? Number(edCategory.value) : 0;
    const kicker = edKicker ? edKicker.value.trim() : "";
    const summary = edSummary ? edSummary.value.trim() : "";
    const rawContent = edContent ? edContent.value.trim() : "";
    const contentArr = rawContent
      ? rawContent.split(/\n\s*\n/).map(function (p) { return p.trim(); }).filter(Boolean)
      : [];

    if (!title || !slug || !categoryId || !kicker || !summary || contentArr.length === 0) {
      showError("Please fill Headline, Slug, Category, Location/Kicker, Summary, and Full News Content.");
      return;
    }

    const authorName =
      (currentReporterProfile && currentReporterProfile.display_name) ||
      currentProfile.full_name ||
      currentProfile.email ||
      "NEWS9 Reporter";

    const payload = {
      title: title,
      slug: slug,
      category_id: categoryId,
      author_name: authorName,
      kicker: kicker,
      summary: summary,
      content: contentArr,
      status: targetStatus,
      is_sample: false,
    };

    const activeImages = getActiveMediaItems().filter(function (m) {
      return m.media_type === "image";
    });
    const primaryImg =
      activeImages.find(function (m) { return m.is_primary; }) ||
      activeImages[0] ||
      null;
    if (primaryImg) {
      payload.image_src = primaryImg.publicUrl || primaryImg.storage_path || null;
      payload.image_alt = primaryImg.alt_text || title;
      payload.image_caption = primaryImg.caption || null;
      payload.image_credit = primaryImg.credit || authorName;
    }

    const videoUrlVal = repVideoUrl ? repVideoUrl.value.trim() : "";
    const videoDurVal = repVideoDuration ? repVideoDuration.value.trim() : "";
    payload.video_url = videoUrlVal || null;
    payload.video_duration = videoDurVal || null;
    payload.is_video = Boolean(videoUrlVal);

    if (btnDraft) btnDraft.disabled = true;
    if (btnSubmit) btnSubmit.disabled = true;

    try {
      let savedArticleId = existingId;
      if (existingId) {
        const existing = myArticles.find(function (a) { return String(a.id) === existingId; });
        if (!existing || (existing.status !== "draft" && existing.status !== "rejected")) {
          throw new Error("Only your own Draft or Rejected submissions can be edited.");
        }
        await sb.reporterRestPatch(
          "articles",
          "id=eq." + encodeURIComponent(existingId) + "&author_id=eq." + encodeURIComponent(currentUser.id),
          payload
        );
      } else {
        payload.author_id = currentUser.id;
        const created = await sb.reporterRestPost("articles", payload);
        if (Array.isArray(created) && created[0] && created[0].id) {
          savedArticleId = String(created[0].id);
        }
      }

      if (savedArticleId) {
        await syncReporterArticleMedia(savedArticleId);
      }

      await loadReporterData();
      setActiveNav("my-articles");
      switchView("my-articles");
      showInfo(
        targetStatus === "pending_review"
          ? "Article submitted for editorial review."
          : "Article saved as draft."
      );
    } catch (err) {
      if (err && (err.status === 401 || err.status === 403)) {
        await sb.reporterSignOut();
        redirectToLogin("unauthenticated");
        return;
      }
      showError((err && err.message) || "Failed to save submission.");
    } finally {
      if (btnDraft) btnDraft.disabled = false;
      if (btnSubmit) btnSubmit.disabled = false;
    }
  }

  if (btnDraft) btnDraft.addEventListener("click", function () { saveReporterArticle("draft"); });
  if (btnSubmit) btnSubmit.addEventListener("click", function () { saveReporterArticle("pending_review"); });
  if (repNewBtn) repNewBtn.addEventListener("click", openCreateForm);
  if (repRefreshBtn) repRefreshBtn.addEventListener("click", loadReporterData);
  if (edBackBtn) {
    edBackBtn.addEventListener("click", function () {
      clearAlerts();
      setActiveNav("my-articles");
      switchView("my-articles");
    });
  }

  document.querySelectorAll("[data-rep-tab]").forEach(function (tabBtn) {
    tabBtn.addEventListener("click", function () {
      currentStatusTab = tabBtn.getAttribute("data-rep-tab") || "all";
      document.querySelectorAll("[data-rep-tab]").forEach(function (b) {
        const active = b === tabBtn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderMyArticles();
    });
  });

  (async function init() {
    if (!sb || !sb.isConfigured()) {
      redirectToLogin("unauthenticated");
      return;
    }

    const result = await sb.verifyReporterAccess();
    if (!result.authorized) {
      redirectToLogin(result.reason);
      return;
    }

    currentUser = result.user;
    currentProfile = result.profile;
    currentReporterProfile = result.reporterProfile;

    const p = result.profile;
    const r = result.reporterProfile;
    const displayName = r.display_name || p.full_name || p.email || "Reporter";

    setText("rep-user-name", displayName);
    setText("rep-user-email", p.email || result.user.email);
    setText("rep-ov-press-id", r.press_id || "Not Assigned");
    setText("rep-ov-region", r.region || "Not Assigned");
    setText("rep-ov-beat", "Beat: " + (r.beat || "General"));
    setText("rep-ov-phone", r.phone || "Not Provided");

    const statusPill = document.getElementById("rep-status-pill");
    if (statusPill) {
      statusPill.textContent = p.is_active ? "ACTIVE" : "INACTIVE";
      statusPill.className = "admin-badge " + (p.is_active ? "admin-badge--published" : "admin-badge--rejected");
    }

    const verPill = document.getElementById("rep-verified-pill");
    if (verPill) {
      verPill.textContent = r.is_verified ? "VERIFIED" : "UNVERIFIED";
      verPill.className = "admin-badge " + (r.is_verified ? "admin-badge--approved" : "admin-badge--draft");
    }

    setText("prof-name", displayName);
    setText("prof-email", p.email || result.user.email);
    setText("prof-phone", r.phone || "Not Provided");
    setText("prof-region", r.region || "Not Assigned");
    setText("prof-press-id", r.press_id || "Not Assigned");
    setText("prof-beat", r.beat || "General");
    setText("prof-verified", r.is_verified ? "Verified" : "Pending Verification");
    setText("prof-active", p.is_active ? "Active" : "Inactive");

    if (gateWrap) gateWrap.hidden = true;
    if (shell) shell.hidden = false;
    if (logoutBtn) logoutBtn.hidden = false;
    if (sidebarToggle) sidebarToggle.hidden = false;

    await loadReporterData();
  })();
})();
