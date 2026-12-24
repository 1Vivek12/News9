/* ==========================================================================
   NEWS9 – THE VOICE OF TRUTH
   Phase 1 & Phase 2A Admin Dashboard Controller (Vanilla JS)
   - Enforces Supabase Auth + active super_admin/editor role via verifyAdminAccess().
   - Phase 1: Live KPIs, Recent Articles, Responsive Sidebar, Sign Out.
   - Phase 2A: Searchable/filterable News Management, Create/Edit Form,
     Article Detail Modal, Role-based Workflow, and DEMO/SAMPLE protection.
   ========================================================================== */

(function () {
  "use strict";

  const gateWrap = document.getElementById("admin-auth-gate-wrap");
  const adminShell = document.getElementById("admin-shell");
  const logoutBtn = document.getElementById("admin-logout-btn");
  const refreshBtn = document.getElementById("admin-refresh-btn");
  const quickNewBtn = document.getElementById("admin-quick-new-btn");
  const nameEl = document.getElementById("admin-user-name");
  const emailEl = document.getElementById("admin-user-email");
  const badgeEl = document.getElementById("admin-role-badge");
  const dashAlert = document.getElementById("admin-dash-alert");
  const dashInfo = document.getElementById("admin-dash-info");

  const sidebar = document.getElementById("admin-sidebar");
  const sidebarToggle = document.getElementById("admin-sidebar-toggle");
  const sidebarClose = document.getElementById("admin-sidebar-close");
  const sidebarBackdrop = document.getElementById("admin-sidebar-backdrop");

  const viewOverview = document.getElementById("view-overview");
  const viewArticles = document.getElementById("view-articles");
  const viewEditor = document.getElementById("view-editor");
  const viewMedia = document.getElementById("view-media");
  const viewUsers = document.getElementById("view-users");
  const viewCategories = document.getElementById("view-categories");
  const viewPortraits = document.getElementById("view-portraits");
  const viewAudit = document.getElementById("view-audit");

  const statTotal = document.getElementById("stat-total");
  const statPublished = document.getElementById("stat-published");
  const statPending = document.getElementById("stat-pending");
  const statDrafts = document.getElementById("stat-drafts");
  const statReporters = document.getElementById("stat-reporters");
  const statReportersHint = document.getElementById("stat-reporters-hint");
  const navCountArticles = document.getElementById("nav-count-articles");
  const navCountPending = document.getElementById("nav-count-pending");
  const navCountReporters = document.getElementById("nav-count-reporters");
  const navCountCategories = document.getElementById("nav-count-categories");
  const navCountPortraits = document.getElementById("nav-count-portraits");
  const navCountAudit = document.getElementById("nav-count-audit");
  const recentTbody = document.getElementById("admin-recent-tbody");

  // Phase 2A List & Filter DOM
  const nmNewBtn = document.getElementById("nm-new-btn");
  const nmRefreshBtn = document.getElementById("nm-refresh-btn");
  const nmSearch = document.getElementById("nm-search");
  const nmFilterCat = document.getElementById("nm-filter-category");
  const nmFilterStatus = document.getElementById("nm-filter-status");
  const nmFilterAuthor = document.getElementById("nm-filter-author");
  const nmFilterDate = document.getElementById("nm-filter-date");
  const nmClearBtn = document.getElementById("nm-clear-filters");
  const nmResultCount = document.getElementById("nm-result-count");
  const nmTbody = document.getElementById("nm-tbody");

  // Phase 2A Editor Form DOM
  const edForm = document.getElementById("article-editor-form");
  const edHeading = document.getElementById("ed-heading");
  const edSubheading = document.getElementById("ed-subheading");
  const edBackBtn = document.getElementById("ed-back-btn");
  const edSampleWarn = document.getElementById("ed-sample-warning");
  const edId = document.getElementById("ed-id");
  const edTitle = document.getElementById("ed-title");
  const edSlug = document.getElementById("ed-slug");
  const edCategory = document.getElementById("ed-category");
  const edKicker = document.getElementById("ed-kicker");
  const edAuthorName = document.getElementById("ed-author-name");
  const edSummary = document.getElementById("ed-summary");
  const edContent = document.getElementById("ed-content");
  const edTags = document.getElementById("ed-tags");
  const edRejWrap = document.getElementById("ed-rejection-wrap");
  const edRejReason = document.getElementById("ed-rejection-reason");
  const edFlagsWrap = document.getElementById("ed-flags-wrap");
  const edIsFeatured = document.getElementById("ed-is-featured");
  const edIsLead = document.getElementById("ed-is-lead");
  const edIsBreaking = document.getElementById("ed-is-breaking");

  const btnSaveDraft = document.getElementById("btn-save-draft");
  const btnSubmitReview = document.getElementById("btn-submit-review");
  const btnApprove = document.getElementById("btn-approve");
  const btnReject = document.getElementById("btn-reject");
  const btnPublish = document.getElementById("btn-publish");
  const btnArchive = document.getElementById("btn-archive");

  // Phase 2B Media Upload DOM
  const edImageInput = document.getElementById("ed-image-input");
  const edCameraInput = document.getElementById("ed-camera-input");
  const edVideoInput = document.getElementById("ed-video-input");
  const edVideoFileLabel = document.getElementById("ed-video-file-label");
  const edUploadProgress = document.getElementById("ed-upload-progress");
  const edUploadProgressFill = document.getElementById("ed-upload-progress-fill");
  const edUploadProgressText = document.getElementById("ed-upload-progress-text");
  const edMediaError = document.getElementById("ed-media-error");
  const edMediaGallery = document.getElementById("ed-media-gallery");
  const edVideoUrl = document.getElementById("ed-video-url");
  const edVideoDuration = document.getElementById("ed-video-duration");

  // Phase 2B Media Library DOM
  const btnRefreshMedia = document.getElementById("btn-refresh-media");
  const mlSearch = document.getElementById("ml-search");
  const mlType = document.getElementById("ml-type");
  const mlCountBar = document.getElementById("ml-count-bar");
  const mlGrid = document.getElementById("ml-grid");

  // Phase 2C Module 1: User, Reporter & Editor Management DOM
  const umCreateBtn = document.getElementById("um-create-btn");
  const umRefreshBtn = document.getElementById("um-refresh-btn");
  const umSearch = document.getElementById("um-search");
  const umFilterRole = document.getElementById("um-filter-role");
  const umFilterStatus = document.getElementById("um-filter-status");
  const umAllCount = document.getElementById("um-all-count");
  const umAllTbody = document.getElementById("um-all-tbody");
  const repSearch = document.getElementById("rep-search");
  const umRepCount = document.getElementById("um-rep-count");
  const umRepTbody = document.getElementById("um-rep-tbody");
  const umEdCount = document.getElementById("um-ed-count");
  const umEdTbody = document.getElementById("um-ed-tbody");
  const umPanelAll = document.getElementById("um-panel-all");
  const umPanelReporters = document.getElementById("um-panel-reporters");
  const umPanelEditors = document.getElementById("um-panel-editors");

  // User Create/Edit Modal DOM
  const userModal = document.getElementById("admin-user-modal");
  const userModalTitle = document.getElementById("user-modal-title");
  const userModalClose = document.getElementById("user-modal-close");
  const umModalAlert = document.getElementById("um-modal-alert");
  const umUserForm = document.getElementById("um-user-form");
  const umId = document.getElementById("um-id");
  const umFullName = document.getElementById("um-full-name");
  const umEmail = document.getElementById("um-email");
  const umPasswordWrap = document.getElementById("um-password-wrap");
  const umPassword = document.getElementById("um-password");
  const umRole = document.getElementById("um-role");
  const umIsActive = document.getElementById("um-is-active");
  const umReporterFields = document.getElementById("um-reporter-fields");
  const umPhone = document.getElementById("um-phone");
  const umRegion = document.getElementById("um-region");
  const umPressId = document.getElementById("um-press-id");
  const umBeat = document.getElementById("um-beat");
  const umIsVerified = document.getElementById("um-is-verified");
  const umSaveBtn = document.getElementById("um-save-btn");
  const umCancelBtn = document.getElementById("um-cancel-btn");

  // Phase 2C Module 2: Categories Management DOM
  const catAddBtn = document.getElementById("cat-add-btn");
  const catRefreshBtn = document.getElementById("cat-refresh-btn");
  const catSearch = document.getElementById("cat-search");
  const catFilterStatus = document.getElementById("cat-filter-status");
  const catCountBar = document.getElementById("cat-count-bar");
  const catTbody = document.getElementById("cat-tbody");
  const catModal = document.getElementById("admin-category-modal");
  const catModalTitle = document.getElementById("cat-modal-title");
  const catModalClose = document.getElementById("cat-modal-close");
  const catModalAlert = document.getElementById("cat-modal-alert");
  const catForm = document.getElementById("cat-form");
  const catIdInput = document.getElementById("cat-id");
  const catLabelInput = document.getElementById("cat-label");
  const catSlugInput = document.getElementById("cat-slug");
  const catTitleInput = document.getElementById("cat-title");
  const catOrderInput = document.getElementById("cat-order");
  const catIntroInput = document.getElementById("cat-intro");
  const catIsActiveInput = document.getElementById("cat-is-active");
  const catIsVideoInput = document.getElementById("cat-is-video");
  const catSaveBtn = document.getElementById("cat-save-btn");
  const catCancelBtn = document.getElementById("cat-cancel-btn");

  // Phase 2C Module 3: Dynamic Portrait Gallery DOM
  const ptAddBtn = document.getElementById("pt-add-btn");
  const ptRefreshBtn = document.getElementById("pt-refresh-btn");
  const ptSearch = document.getElementById("pt-search");
  const ptFilterStatus = document.getElementById("pt-filter-status");
  const ptCountBar = document.getElementById("pt-count-bar");
  const ptGrid = document.getElementById("pt-grid");
  const ptModal = document.getElementById("admin-portrait-modal");
  const ptModalTitle = document.getElementById("pt-modal-title");
  const ptModalClose = document.getElementById("pt-modal-close");
  const ptModalAlert = document.getElementById("pt-modal-alert");
  const ptForm = document.getElementById("pt-form");
  const ptIdInput = document.getElementById("pt-id");
  const ptNameInput = document.getElementById("pt-name");
  const ptOrderInput = document.getElementById("pt-order");
  const ptCaptionInput = document.getElementById("pt-caption");
  const ptAltInput = document.getElementById("pt-alt");
  const ptFileInput = document.getElementById("pt-file");
  const ptPreviewWrap = document.getElementById("pt-preview-wrap");
  const ptPreviewImg = document.getElementById("pt-preview-img");
  const ptPreviewNote = document.getElementById("pt-preview-note");
  const ptUploadProgress = document.getElementById("pt-upload-progress");
  const ptUploadProgressFill = document.getElementById("pt-upload-progress-fill");
  const ptUploadProgressText = document.getElementById("pt-upload-progress-text");
  const ptIsActiveInput = document.getElementById("pt-is-active");
  const ptSaveBtn = document.getElementById("pt-save-btn");
  const ptCancelBtn = document.getElementById("pt-cancel-btn");

  const MAX_PORTRAIT_BYTES = 5 * 1024 * 1024; // 5 MB (portraits & portraits-staging limit)
  let allPortraits = [];

  // Phase 2C Module 4: Audit Logs Viewer DOM
  const alRefreshBtn = document.getElementById("al-refresh-btn");
  const alSearch = document.getElementById("al-search");
  const alFilterTable = document.getElementById("al-filter-table");
  const alFilterAction = document.getElementById("al-filter-action");
  const alDateFrom = document.getElementById("al-date-from");
  const alDateTo = document.getElementById("al-date-to");
  const alClearBtn = document.getElementById("al-clear-btn");
  const alCountBar = document.getElementById("al-count-bar");
  const alErrorBox = document.getElementById("al-error-box");
  const alTbody = document.getElementById("al-tbody");
  const alPrevBtn = document.getElementById("al-prev-btn");
  const alNextBtn = document.getElementById("al-next-btn");
  const alPageInfo = document.getElementById("al-page-info");

  const AUDIT_PAGE_SIZE = 20;
  let allAuditLogs = [];
  let auditPage = 1;

  // Detail Modal DOM
  const detailModal = document.getElementById("admin-detail-modal");
  const detailModalTitle = document.getElementById("detail-modal-title");
  const detailModalClose = document.getElementById("detail-modal-close");
  const detailModalBody = document.getElementById("detail-modal-body");

  const sb = window.NEWS9_SUPABASE;
  let currentProfile = null;
  let allCategories = [];
  let allArticles = [];
  let allMediaItems = [];
  let allUsers = [];
  let allReporterProfiles = [];
  let currentArticleMedia = [];
  let localMediaSeq = 1;
  let slugManuallyEdited = false;

  const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB (news-images bucket limit)
  const MAX_VIDEO_BYTES = 100 * 1024 * 1024; // 100 MB (news-videos bucket limit)
  const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
  const ALLOWED_VIDEO_TYPES = ["video/mp4", "video/webm"];

  function redirectToLogin(reason) {
    window.location.replace(
      "admin-login.html?reason=" + encodeURIComponent(reason || "unauthenticated")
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

  function formatRole(role) {
    if (role === "super_admin") return "Super Admin";
    if (role === "editor") return "Editor";
    return String(role || "");
  }

  function rowIsoDate(row) {
    const raw = row.published_at || row.created_at;
    return raw ? String(raw).slice(0, 10) : "";
  }

  function formatDate(row) {
    if (row.is_sample && row.date_label) {
      return row.date_label;
    }
    const raw = row.published_at || row.created_at;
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

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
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

  /* ------------------------------------------------------------------------
     View Switching & Sidebar Drawer
     ------------------------------------------------------------------------ */
  function switchView(viewName) {
    if (viewOverview) viewOverview.hidden = viewName !== "overview";
    if (viewArticles) viewArticles.hidden = viewName !== "articles";
    if (viewEditor) viewEditor.hidden = viewName !== "editor";
    if (viewMedia) viewMedia.hidden = viewName !== "media";
    if (viewUsers) viewUsers.hidden = viewName !== "users";
    if (viewCategories) viewCategories.hidden = viewName !== "categories";
    if (viewPortraits) viewPortraits.hidden = viewName !== "portraits";
    if (viewAudit) viewAudit.hidden = viewName !== "audit";
  }

  function setActiveNav(sectionName) {
    document.querySelectorAll(".admin-nav-link[data-section]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-section") === sectionName);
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
    if (event.key === "Escape") {
      if (detailModal && !detailModal.hidden) {
        closeDetailModal();
        return;
      }
      if (userModal && !userModal.hidden) {
        closeUserModal();
        return;
      }
      if (catModal && !catModal.hidden) {
        closeCategoryModal();
        return;
      }
      if (ptModal && !ptModal.hidden) {
        closePortraitModal();
        return;
      }
      if (sidebar && sidebar.classList.contains("is-open")) {
        setSidebarOpen(false);
        if (sidebarToggle) sidebarToggle.focus();
      }
    }
  });

  document.querySelectorAll(".admin-nav-link[data-section]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const sec = btn.getAttribute("data-section");
      const note = btn.getAttribute("data-phase-note");
      clearAlerts();
      setActiveNav(sec);

      if (sec === "overview") {
        switchView("overview");
      } else if (sec === "articles") {
        if (nmFilterStatus) nmFilterStatus.value = "all";
        switchView("articles");
        renderFilteredArticles();
      } else if (sec === "pending") {
        if (nmFilterStatus) nmFilterStatus.value = "pending_review";
        switchView("articles");
        renderFilteredArticles();
      } else if (sec === "new-article") {
        openCreateForm();
      } else if (sec === "media") {
        switchView("media");
        loadMediaLibrary();
      } else if (sec === "users") {
        if (!currentProfile || currentProfile.role !== "super_admin") {
          showError("Only Super Admin can access User & Role Management.");
          return;
        }
        switchView("users");
        loadUsersModule();
      } else if (sec === "categories") {
        if (!currentProfile || currentProfile.role !== "super_admin") {
          showError("Only Super Admin can manage categories.");
          return;
        }
        switchView("categories");
        loadCategoriesModule();
      } else if (sec === "portraits") {
        if (!currentProfile || currentProfile.role !== "super_admin") {
          showError("Only Super Admin can manage the Dynamic Portrait Gallery.");
          return;
        }
        switchView("portraits");
        loadPortraitsModule();
      } else if (sec === "audit") {
        if (!currentProfile || currentProfile.role !== "super_admin") {
          showError("Only Super Admin can read immutable audit logs.");
          return;
        }
        switchView("audit");
        loadAuditLogsModule();
      } else if (note) {
        showInfo(note);
      }

      if (window.innerWidth < 1024) setSidebarOpen(false);
    });
  });

  if (logoutBtn) {
    logoutBtn.addEventListener("click", async function () {
      logoutBtn.disabled = true;
      logoutBtn.textContent = "Signing Out...";
      if (sb) await sb.signOut();
      window.location.replace("admin-login.html?logged_out=1");
    });
  }

  /* ------------------------------------------------------------------------
     Article Detail Modal
     ------------------------------------------------------------------------ */
  function closeDetailModal() {
    if (detailModal) detailModal.hidden = true;
  }

  if (detailModalClose) {
    detailModalClose.addEventListener("click", closeDetailModal);
  }
  if (detailModal) {
    detailModal.addEventListener("click", function (e) {
      if (e.target === detailModal) closeDetailModal();
    });
  }

  function openDetailModal(article) {
    if (!detailModal || !detailModalBody || !article) return;
    detailModalBody.textContent = "";

    const metaTop = el("div", "");
    const st = String(article.status || "draft");
    metaTop.appendChild(
      el("span", "admin-status-badge admin-status-badge--" + st, st.replace("_", " "))
    );
    if (article.is_sample) {
      metaTop.appendChild(el("span", "admin-sample-chip", "DEMO / SAMPLE"));
    }
    detailModalBody.appendChild(metaTop);

    detailModalBody.appendChild(el("h3", "admin-detail-h1", article.title || "(Untitled)"));
    if (article.summary) {
      detailModalBody.appendChild(el("p", "admin-detail-summary", article.summary));
    }

    const metaBox = el("div", "admin-detail-meta");
    const catName =
      article.categories && article.categories.label ? article.categories.label : "—";
    metaBox.appendChild(el("span", "", "Category: " + catName));
    metaBox.appendChild(el("span", "", "Kicker/Location: " + (article.kicker || "—")));
    metaBox.appendChild(el("span", "", "Author: " + (article.author_name || "—")));
    metaBox.appendChild(el("span", "", "Date: " + formatDate(article)));
    metaBox.appendChild(el("span", "", "Slug: /" + (article.slug || "")));
    detailModalBody.appendChild(metaBox);

    if (article.rejection_reason) {
      const rej = el(
        "div",
        "admin-alert admin-alert--error",
        "Rejection Note: " + article.rejection_reason
      );
      detailModalBody.appendChild(rej);
    }

    const contentWrap = el("div", "admin-detail-content");
    const paras = Array.isArray(article.content) ? article.content : [];
    if (paras.length === 0) {
      contentWrap.appendChild(el("p", "", "(No body paragraphs)"));
    } else {
      paras.forEach(function (p) {
        contentWrap.appendChild(el("p", "", String(p)));
      });
    }
    detailModalBody.appendChild(contentWrap);

    if (Array.isArray(article.tags) && article.tags.length > 0) {
      detailModalBody.appendChild(
        el("p", "admin-field-hint", "Tags: " + article.tags.join(", "))
      );
    }

    const actions = el("div", "admin-detail-actions");
    if (article.is_sample) {
      actions.appendChild(
        el(
          "span",
          "admin-field-hint",
          "Protected SAMPLE/DEMO record — editing and status changes are disabled."
        )
      );
    } else {
      const editBtn = el("button", "admin-btn-secondary", "Edit Article");
      editBtn.type = "button";
      editBtn.addEventListener("click", function () {
        closeDetailModal();
        openEditForm(article);
      });
      actions.appendChild(editBtn);

      if (article.status === "published") {
        const pubLink = el("a", "admin-btn-outline", "Open Public Preview");
        pubLink.href = "news9-article.html?slug=" + encodeURIComponent(article.slug);
        pubLink.target = "_blank";
        pubLink.rel = "noopener noreferrer";
        actions.appendChild(pubLink);
      }
    }

    detailModalBody.appendChild(actions);
    detailModal.hidden = false;
  }

  /* ------------------------------------------------------------------------
     Overview Recent Articles
     ------------------------------------------------------------------------ */
  function renderRecentArticles(rows) {
    if (!recentTbody) return;
    recentTbody.textContent = "";

    if (!Array.isArray(rows) || rows.length === 0) {
      const tr = el("tr");
      const td = el("td", "admin-empty-row", "No articles found in database.");
      td.colSpan = 5;
      tr.appendChild(td);
      recentTbody.appendChild(tr);
      return;
    }

    rows.slice(0, 8).forEach(function (row) {
      const tr = el("tr");

      const tdTitle = el("td");
      tdTitle.setAttribute("data-label", "Headline");
      const titleDiv = el("div", "admin-article-title");
      titleDiv.textContent = row.title || "(Untitled)";
      if (row.is_sample) {
        titleDiv.appendChild(el("span", "admin-sample-chip", "SAMPLE"));
      }
      const slugDiv = el("div", "admin-article-slug", "/" + (row.slug || ""));
      tdTitle.append(titleDiv, slugDiv);

      const tdCat = el("td");
      tdCat.setAttribute("data-label", "Category");
      tdCat.textContent =
        row.categories && row.categories.label ? row.categories.label : "—";

      const tdStatus = el("td");
      tdStatus.setAttribute("data-label", "Status");
      const st = String(row.status || "draft");
      tdStatus.appendChild(
        el("span", "admin-status-badge admin-status-badge--" + st, st.replace("_", " "))
      );

      const tdAuthor = el("td");
      tdAuthor.setAttribute("data-label", "Author");
      tdAuthor.textContent = row.author_name || "—";

      const tdDate = el("td");
      tdDate.setAttribute("data-label", "Date");
      tdDate.textContent = formatDate(row);

      tr.append(tdTitle, tdCat, tdStatus, tdAuthor, tdDate);
      recentTbody.appendChild(tr);
    });
  }

  /* ------------------------------------------------------------------------
     News Management List & Filters
     ------------------------------------------------------------------------ */
  function populateFilterDropdowns(selectedArticleCategoryId) {
    if (nmFilterCat) {
      const prev = nmFilterCat.value || "all";
      nmFilterCat.textContent = "";
      nmFilterCat.appendChild(el("option", "", "All Categories")).value = "all";
      allCategories.forEach(function (c) {
        const text = c.is_active === false ? c.label + " (Inactive)" : c.label;
        const opt = el("option", "", text);
        opt.value = String(c.id);
        nmFilterCat.appendChild(opt);
      });
      nmFilterCat.value = prev;
    }

    if (edCategory) {
      const prevEd = selectedArticleCategoryId ? String(selectedArticleCategoryId) : (edCategory.value || "");
      edCategory.textContent = "";
      edCategory.appendChild(el("option", "", "Select Category")).value = "";
      allCategories.forEach(function (c) {
        const isSelectedInactive = c.is_active === false && String(c.id) === prevEd;
        if (c.is_active !== false || isSelectedInactive) {
          const text = c.is_active === false ? c.label + " (Inactive)" : c.label;
          const opt = el("option", "", text);
          opt.value = String(c.id);
          edCategory.appendChild(opt);
        }
      });
      if (prevEd) edCategory.value = prevEd;
    }

    if (nmFilterAuthor) {
      const prevAuth = nmFilterAuthor.value || "all";
      const authors = [];
      allArticles.forEach(function (a) {
        if (a.author_name && authors.indexOf(a.author_name) === -1) {
          authors.push(a.author_name);
        }
      });
      nmFilterAuthor.textContent = "";
      nmFilterAuthor.appendChild(el("option", "", "All Authors")).value = "all";
      authors.forEach(function (name) {
        const opt = el("option", "", name);
        opt.value = name;
        nmFilterAuthor.appendChild(opt);
      });
      nmFilterAuthor.value = prevAuth;
    }
  }

  function getFilteredArticles() {
    const q = nmSearch ? nmSearch.value.trim().toLowerCase() : "";
    const catId = nmFilterCat ? nmFilterCat.value : "all";
    const status = nmFilterStatus ? nmFilterStatus.value : "all";
    const author = nmFilterAuthor ? nmFilterAuthor.value : "all";
    const dateVal = nmFilterDate ? nmFilterDate.value : "";

    return allArticles.filter(function (a) {
      if (catId !== "all" && String(a.category_id) !== catId) return false;
      if (status !== "all" && a.status !== status) return false;
      if (author !== "all" && a.author_name !== author) return false;
      if (dateVal && rowIsoDate(a) !== dateVal) return false;
      if (q) {
        const hay = [a.title, a.slug, a.author_name, a.kicker]
          .join(" ")
          .toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  function renderFilteredArticles() {
    if (!nmTbody) return;
    const rows = getFilteredArticles();
    if (nmResultCount) {
      nmResultCount.textContent =
        "Showing " + rows.length + " of " + allArticles.length + " articles";
    }

    nmTbody.textContent = "";
    if (rows.length === 0) {
      const tr = el("tr");
      const td = el("td", "admin-empty-row", "No articles match the current filters.");
      td.colSpan = 6;
      tr.appendChild(td);
      nmTbody.appendChild(tr);
      return;
    }

    rows.forEach(function (row) {
      const tr = el("tr");

      const tdTitle = el("td");
      tdTitle.setAttribute("data-label", "Headline");
      const titleDiv = el("div", "admin-article-title");
      titleDiv.textContent = row.title || "(Untitled)";
      if (row.is_sample) {
        titleDiv.appendChild(el("span", "admin-sample-chip", "DEMO"));
      }
      tdTitle.append(titleDiv, el("div", "admin-article-slug", "/" + (row.slug || "")));

      const tdCat = el("td");
      tdCat.setAttribute("data-label", "Category");
      tdCat.textContent =
        row.categories && row.categories.label ? row.categories.label : "—";

      const tdStatus = el("td");
      tdStatus.setAttribute("data-label", "Status");
      const st = String(row.status || "draft");
      tdStatus.appendChild(
        el("span", "admin-status-badge admin-status-badge--" + st, st.replace("_", " "))
      );

      const tdAuthor = el("td");
      tdAuthor.setAttribute("data-label", "Author");
      tdAuthor.textContent = row.author_name || "—";

      const tdDate = el("td");
      tdDate.setAttribute("data-label", "Date");
      tdDate.textContent = formatDate(row);

      const tdAct = el("td");
      tdAct.setAttribute("data-label", "Actions");
      const actWrap = el("div", "admin-row-actions");

      const viewBtn = el("button", "admin-mini-btn", "View");
      viewBtn.type = "button";
      viewBtn.addEventListener("click", function () {
        openDetailModal(row);
      });
      actWrap.appendChild(viewBtn);

      const editBtn = el("button", "admin-mini-btn admin-mini-btn--red", "Edit");
      editBtn.type = "button";
      if (row.is_sample) {
        editBtn.disabled = true;
        editBtn.title = "Protected DEMO / SAMPLE article cannot be edited";
      } else {
        editBtn.addEventListener("click", function () {
          openEditForm(row);
        });
      }
      actWrap.appendChild(editBtn);

      tdAct.appendChild(actWrap);
      tr.append(tdTitle, tdCat, tdStatus, tdAuthor, tdDate, tdAct);
      nmTbody.appendChild(tr);
    });
  }

  [nmSearch, nmFilterCat, nmFilterStatus, nmFilterAuthor, nmFilterDate].forEach(
    function (ctrl) {
      if (!ctrl) return;
      ctrl.addEventListener("input", renderFilteredArticles);
      ctrl.addEventListener("change", renderFilteredArticles);
    }
  );

  if (nmClearBtn) {
    nmClearBtn.addEventListener("click", function () {
      if (nmSearch) nmSearch.value = "";
      if (nmFilterCat) nmFilterCat.value = "all";
      if (nmFilterStatus) nmFilterStatus.value = "all";
      if (nmFilterAuthor) nmFilterAuthor.value = "all";
      if (nmFilterDate) nmFilterDate.value = "";
      renderFilteredArticles();
    });
  }

  /* ------------------------------------------------------------------------
     Create / Edit Article Form & Role-Aware Workflow Actions
     ------------------------------------------------------------------------ */
  function configureFormPermissions(isSampleRecord) {
    const role = currentProfile ? currentProfile.role : "";
    const isSuper = role === "super_admin";
    const isEditor = role === "editor";
    const canReview = isSuper || isEditor;

    if (edSampleWarn) edSampleWarn.hidden = !isSampleRecord;
    if (edFlagsWrap) edFlagsWrap.hidden = !canReview;
    if (edRejWrap) edRejWrap.hidden = !canReview;

    if (btnSaveDraft) btnSaveDraft.disabled = isSampleRecord;
    if (btnSubmitReview) btnSubmitReview.disabled = isSampleRecord;

    if (btnApprove) {
      btnApprove.hidden = !canReview;
      btnApprove.disabled = isSampleRecord;
    }
    if (btnReject) {
      btnReject.hidden = !canReview;
      btnReject.disabled = isSampleRecord;
    }
    if (btnPublish) {
      btnPublish.hidden = !isSuper;
      btnPublish.disabled = isSampleRecord;
    }
    if (btnArchive) {
      btnArchive.hidden = !isSuper;
      btnArchive.disabled = isSampleRecord;
    }

    // Video file upload restricted to editor / super_admin (matches Storage RLS)
    if (edVideoFileLabel) {
      edVideoFileLabel.hidden = !canReview;
      edVideoFileLabel.classList.toggle("is-disabled", isSampleRecord || !canReview);
    }
    if (edVideoInput) edVideoInput.disabled = isSampleRecord || !canReview;
    if (edImageInput) edImageInput.disabled = isSampleRecord;
    if (edCameraInput) edCameraInput.disabled = isSampleRecord;
  }

  /* ------------------------------------------------------------------------
     Phase 2B: Article Media Upload Helpers (news-images & news-videos)
     ------------------------------------------------------------------------ */
  function showMediaError(msg) {
    if (!edMediaError) return;
    edMediaError.textContent = msg;
    edMediaError.hidden = false;
  }

  function clearMediaError() {
    if (!edMediaError) return;
    edMediaError.textContent = "";
    edMediaError.hidden = true;
  }

  function setUploadProgress(visible, pct, label) {
    if (!edUploadProgress) return;
    edUploadProgress.hidden = !visible;
    if (edUploadProgressFill) {
      edUploadProgressFill.style.width = Math.max(0, Math.min(100, pct || 0)) + "%";
    }
    if (edUploadProgressText) {
      edUploadProgressText.textContent = label || ("Uploading " + (pct || 0) + "%");
    }
  }

  function sanitizeFileName(name) {
    const base = String(name || "media")
      .toLowerCase()
      .replace(/[^a-z0-9._-]+/g, "-")
      .replace(/^-+|-+$/g, "");
    return base || "file";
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
    const activeImages = getActiveMediaItems().filter(function (m) {
      return m.media_type === "image";
    });
    if (!activeImages.length) return;
    const hasPrimary = activeImages.some(function (m) { return m.is_primary; });
    if (!hasPrimary) {
      activeImages[0].is_primary = true;
    }
  }

  function renderArticleMediaGallery() {
    if (!edMediaGallery) return;
    edMediaGallery.textContent = "";
    const active = getActiveMediaItems();
    if (!active.length) {
      edMediaGallery.appendChild(
        el("p", "admin-empty-text", "No images or videos attached yet. Upload from gallery or camera above.")
      );
      return;
    }

    active.forEach(function (item, idx) {
      const card = el("div", "admin-media-item" + (item.is_primary ? " is-primary" : ""));
      const thumbWrap = el("div", "admin-media-thumb-wrap");
      const mediaUrl =
        item.publicUrl ||
        item.external_url ||
        (item.storage_bucket && item.storage_path
          ? sb.getPublicStorageUrl(item.storage_bucket, item.storage_path)
          : "");

      if (item.media_type === "video") {
        const vid = el("video", "admin-media-thumb");
        vid.src = mediaUrl;
        vid.muted = true;
        vid.playsInline = true;
        thumbWrap.appendChild(vid);
      } else {
        const img = el("img", "admin-media-thumb");
        img.src = mediaUrl || "placeholders/latest-news.svg";
        img.alt = item.alt_text || "Uploaded preview";
        thumbWrap.appendChild(img);
      }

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
      if (item.media_type === "image") {
        if (item.is_primary) {
          controls.appendChild(el("span", "admin-badge admin-badge--published", "Featured Image"));
        } else {
          const setFeatBtn = el("button", "admin-mini-btn", "Set Featured");
          setFeatBtn.type = "button";
          setFeatBtn.addEventListener("click", function () {
            currentArticleMedia.forEach(function (m) {
              if (m.media_type === "image") m.is_primary = false;
            });
            item.is_primary = true;
            renderArticleMediaGallery();
          });
          controls.appendChild(setFeatBtn);
        }
      } else {
        controls.appendChild(el("span", "admin-badge admin-badge--pending", "VIDEO"));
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
              await sb.deleteStorageObject(item.storage_bucket, item.storage_path);
            } catch (_e) {
              // Ignore best-effort cleanup failure for unsaved upload
            }
          }
        }
        ensurePrimaryImage();
        renderArticleMediaGallery();
      });
      controls.appendChild(removeBtn);

      right.append(fields, controls);
      card.append(thumbWrap, right);
      edMediaGallery.appendChild(card);
    });
  }

  async function handleImageFilesSelected(fileList) {
    clearMediaError();
    if (!sb || !currentProfile || !fileList || !fileList.length) return;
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
        currentProfile.id + "/" + Date.now() + "-" + sanitizeFileName(file.name);
      try {
        setUploadProgress(true, 0, "Uploading image " + (i + 1) + "/" + files.length + " (0%)");
        const uploaded = await sb.uploadStorageFile(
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
          external_url: null,
          publicUrl: uploaded.publicUrl,
          alt_text: defaultAlt,
          caption: "",
          credit: "NEWS9",
          duration: null,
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

  async function handleVideoFileSelected(fileList) {
    clearMediaError();
    if (!sb || !currentProfile || !fileList || !fileList.length) return;
    if (currentProfile.role !== "super_admin" && currentProfile.role !== "editor") {
      showMediaError("Only Editor or Super Admin can upload videos.");
      return;
    }

    const file = fileList[0];
    if (ALLOWED_VIDEO_TYPES.indexOf(file.type) === -1) {
      showMediaError("Unsupported video format. Please upload MP4 or WebM.");
      return;
    }
    if (file.size > MAX_VIDEO_BYTES) {
      showMediaError("Video exceeds 100 MB limit.");
      return;
    }

    const storagePath =
      currentProfile.id + "/" + Date.now() + "-" + sanitizeFileName(file.name);
    try {
      setUploadProgress(true, 0, "Uploading video (0%)");
      const uploaded = await sb.uploadStorageFile(
        "news-videos",
        storagePath,
        file,
        function (pct) {
          setUploadProgress(true, pct, "Uploading video (" + pct + "%)");
        }
      );

      if (edVideoUrl) edVideoUrl.value = uploaded.publicUrl;
      currentArticleMedia.push({
        localId: "new-" + localMediaSeq++,
        id: null,
        media_type: "video",
        storage_bucket: uploaded.bucket,
        storage_path: uploaded.path,
        external_url: uploaded.publicUrl,
        publicUrl: uploaded.publicUrl,
        alt_text: (edTitle && edTitle.value.trim()) || file.name,
        caption: "",
        credit: "NEWS9",
        duration: edVideoDuration ? edVideoDuration.value.trim() : "",
        mime_type: file.type,
        file_size_bytes: file.size,
        display_order: currentArticleMedia.length,
        is_primary: false,
        isDeleted: false,
      });
      renderArticleMediaGallery();
    } catch (err) {
      showMediaError("Video upload failed: " + ((err && err.message) || "Unknown error"));
    } finally {
      setUploadProgress(false, 0, "");
    }
  }

  if (edImageInput) {
    edImageInput.addEventListener("change", function () {
      handleImageFilesSelected(edImageInput.files);
      edImageInput.value = "";
    });
  }
  if (edCameraInput) {
    edCameraInput.addEventListener("change", function () {
      handleImageFilesSelected(edCameraInput.files);
      edCameraInput.value = "";
    });
  }
  if (edVideoInput) {
    edVideoInput.addEventListener("change", function () {
      handleVideoFileSelected(edVideoInput.files);
      edVideoInput.value = "";
    });
  }

  async function loadArticleMediaForEditor(articleId) {
    currentArticleMedia = [];
    clearMediaError();
    renderArticleMediaGallery();
    if (!sb || !articleId) return;
    try {
      const rows = await sb.restGet(
        "article_media",
        "select=id,article_id,media_type,storage_bucket,storage_path,external_url,alt_text,caption,credit,duration,mime_type,file_size_bytes,display_order,is_primary&article_id=eq." +
          encodeURIComponent(articleId) +
          "&order=display_order.asc,id.asc",
        true
      );
      if (Array.isArray(rows)) {
        currentArticleMedia = rows.map(function (r) {
          return {
            localId: "db-" + r.id,
            id: r.id,
            media_type: r.media_type,
            storage_bucket: r.storage_bucket,
            storage_path: r.storage_path,
            external_url: r.external_url,
            publicUrl:
              r.storage_bucket && r.storage_path
                ? sb.getPublicStorageUrl(r.storage_bucket, r.storage_path)
                : r.external_url || "",
            alt_text: r.alt_text || "",
            caption: r.caption || "",
            credit: r.credit || "",
            duration: r.duration || "",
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
      showMediaError("Could not load attached media: " + ((err && err.message) || ""));
    }
  }

  async function syncArticleMediaRows(articleId) {
    if (!articleId || !sb) return;

    // 1. Delete removed DB rows first (frees uq_article_media_primary if needed)
    const deleted = currentArticleMedia.filter(function (m) {
      return m.isDeleted && m.id;
    });
    for (let i = 0; i < deleted.length; i++) {
      await sb.restDelete("article_media", "id=eq." + encodeURIComponent(deleted[i].id), true);
    }

    // 2. If any existing primary changed to false, clear it BEFORE setting a new primary
    const active = getActiveMediaItems();
    for (let i = 0; i < active.length; i++) {
      const m = active[i];
      if (m.id && m.was_primary && !m.is_primary) {
        await sb.restPatch(
          "article_media",
          "id=eq." + encodeURIComponent(m.id),
          { is_primary: false },
          true
        );
      }
    }

    // 3. Patch existing rows and insert new rows
    for (let i = 0; i < active.length; i++) {
      const m = active[i];
      const rowPayload = {
        media_type: m.media_type,
        storage_bucket: m.storage_bucket || null,
        storage_path: m.storage_path || null,
        external_url: m.external_url || null,
        alt_text: m.alt_text || "",
        caption: m.caption || null,
        credit: m.credit || null,
        duration: m.duration || null,
        mime_type: m.mime_type || null,
        file_size_bytes: m.file_size_bytes || null,
        display_order: i,
        is_primary: Boolean(m.is_primary),
      };

      if (m.id) {
        await sb.restPatch(
          "article_media",
          "id=eq." + encodeURIComponent(m.id),
          rowPayload,
          true
        );
      } else {
        rowPayload.article_id = Number(articleId);
        rowPayload.uploaded_by = currentProfile.id;
        await sb.restPost("article_media", rowPayload, true);
      }
    }
  }

  /* ------------------------------------------------------------------------
     Phase 2B: Media Library View
     ------------------------------------------------------------------------ */
  function renderMediaLibrary() {
    if (!mlGrid) return;
    const q = mlSearch ? mlSearch.value.trim().toLowerCase() : "";
    const typeFilter = mlType ? mlType.value : "";

    const filtered = allMediaItems.filter(function (m) {
      if (typeFilter && m.media_type !== typeFilter) return false;
      if (q) {
        const artTitle = m.articles && m.articles.title ? m.articles.title : "";
        const hay = [artTitle, m.caption, m.alt_text, m.storage_path, m.external_url]
          .join(" ")
          .toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (mlCountBar) {
      mlCountBar.textContent = "Showing " + filtered.length + " of " + allMediaItems.length + " media items";
    }
    mlGrid.textContent = "";

    if (!filtered.length) {
      mlGrid.appendChild(el("p", "admin-empty-text", "No uploaded media items match this filter."));
      return;
    }

    filtered.forEach(function (m) {
      const card = el("article", "admin-ml-card");
      const mediaBox = el("div", "admin-ml-card__media");
      const url =
        m.storage_bucket && m.storage_path
          ? sb.getPublicStorageUrl(m.storage_bucket, m.storage_path)
          : m.external_url || "";

      if (m.media_type === "video") {
        const vid = el("video", "");
        vid.src = url;
        vid.controls = true;
        vid.preload = "metadata";
        mediaBox.appendChild(vid);
      } else {
        const img = el("img", "");
        img.src = url || "placeholders/latest-news.svg";
        img.alt = m.alt_text || "NEWS9 media";
        img.loading = "lazy";
        mediaBox.appendChild(img);
      }

      const body = el("div", "admin-ml-card__body");
      body.appendChild(
        el("h3", "admin-ml-card__title", m.caption || m.alt_text || m.storage_path || "Untitled Media")
      );
      if (m.articles && m.articles.title) {
        body.appendChild(el("div", "admin-ml-card__meta", "Article: " + m.articles.title));
      }
      body.appendChild(
        el(
          "div",
          "admin-ml-card__meta",
          (m.storage_bucket || "external") + " • " + formatBytes(m.file_size_bytes) + (m.is_primary ? " • Featured" : "")
        )
      );
      card.append(mediaBox, body);
      mlGrid.appendChild(card);
    });
  }

  async function loadMediaLibrary() {
    if (!sb || !mlGrid) return;
    mlGrid.textContent = "";
    mlGrid.appendChild(el("p", "admin-empty-text", "Loading media library..."));
    try {
      const rows = await sb.restGet(
        "article_media",
        "select=id,article_id,media_type,storage_bucket,storage_path,external_url,alt_text,caption,credit,mime_type,file_size_bytes,is_primary,created_at,articles(id,title,slug,status,is_sample)&order=created_at.desc&limit=100",
        true
      );
      allMediaItems = Array.isArray(rows) ? rows : [];
      renderMediaLibrary();
    } catch (err) {
      mlGrid.textContent = "";
      mlGrid.appendChild(
        el("p", "admin-empty-text", "Failed to load media library: " + ((err && err.message) || ""))
      );
    }
  }

  if (btnRefreshMedia) btnRefreshMedia.addEventListener("click", loadMediaLibrary);
  if (mlSearch) mlSearch.addEventListener("input", renderMediaLibrary);
  if (mlType) mlType.addEventListener("change", renderMediaLibrary);

  /* ------------------------------------------------------------------------
     Phase 2C Module 1: User, Reporter & Editor Management (Super Admin Only)
     ------------------------------------------------------------------------ */
  function showUserModalAlert(msg) {
    if (!umModalAlert) return;
    umModalAlert.textContent = msg;
    umModalAlert.hidden = false;
  }

  function clearUserModalAlert() {
    if (!umModalAlert) return;
    umModalAlert.textContent = "";
    umModalAlert.hidden = true;
  }

  function closeUserModal() {
    if (userModal) userModal.hidden = true;
  }

  function getArticleStatsByAuthor(userId) {
    const stats = { submitted: 0, published: 0, pending: 0 };
    allArticles.forEach(function (a) {
      if (a.author_id === userId) {
        stats.submitted += 1;
        if (a.status === "published") stats.published += 1;
        if (a.status === "pending_review") stats.pending += 1;
      }
    });
    return stats;
  }

  function toggleReporterFieldsVisibility() {
    if (!umReporterFields || !umRole) return;
    umReporterFields.hidden = umRole.value !== "reporter";
  }

  function openUserModal(existingUser) {
    if (!currentProfile || currentProfile.role !== "super_admin") {
      showError("Only Super Admin can create or edit users.");
      return;
    }
    clearUserModalAlert();
    if (!umUserForm || !userModal) return;
    umUserForm.reset();

    if (existingUser) {
      const rep = allReporterProfiles.find(function (r) {
        return r.user_id === existingUser.id;
      });
      const isSelf = existingUser.id === currentProfile.id;
      if (userModalTitle) userModalTitle.textContent = "Edit User / Reporter";
      if (umId) umId.value = existingUser.id;
      if (umFullName) umFullName.value = existingUser.full_name || "";
      if (umEmail) {
        umEmail.value = existingUser.email || "";
        umEmail.disabled = true;
      }
      if (umPasswordWrap) umPasswordWrap.hidden = true;
      if (umPassword) umPassword.required = false;
      if (umRole) {
        umRole.value = existingUser.role || "reporter";
        umRole.disabled = isSelf;
      }
      if (umIsActive) {
        umIsActive.checked = Boolean(existingUser.is_active);
        umIsActive.disabled = isSelf;
      }
      if (umPhone) umPhone.value = (rep && rep.phone) || "";
      if (umRegion) umRegion.value = (rep && rep.region) || "";
      if (umPressId) umPressId.value = (rep && rep.press_id) || "";
      if (umBeat) umBeat.value = (rep && rep.beat) || "";
      if (umIsVerified) umIsVerified.checked = Boolean(rep && rep.is_verified);
    } else {
      if (userModalTitle) userModalTitle.textContent = "Create New Reporter / User";
      if (umId) umId.value = "";
      if (umEmail) umEmail.disabled = false;
      if (umPasswordWrap) umPasswordWrap.hidden = false;
      if (umPassword) umPassword.required = true;
      if (umRole) {
        umRole.value = "reporter";
        umRole.disabled = false;
      }
      if (umIsActive) {
        umIsActive.checked = true;
        umIsActive.disabled = false;
      }
      if (umIsVerified) umIsVerified.checked = false;
    }

    toggleReporterFieldsVisibility();
    userModal.hidden = false;
  }

  function renderAllUsersTable() {
    if (!umAllTbody) return;
    const q = umSearch ? umSearch.value.trim().toLowerCase() : "";
    const roleFilter = umFilterRole ? umFilterRole.value : "all";
    const statusFilter = umFilterStatus ? umFilterStatus.value : "all";

    const filtered = allUsers.filter(function (u) {
      if (roleFilter !== "all" && u.role !== roleFilter) return false;
      if (statusFilter === "active" && !u.is_active) return false;
      if (statusFilter === "inactive" && u.is_active) return false;
      if (q) {
        const hay = [u.full_name, u.email, u.role].join(" ").toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (umAllCount) {
      umAllCount.textContent = "Showing " + filtered.length + " of " + allUsers.length + " users";
    }
    umAllTbody.textContent = "";

    if (!filtered.length) {
      const tr = el("tr");
      const td = el("td", "admin-empty-text", "No users match the selected filters.");
      td.colSpan = 5;
      tr.appendChild(td);
      umAllTbody.appendChild(tr);
      return;
    }

    filtered.forEach(function (u) {
      const isSelf = currentProfile && u.id === currentProfile.id;
      const tr = el("tr");

      const tdName = el("td");
      tdName.appendChild(el("strong", "", u.full_name || "(No Name)"));
      tdName.appendChild(el("span", "admin-subtext", u.email || ""));

      const tdRole = el("td");
      tdRole.appendChild(el("span", "admin-badge admin-badge--draft", formatRole(u.role)));

      const tdStatus = el("td");
      tdStatus.appendChild(
        el(
          "span",
          "admin-badge " + (u.is_active ? "admin-badge--published" : "admin-badge--rejected"),
          u.is_active ? "ACTIVE" : "INACTIVE"
        )
      );

      const tdCreated = el("td", "", formatDate({ created_at: u.created_at }));

      const tdActions = el("td");
      const actWrap = el("div", "admin-row-actions");

      const editBtn = el("button", "admin-mini-btn", "Edit");
      editBtn.type = "button";
      editBtn.addEventListener("click", function () { openUserModal(u); });
      actWrap.appendChild(editBtn);

      if (!isSelf) {
        const toggleBtn = el("button", "admin-mini-btn", u.is_active ? "Deactivate" : "Activate");
        toggleBtn.type = "button";
        toggleBtn.addEventListener("click", async function () {
          toggleBtn.disabled = true;
          try {
            await sb.restPatch(
              "user_profiles",
              "id=eq." + encodeURIComponent(u.id),
              { is_active: !u.is_active },
              true
            );
            await loadUsersModule();
            showInfo("Account " + (!u.is_active ? "activated" : "deactivated") + " for " + (u.full_name || u.email));
          } catch (err) {
            showError((err && err.message) || "Failed to update account status.");
          } finally {
            toggleBtn.disabled = false;
          }
        });
        actWrap.appendChild(toggleBtn);
      }

      tdActions.appendChild(actWrap);
      tr.append(tdName, tdRole, tdStatus, tdCreated, tdActions);
      umAllTbody.appendChild(tr);
    });
  }

  function renderReportersTable() {
    if (!umRepTbody) return;
    const q = repSearch ? repSearch.value.trim().toLowerCase() : "";
    const reporters = allUsers.filter(function (u) {
      return u.role === "reporter";
    });

    const filtered = reporters.filter(function (u) {
      if (!q) return true;
      const rep = allReporterProfiles.find(function (r) { return r.user_id === u.id; }) || {};
      const hay = [u.full_name, u.email, rep.display_name, rep.press_id, rep.region, rep.phone]
        .join(" ")
        .toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    if (umRepCount) {
      umRepCount.textContent = "Showing " + filtered.length + " of " + reporters.length + " reporters";
    }
    umRepTbody.textContent = "";

    if (!filtered.length) {
      const tr = el("tr");
      const td = el("td", "admin-empty-text", "No reporter accounts found.");
      td.colSpan = 5;
      tr.appendChild(td);
      umRepTbody.appendChild(tr);
      return;
    }

    filtered.forEach(function (u) {
      const rep = allReporterProfiles.find(function (r) { return r.user_id === u.id; }) || null;
      const stats = getArticleStatsByAuthor(u.id);
      const tr = el("tr");

      const tdRep = el("td");
      tdRep.appendChild(el("strong", "", (rep && rep.display_name) || u.full_name || u.email));
      tdRep.appendChild(
        el("span", "admin-subtext", (u.email || "") + (rep && rep.press_id ? " • Press ID: " + rep.press_id : ""))
      );

      const tdContact = el("td");
      tdContact.appendChild(el("div", "", (rep && rep.phone) || "Phone: —"));
      tdContact.appendChild(el("span", "admin-subtext", (rep && rep.region) || "Location: —"));

      const tdStats = el("td", "", stats.submitted + " / " + stats.published + " / " + stats.pending);

      const tdBadges = el("td");
      const badgeWrap = el("div", "admin-row-actions");
      badgeWrap.appendChild(
        el(
          "span",
          "admin-badge " + (rep && rep.is_verified ? "admin-badge--published" : "admin-badge--draft"),
          rep && rep.is_verified ? "VERIFIED" : "UNVERIFIED"
        )
      );
      badgeWrap.appendChild(
        el(
          "span",
          "admin-badge " + (u.is_active ? "admin-badge--approved" : "admin-badge--rejected"),
          u.is_active ? "ACTIVE" : "INACTIVE"
        )
      );
      tdBadges.appendChild(badgeWrap);

      const tdAct = el("td");
      const actWrap = el("div", "admin-row-actions");
      const editBtn = el("button", "admin-mini-btn", "Edit");
      editBtn.type = "button";
      editBtn.addEventListener("click", function () { openUserModal(u); });
      actWrap.appendChild(editBtn);

      const verifyBtn = el("button", "admin-mini-btn", rep && rep.is_verified ? "Unverify" : "Verify");
      verifyBtn.type = "button";
      verifyBtn.addEventListener("click", async function () {
        verifyBtn.disabled = true;
        try {
          if (rep && rep.id) {
            await sb.restPatch(
              "reporter_profiles",
              "id=eq." + encodeURIComponent(rep.id),
              { is_verified: !rep.is_verified },
              true
            );
          } else {
            await sb.restPost(
              "reporter_profiles",
              {
                user_id: u.id,
                display_name: u.full_name || u.email,
                is_verified: true,
              },
              true
            );
          }
          await loadUsersModule();
          showInfo("Reporter verification updated.");
        } catch (err) {
          showError((err && err.message) || "Failed to update verification.");
        } finally {
          verifyBtn.disabled = false;
        }
      });
      actWrap.appendChild(verifyBtn);

      const actBtn = el("button", "admin-mini-btn", u.is_active ? "Deactivate" : "Activate");
      actBtn.type = "button";
      actBtn.addEventListener("click", async function () {
        actBtn.disabled = true;
        try {
          await sb.restPatch(
            "user_profiles",
            "id=eq." + encodeURIComponent(u.id),
            { is_active: !u.is_active },
            true
          );
          await loadUsersModule();
        } catch (err) {
          showError((err && err.message) || "Failed to toggle reporter status.");
        } finally {
          actBtn.disabled = false;
        }
      });
      actWrap.appendChild(actBtn);

      tdAct.appendChild(actWrap);
      tr.append(tdRep, tdContact, tdStats, tdBadges, tdAct);
      umRepTbody.appendChild(tr);
    });
  }

  function renderEditorsTable() {
    if (!umEdTbody) return;
    const editors = allUsers.filter(function (u) {
      return u.role === "editor";
    });
    if (umEdCount) {
      umEdCount.textContent = editors.length + " editor account(s)";
    }
    umEdTbody.textContent = "";

    if (!editors.length) {
      const tr = el("tr");
      const td = el("td", "admin-empty-text", "No editor accounts found.");
      td.colSpan = 4;
      tr.appendChild(td);
      umEdTbody.appendChild(tr);
      return;
    }

    editors.forEach(function (u) {
      const tr = el("tr");
      const tdName = el("td");
      tdName.appendChild(el("strong", "", u.full_name || "(No Name)"));
      tdName.appendChild(el("span", "admin-subtext", u.email || ""));

      const tdStatus = el("td");
      tdStatus.appendChild(
        el(
          "span",
          "admin-badge " + (u.is_active ? "admin-badge--published" : "admin-badge--rejected"),
          u.is_active ? "ACTIVE" : "INACTIVE"
        )
      );

      const tdCreated = el("td", "", formatDate({ created_at: u.created_at }));

      const tdAct = el("td");
      const actWrap = el("div", "admin-row-actions");
      const editBtn = el("button", "admin-mini-btn", "Edit");
      editBtn.type = "button";
      editBtn.addEventListener("click", function () { openUserModal(u); });
      const toggleBtn = el("button", "admin-mini-btn", u.is_active ? "Deactivate" : "Activate");
      toggleBtn.type = "button";
      toggleBtn.addEventListener("click", async function () {
        toggleBtn.disabled = true;
        try {
          await sb.restPatch(
            "user_profiles",
            "id=eq." + encodeURIComponent(u.id),
            { is_active: !u.is_active },
            true
          );
          await loadUsersModule();
        } catch (err) {
          showError((err && err.message) || "Failed to update editor status.");
        } finally {
          toggleBtn.disabled = false;
        }
      });
      actWrap.append(editBtn, toggleBtn);
      tdAct.appendChild(actWrap);

      tr.append(tdName, tdStatus, tdCreated, tdAct);
      umEdTbody.appendChild(tr);
    });
  }

  async function loadUsersModule() {
    if (!sb || !currentProfile || currentProfile.role !== "super_admin") return;
    try {
      const results = await Promise.all([
        sb.restGet(
          "user_profiles",
          "select=id,full_name,email,role,is_active,created_at,updated_at&order=created_at.desc",
          true
        ),
        sb.restGet(
          "reporter_profiles",
          "select=id,user_id,display_name,beat,region,bio,phone,press_id,is_verified,created_at&order=created_at.desc",
          true
        ),
      ]);
      allUsers = Array.isArray(results[0]) ? results[0] : [];
      allReporterProfiles = Array.isArray(results[1]) ? results[1] : [];

      const repCount = allUsers.filter(function (u) { return u.role === "reporter"; }).length;
      if (navCountReporters) navCountReporters.textContent = String(repCount);
      if (statReporters) statReporters.textContent = String(repCount);

      renderAllUsersTable();
      renderReportersTable();
      renderEditorsTable();
    } catch (err) {
      showError("Failed to load users: " + ((err && err.message) || "Permission denied"));
    }
  }

  if (umUserForm) {
    umUserForm.addEventListener("submit", async function (evt) {
      evt.preventDefault();
      clearUserModalAlert();
      if (!sb || !currentProfile || currentProfile.role !== "super_admin") return;

      const existingId = umId ? umId.value.trim() : "";
      const fullName = umFullName ? umFullName.value.trim() : "";
      const email = umEmail ? umEmail.value.trim().toLowerCase() : "";
      const password = umPassword ? umPassword.value : "";
      const role = umRole ? umRole.value : "reporter";
      const isActive = umIsActive ? umIsActive.checked : true;
      const phone = umPhone ? umPhone.value.trim() : "";
      const region = umRegion ? umRegion.value.trim() : "";
      const pressId = umPressId ? umPressId.value.trim() : "";
      const beat = umBeat ? umBeat.value.trim() : "";
      const isVerified = umIsVerified ? umIsVerified.checked : false;

      if (!fullName || !email) {
        showUserModalAlert("Full Name and Email are required.");
        return;
      }
      if (!existingId && (!password || password.length < 8)) {
        showUserModalAlert("Initial password must be at least 8 characters.");
        return;
      }

      if (umSaveBtn) {
        umSaveBtn.disabled = true;
        umSaveBtn.textContent = "Saving...";
      }

      try {
        let targetUserId = existingId;
        if (!targetUserId) {
          // Safe isolated Auth signup (publishableKey only; admin session unchanged)
          const signupRes = await sb.signUpUserIsolated(email, password, fullName);
          if (umPassword) umPassword.value = "";
          targetUserId =
            (signupRes && signupRes.user && signupRes.user.id) ||
            (signupRes && signupRes.id) ||
            "";
          if (!targetUserId) {
            const lookup = await sb.restGet(
              "user_profiles",
              "select=id&email=eq." + encodeURIComponent(email) + "&limit=1",
              true
            );
            if (Array.isArray(lookup) && lookup[0] && lookup[0].id) {
              targetUserId = lookup[0].id;
            }
          }
          if (!targetUserId) {
            throw new Error(
              "Auth user created, but email confirmation or user lookup is pending. Check Supabase Auth settings or deploy admin-create-user Edge Function."
            );
          }
        }

        // Update user_profiles (protect self from deactivation/role change)
        const profilePatch = { full_name: fullName };
        if (targetUserId !== currentProfile.id) {
          profilePatch.role = role;
          profilePatch.is_active = isActive;
        }
        await sb.restPatch(
          "user_profiles",
          "id=eq." + encodeURIComponent(targetUserId),
          profilePatch,
          true
        );

        // Create/update reporter_profiles when role === 'reporter'
        if (role === "reporter") {
          const existingRep = allReporterProfiles.find(function (r) {
            return r.user_id === targetUserId;
          });
          const repPayload = {
            display_name: fullName,
            phone: phone || null,
            region: region || null,
            press_id: pressId || null,
            beat: beat || null,
            is_verified: isVerified,
          };
          if (existingRep && existingRep.id) {
            await sb.restPatch(
              "reporter_profiles",
              "id=eq." + encodeURIComponent(existingRep.id),
              repPayload,
              true
            );
          } else {
            repPayload.user_id = targetUserId;
            await sb.restPost("reporter_profiles", repPayload, true);
          }
        }

        closeUserModal();
        await loadUsersModule();
        showInfo(
          existingId
            ? "User profile updated."
            : "User account created and configured. Share login credentials securely."
        );
      } catch (err) {
        showUserModalAlert((err && err.message) || "Failed to save user.");
      } finally {
        if (umSaveBtn) {
          umSaveBtn.disabled = false;
          umSaveBtn.textContent = "Save User";
        }
      }
    });
  }

  document.querySelectorAll("[data-um-tab]").forEach(function (tabBtn) {
    tabBtn.addEventListener("click", function () {
      const tab = tabBtn.getAttribute("data-um-tab");
      document.querySelectorAll("[data-um-tab]").forEach(function (b) {
        const active = b === tabBtn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      if (umPanelAll) umPanelAll.hidden = tab !== "all";
      if (umPanelReporters) umPanelReporters.hidden = tab !== "reporters";
      if (umPanelEditors) umPanelEditors.hidden = tab !== "editors";
    });
  });

  if (umCreateBtn) umCreateBtn.addEventListener("click", function () { openUserModal(null); });
  if (umRefreshBtn) umRefreshBtn.addEventListener("click", loadUsersModule);
  if (umSearch) umSearch.addEventListener("input", renderAllUsersTable);
  if (umFilterRole) umFilterRole.addEventListener("change", renderAllUsersTable);
  if (umFilterStatus) umFilterStatus.addEventListener("change", renderAllUsersTable);
  if (repSearch) repSearch.addEventListener("input", renderReportersTable);
  if (umRole) umRole.addEventListener("change", toggleReporterFieldsVisibility);
  if (userModalClose) userModalClose.addEventListener("click", closeUserModal);
  if (umCancelBtn) umCancelBtn.addEventListener("click", closeUserModal);
  if (userModal) {
    userModal.addEventListener("click", function (e) {
      if (e.target === userModal) closeUserModal();
    });
  }

  function openCreateForm() {
    clearAlerts();
    if (!edForm) return;
    edForm.reset();
    if (edId) edId.value = "";
    slugManuallyEdited = false;
    if (edHeading) edHeading.textContent = "Create New Article";
    if (edSubheading) {
      edSubheading.textContent = "Save as Draft or Submit for Review.";
    }
    if (edAuthorName && currentProfile) {
      edAuthorName.value =
        currentProfile.full_name || currentProfile.email || "";
    }
    if (edVideoUrl) edVideoUrl.value = "";
    if (edVideoDuration) edVideoDuration.value = "";
    currentArticleMedia = [];
    clearMediaError();
    setUploadProgress(false, 0, "");
    renderArticleMediaGallery();
    configureFormPermissions(false);
    populateFilterDropdowns(null);
    setActiveNav("new-article");
    switchView("editor");
  }

  function openEditForm(article) {
    clearAlerts();
    if (!edForm || !article) return;
    if (article.is_sample) {
      showError("Protected DEMO / SAMPLE articles cannot be edited.");
      return;
    }
    if (edId) edId.value = String(article.id);
    if (edTitle) edTitle.value = article.title || "";
    if (edSlug) edSlug.value = article.slug || "";
    slugManuallyEdited = true;
    populateFilterDropdowns(article.category_id);
    if (edCategory) edCategory.value = String(article.category_id || "");
    if (edKicker) edKicker.value = article.kicker || "";
    if (edAuthorName) edAuthorName.value = article.author_name || "";
    if (edSummary) edSummary.value = article.summary || "";
    if (edContent) {
      const paras = Array.isArray(article.content) ? article.content : [];
      edContent.value = paras.join("\n\n");
    }
    if (edTags) {
      const tags = Array.isArray(article.tags) ? article.tags : [];
      edTags.value = tags.join(", ");
    }
    if (edRejReason) edRejReason.value = article.rejection_reason || "";
    if (edIsFeatured) edIsFeatured.checked = Boolean(article.is_featured);
    if (edIsLead) edIsLead.checked = Boolean(article.is_lead);
    if (edIsBreaking) edIsBreaking.checked = Boolean(article.is_breaking);
    if (edVideoUrl) edVideoUrl.value = article.video_url || "";
    if (edVideoDuration) edVideoDuration.value = article.video_duration || "";

    if (edHeading) edHeading.textContent = "Edit Article";
    if (edSubheading) {
      edSubheading.textContent =
        "Current Status: " + String(article.status || "draft").toUpperCase();
    }
    configureFormPermissions(Boolean(article.is_sample));
    setActiveNav("articles");
    switchView("editor");
    loadArticleMediaForEditor(article.id);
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

  if (quickNewBtn) quickNewBtn.addEventListener("click", openCreateForm);
  if (nmNewBtn) nmNewBtn.addEventListener("click", openCreateForm);
  if (edBackBtn) {
    edBackBtn.addEventListener("click", function () {
      clearAlerts();
      setActiveNav("articles");
      switchView("articles");
    });
  }

  async function saveArticleWithStatus(targetStatus) {
    clearAlerts();
    if (!sb || !currentProfile) return;

    const existingId = edId ? edId.value.trim() : "";
    const title = edTitle ? edTitle.value.trim() : "";
    const slug = edSlug
      ? edSlug.value.trim().toLowerCase().replace(/\s+/g, "-")
      : "";
    const categoryId = edCategory ? Number(edCategory.value) : 0;
    const kicker = edKicker ? edKicker.value.trim() : "";
    const authorName = edAuthorName
      ? edAuthorName.value.trim() || currentProfile.full_name || currentProfile.email
      : "";
    const summary = edSummary ? edSummary.value.trim() : "";
    const rawContent = edContent ? edContent.value.trim() : "";
    const contentArr = rawContent
      ? rawContent
          .split(/\n\s*\n/)
          .map(function (p) { return p.trim(); })
          .filter(Boolean)
      : [];
    const tagsArr = edTags
      ? edTags.value
          .split(",")
          .map(function (t) { return t.trim(); })
          .filter(Boolean)
      : [];

    if (!title || !slug || !categoryId || !summary || contentArr.length === 0) {
      showError(
        "Please complete Headline, Slug, Category, Summary, and Full News Content."
      );
      return;
    }

    // Frontend role guard (backend trigger + RLS also enforce this strictly)
    const role = currentProfile.role;
    if (role === "reporter" && ["draft", "pending_review"].indexOf(targetStatus) === -1) {
      showError("Reporters can only Save Draft or Submit for Review.");
      return;
    }
    if (role === "editor" && ["published", "archived"].indexOf(targetStatus) !== -1) {
      showError("Only Super Admin can Publish or Archive articles.");
      return;
    }

    const payload = {
      title: title,
      slug: slug,
      category_id: categoryId,
      author_name: authorName,
      kicker: kicker || "NEWS9",
      summary: summary,
      content: contentArr,
      tags: tagsArr,
      status: targetStatus,
      is_sample: false,
    };

    if (role === "super_admin" || role === "editor") {
      payload.is_featured = edIsFeatured ? edIsFeatured.checked : false;
      payload.is_lead = edIsLead ? edIsLead.checked : false;
      payload.is_breaking = edIsBreaking ? edIsBreaking.checked : false;
      if (targetStatus === "rejected" && edRejReason) {
        payload.rejection_reason = edRejReason.value.trim() || "Needs editorial revision";
      } else if (targetStatus !== "rejected") {
        payload.rejection_reason = null;
      }
    }

    // Phase 2B: Sync primary image & video fields onto articles row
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
      payload.image_credit = primaryImg.credit || "NEWS9";
    }

    const videoUrlVal = edVideoUrl ? edVideoUrl.value.trim() : "";
    const videoDurVal = edVideoDuration ? edVideoDuration.value.trim() : "";
    const hasVideoItem = getActiveMediaItems().some(function (m) {
      return m.media_type === "video";
    });
    payload.video_url = videoUrlVal || null;
    payload.video_duration = videoDurVal || null;
    payload.is_video = Boolean(videoUrlVal || hasVideoItem);

    const actionBtns = document.querySelectorAll(".admin-form-actions button");
    actionBtns.forEach(function (b) { b.disabled = true; });

    try {
      let savedArticleId = existingId;
      if (existingId) {
        const existing = allArticles.find(function (a) {
          return String(a.id) === existingId;
        });
        if (existing && existing.is_sample) {
          throw new Error("Protected DEMO / SAMPLE articles cannot be modified.");
        }
        await sb.restPatch(
          "articles",
          "id=eq." + encodeURIComponent(existingId),
          payload,
          true
        );
      } else {
        payload.author_id = currentProfile.id;
        const created = await sb.restPost("articles", payload, true);
        if (Array.isArray(created) && created[0] && created[0].id) {
          savedArticleId = String(created[0].id);
        }
      }

      if (savedArticleId) {
        await syncArticleMediaRows(savedArticleId);
      }

      await loadDashboardData();
      setActiveNav("articles");
      switchView("articles");
      renderFilteredArticles();
      showInfo("Article saved with status: " + targetStatus.replace("_", " "));
    } catch (err) {
      showError((err && err.message) || "Failed to save article.");
    } finally {
      actionBtns.forEach(function (b) { b.disabled = false; });
    }
  }

  document.querySelectorAll("[data-target-status]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      saveArticleWithStatus(btn.getAttribute("data-target-status"));
    });
  });

  /* ------------------------------------------------------------------------
     Load Live Dashboard Stats, Categories & Articles from Supabase
     ------------------------------------------------------------------------ */
  async function loadDashboardData() {
    if (!sb || !currentProfile) return;
    if (refreshBtn) {
      refreshBtn.disabled = true;
      refreshBtn.textContent = "Refreshing...";
    }

    const isSuper = currentProfile.role === "super_admin";

    try {
      const reporterPromise = isSuper
        ? sb.restCount("user_profiles", "select=id&role=eq.reporter", true)
        : sb.restCount("reporter_profiles", "select=id", true);

      const results = await Promise.all([
        sb.restCount("articles", "select=id", true),
        sb.restCount("articles", "select=id&status=eq.published", true),
        sb.restCount("articles", "select=id&status=eq.pending_review", true),
        sb.restCount("articles", "select=id&status=eq.draft", true),
        reporterPromise,
        sb.restGet(
          "categories",
          "select=id,slug,label,nav_key,title,intro,display_order,is_video_category,is_active,created_at&order=display_order.asc,id.asc",
          true
        ),
        sb.restGet(
          "articles",
          "select=id,legacy_id,slug,title,kicker,summary,content,date_label,author_id,author_name,image_src,image_alt,image_caption,image_credit,video_url,video_duration,is_video,status,is_featured,is_lead,is_breaking,is_sample,tags,rejection_reason,published_at,created_at,updated_at,category_id,categories(id,label,slug)&order=created_at.desc",
          true
        ),
      ]);

      const total = results[0];
      const published = results[1];
      const pending = results[2];
      const drafts = results[3];
      const reporters = results[4];
      allCategories = Array.isArray(results[5]) ? results[5] : [];
      allArticles = Array.isArray(results[6]) ? results[6] : [];

      if (statTotal) statTotal.textContent = String(total);
      if (statPublished) statPublished.textContent = String(published);
      if (statPending) statPending.textContent = String(pending);
      if (statDrafts) statDrafts.textContent = String(drafts);
      if (statReporters) statReporters.textContent = String(reporters);
      if (statReportersHint) {
        statReportersHint.textContent = isSuper
          ? "Reporter role accounts"
          : "Verified reporter profiles";
      }

      if (navCountArticles) navCountArticles.textContent = String(total);
      if (navCountPending) navCountPending.textContent = String(pending);
      if (navCountReporters) navCountReporters.textContent = String(reporters);
      if (navCountCategories) navCountCategories.textContent = String(allCategories.length);

      populateFilterDropdowns();
      renderRecentArticles(allArticles);
      renderFilteredArticles();
      if (isSuper && viewCategories && !viewCategories.hidden) {
        renderCategoriesTable();
      }
    } catch (err) {
      showError(
        "Unable to load live dashboard data from Supabase: " +
          ((err && err.message) || "Unknown error")
      );
    } finally {
      if (refreshBtn) {
        refreshBtn.disabled = false;
        refreshBtn.textContent = "Refresh Stats";
      }
    }
  }

  if (refreshBtn) refreshBtn.addEventListener("click", loadDashboardData);
  if (nmRefreshBtn) nmRefreshBtn.addEventListener("click", loadDashboardData);

  /* ------------------------------------------------------------------------
     Phase 2C Module 2: Categories Management (Super Admin Only)
     ------------------------------------------------------------------------ */
  function showCategoryModalAlert(msg) {
    if (!catModalAlert) return;
    catModalAlert.textContent = msg;
    catModalAlert.hidden = false;
  }

  function clearCategoryModalAlert() {
    if (!catModalAlert) return;
    catModalAlert.textContent = "";
    catModalAlert.hidden = true;
  }

  function closeCategoryModal() {
    if (catModal) catModal.hidden = true;
  }

  function countArticlesInCategory(categoryId) {
    return allArticles.filter(function (a) {
      return Number(a.category_id) === Number(categoryId);
    }).length;
  }

  function openCategoryModal(existingCat) {
    if (!currentProfile || currentProfile.role !== "super_admin") {
      showError("Only Super Admin can add or edit categories.");
      return;
    }
    clearCategoryModalAlert();
    if (!catForm || !catModal) return;
    catForm.reset();

    if (existingCat) {
      if (catModalTitle) catModalTitle.textContent = "Edit Category";
      if (catIdInput) catIdInput.value = String(existingCat.id);
      if (catLabelInput) catLabelInput.value = existingCat.label || "";
      if (catSlugInput) catSlugInput.value = existingCat.slug || "";
      if (catTitleInput) catTitleInput.value = existingCat.title || "";
      if (catOrderInput) catOrderInput.value = String(existingCat.display_order || 0);
      if (catIntroInput) catIntroInput.value = existingCat.intro || "";
      if (catIsActiveInput) catIsActiveInput.checked = existingCat.is_active !== false;
      if (catIsVideoInput) catIsVideoInput.checked = Boolean(existingCat.is_video_category);
    } else {
      if (catModalTitle) catModalTitle.textContent = "Add Category";
      if (catIdInput) catIdInput.value = "";
      const maxOrder = allCategories.reduce(function (mx, c) {
        return Math.max(mx, Number(c.display_order) || 0);
      }, 0);
      if (catOrderInput) catOrderInput.value = String(maxOrder + 1);
      if (catIsActiveInput) catIsActiveInput.checked = true;
      if (catIsVideoInput) catIsVideoInput.checked = false;
    }

    catModal.hidden = false;
  }

  function renderCategoriesTable() {
    if (!catTbody) return;
    const q = catSearch ? catSearch.value.trim().toLowerCase() : "";
    const statusFilter = catFilterStatus ? catFilterStatus.value : "all";

    const sorted = allCategories.slice().sort(function (a, b) {
      return (Number(a.display_order) || 0) - (Number(b.display_order) || 0) || a.id - b.id;
    });

    const filtered = sorted.filter(function (c) {
      if (statusFilter === "active" && c.is_active === false) return false;
      if (statusFilter === "inactive" && c.is_active !== false) return false;
      if (q) {
        const hay = [c.label, c.title, c.slug, c.intro].join(" ").toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (catCountBar) {
      catCountBar.textContent =
        "Showing " + filtered.length + " of " + allCategories.length + " categories";
    }
    catTbody.textContent = "";

    if (!filtered.length) {
      const tr = el("tr");
      const td = el("td", "admin-empty-text", "No categories match the current filter.");
      td.colSpan = 6;
      tr.appendChild(td);
      catTbody.appendChild(tr);
      return;
    }

    filtered.forEach(function (c, idx) {
      const tr = el("tr");
      const refCount = countArticlesInCategory(c.id);

      const tdName = el("td");
      tdName.appendChild(el("strong", "", c.label || "(Untitled)"));
      tdName.appendChild(el("span", "admin-subtext", c.title || ""));

      const tdSlug = el("td");
      tdSlug.appendChild(el("div", "", "/" + (c.slug || "")));
      tdSlug.appendChild(
        el("span", "admin-subtext", "Order: " + String(c.display_order ?? 0))
      );

      const tdDesc = el("td", "", c.intro || "—");

      const tdRefs = el("td", "", String(refCount) + " article(s)");

      const tdStatus = el("td");
      tdStatus.appendChild(
        el(
          "span",
          "admin-badge " + (c.is_active !== false ? "admin-badge--published" : "admin-badge--rejected"),
          c.is_active !== false ? "ACTIVE" : "INACTIVE"
        )
      );

      const tdAct = el("td");
      const actWrap = el("div", "admin-row-actions");

      const editBtn = el("button", "admin-mini-btn", "Edit");
      editBtn.type = "button";
      editBtn.addEventListener("click", function () { openCategoryModal(c); });
      actWrap.appendChild(editBtn);

      const toggleBtn = el(
        "button",
        "admin-mini-btn",
        c.is_active !== false ? "Deactivate" : "Activate"
      );
      toggleBtn.type = "button";
      toggleBtn.addEventListener("click", async function () {
        toggleBtn.disabled = true;
        try {
          await sb.restPatch(
            "categories",
            "id=eq." + encodeURIComponent(c.id),
            { is_active: c.is_active === false },
            true
          );
          await loadCategoriesModule();
          showInfo(
            "Category '" + c.label + "' " + (c.is_active === false ? "activated." : "deactivated.")
          );
        } catch (err) {
          showError((err && err.message) || "Failed to update category status.");
        } finally {
          toggleBtn.disabled = false;
        }
      });
      actWrap.appendChild(toggleBtn);

      if (idx > 0) {
        const upBtn = el("button", "admin-mini-btn", "↑");
        upBtn.type = "button";
        upBtn.title = "Move up in display order";
        upBtn.addEventListener("click", async function () {
          const prevCat = filtered[idx - 1];
          const ordCur = Number(c.display_order) || 0;
          const ordPrev = Number(prevCat.display_order) || 0;
          const newCur = ordPrev < ordCur ? ordPrev : Math.max(0, ordCur - 1);
          const newPrev = ordCur > ordPrev ? ordCur : ordPrev + 1;
          try {
            await Promise.all([
              sb.restPatch("categories", "id=eq." + encodeURIComponent(c.id), { display_order: newCur }, true),
              sb.restPatch("categories", "id=eq." + encodeURIComponent(prevCat.id), { display_order: newPrev }, true),
            ]);
            await loadCategoriesModule();
            showInfo("Category display order updated.");
          } catch (err) {
            showError((err && err.message) || "Failed to reorder categories.");
          }
        });
        actWrap.appendChild(upBtn);
      }

      if (idx < filtered.length - 1) {
        const downBtn = el("button", "admin-mini-btn", "↓");
        downBtn.type = "button";
        downBtn.title = "Move down in display order";
        downBtn.addEventListener("click", async function () {
          const nextCat = filtered[idx + 1];
          const ordCur = Number(c.display_order) || 0;
          const ordNext = Number(nextCat.display_order) || 0;
          const newCur = ordNext > ordCur ? ordNext : ordCur + 1;
          const newNext = ordCur < ordNext ? ordCur : Math.max(0, ordNext - 1);
          try {
            await Promise.all([
              sb.restPatch("categories", "id=eq." + encodeURIComponent(c.id), { display_order: newCur }, true),
              sb.restPatch("categories", "id=eq." + encodeURIComponent(nextCat.id), { display_order: newNext }, true),
            ]);
            await loadCategoriesModule();
            showInfo("Category display order updated.");
          } catch (err) {
            showError((err && err.message) || "Failed to reorder categories.");
          }
        });
        actWrap.appendChild(downBtn);
      }

      tdAct.appendChild(actWrap);
      tr.append(tdName, tdSlug, tdDesc, tdRefs, tdStatus, tdAct);
      catTbody.appendChild(tr);
    });
  }

  async function loadCategoriesModule() {
    if (!sb || !currentProfile || currentProfile.role !== "super_admin") return;
    try {
      const rows = await sb.restGet(
        "categories",
        "select=id,slug,label,nav_key,title,intro,display_order,is_video_category,is_active,created_at&order=display_order.asc,id.asc",
        true
      );
      allCategories = Array.isArray(rows) ? rows : [];
      if (navCountCategories) navCountCategories.textContent = String(allCategories.length);
      populateFilterDropdowns();
      renderCategoriesTable();
    } catch (err) {
      showError("Failed to load categories: " + ((err && err.message) || "Permission denied"));
    }
  }

  if (catForm) {
    catForm.addEventListener("submit", async function (evt) {
      evt.preventDefault();
      clearCategoryModalAlert();
      if (!sb || !currentProfile || currentProfile.role !== "super_admin") return;

      const existingId = catIdInput ? catIdInput.value.trim() : "";
      const label = catLabelInput ? catLabelInput.value.trim() : "";
      const slug = catSlugInput ? catSlugInput.value.trim().toLowerCase() : "";
      const title = catTitleInput ? catTitleInput.value.trim() : "";
      const orderNum = catOrderInput ? Number(catOrderInput.value) : 0;
      const intro = catIntroInput ? catIntroInput.value.trim() : "";
      const isActive = catIsActiveInput ? catIsActiveInput.checked : true;
      const isVideo = catIsVideoInput ? catIsVideoInput.checked : false;

      if (!label || !slug || !title) {
        showCategoryModalAlert("Category Name, URL Slug, and Page Title are required.");
        return;
      }
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
        showCategoryModalAlert(
          "Invalid slug. Use lowercase English letters, numbers, and hyphens only (e.g. education or tech-news)."
        );
        return;
      }
      if (!Number.isFinite(orderNum) || orderNum < 0) {
        showCategoryModalAlert("Display Order must be a non-negative number.");
        return;
      }

      const duplicate = allCategories.find(function (c) {
        return String(c.slug || "").toLowerCase() === slug && String(c.id) !== existingId;
      });
      if (duplicate) {
        showCategoryModalAlert("Duplicate slug: '" + slug + "' already exists.");
        return;
      }

      if (catSaveBtn) {
        catSaveBtn.disabled = true;
        catSaveBtn.textContent = "Saving...";
      }

      const payload = {
        label: label,
        slug: slug,
        nav_key: slug,
        title: title,
        intro: intro,
        display_order: Math.floor(orderNum),
        is_active: isActive,
        is_video_category: isVideo,
      };

      try {
        if (existingId) {
          await sb.restPatch(
            "categories",
            "id=eq." + encodeURIComponent(existingId),
            payload,
            true
          );
        } else {
          await sb.restPost("categories", payload, true);
        }
        closeCategoryModal();
        await loadCategoriesModule();
        showInfo(existingId ? "Category updated successfully." : "New category added successfully.");
      } catch (err) {
        showCategoryModalAlert((err && err.message) || "Failed to save category.");
      } finally {
        if (catSaveBtn) {
          catSaveBtn.disabled = false;
          catSaveBtn.textContent = "Save Category";
        }
      }
    });
  }

  if (catAddBtn) catAddBtn.addEventListener("click", function () { openCategoryModal(null); });
  if (catRefreshBtn) catRefreshBtn.addEventListener("click", loadCategoriesModule);
  if (catSearch) catSearch.addEventListener("input", renderCategoriesTable);
  if (catFilterStatus) catFilterStatus.addEventListener("change", renderCategoriesTable);
  if (catModalClose) catModalClose.addEventListener("click", closeCategoryModal);
  if (catCancelBtn) catCancelBtn.addEventListener("click", closeCategoryModal);
  if (catModal) {
    catModal.addEventListener("click", function (e) {
      if (e.target === catModal) closeCategoryModal();
    });
  }

  /* ------------------------------------------------------------------------
     Phase 2C Module 3: Dynamic Portrait Gallery (Super Admin Only)
     ------------------------------------------------------------------------ */
  function showPortraitModalAlert(msg) {
    if (!ptModalAlert) return;
    ptModalAlert.textContent = msg;
    ptModalAlert.hidden = false;
  }

  function clearPortraitModalAlert() {
    if (!ptModalAlert) return;
    ptModalAlert.textContent = "";
    ptModalAlert.hidden = true;
  }

  function setPortraitProgress(visible, pct, label) {
    if (!ptUploadProgress) return;
    ptUploadProgress.hidden = !visible;
    if (ptUploadProgressFill) {
      ptUploadProgressFill.style.width = Math.max(0, Math.min(100, pct || 0)) + "%";
    }
    if (ptUploadProgressText) {
      ptUploadProgressText.textContent = label || ("Uploading " + (pct || 0) + "%");
    }
  }

  function closePortraitModal() {
    if (ptModal) ptModal.hidden = true;
  }

  async function resolvePortraitPreviewUrl(imagePath) {
    const raw = String(imagePath || "").trim();
    if (!raw || !sb) return "";
    if (raw.startsWith("portraits/")) {
      return sb.getPublicStorageUrl("portraits", raw.slice("portraits/".length));
    }
    if (raw.startsWith("portraits-staging/")) {
      try {
        return await sb.createSignedStorageUrl(
          "portraits-staging",
          raw.slice("portraits-staging/".length),
          300
        );
      } catch (_e) {
        return "";
      }
    }
    return raw;
  }

  async function openPortraitModal(existingPt) {
    if (!currentProfile || currentProfile.role !== "super_admin") {
      showError("Only Super Admin can manage portraits.");
      return;
    }
    clearPortraitModalAlert();
    setPortraitProgress(false, 0, "");
    if (!ptForm || !ptModal) return;
    ptForm.reset();

    if (existingPt) {
      if (ptModalTitle) ptModalTitle.textContent = "Edit / Replace Portrait";
      if (ptIdInput) ptIdInput.value = String(existingPt.id);
      if (ptNameInput) ptNameInput.value = existingPt.name || "";
      if (ptOrderInput) ptOrderInput.value = String(existingPt.display_order || 0);
      if (ptCaptionInput) ptCaptionInput.value = existingPt.caption || "";
      if (ptAltInput) ptAltInput.value = existingPt.alt_text || "";
      if (ptIsActiveInput) ptIsActiveInput.checked = existingPt.is_active !== false;
      const previewUrl = await resolvePortraitPreviewUrl(existingPt.image_path);
      if (ptPreviewWrap && ptPreviewImg) {
        ptPreviewWrap.hidden = !previewUrl;
        if (previewUrl) ptPreviewImg.src = previewUrl;
        if (ptPreviewNote) {
          ptPreviewNote.textContent = existingPt.is_approved
            ? "Currently published. Uploading a new file moves it back to staging until re-approved."
            : "Currently in private staging (awaiting approval).";
        }
      }
    } else {
      if (ptModalTitle) ptModalTitle.textContent = "Upload Portrait to Staging";
      if (ptIdInput) ptIdInput.value = "";
      const maxOrd = allPortraits.reduce(function (mx, p) {
        return Math.max(mx, Number(p.display_order) || 0);
      }, 0);
      if (ptOrderInput) ptOrderInput.value = String(maxOrd + 1);
      if (ptIsActiveInput) ptIsActiveInput.checked = true;
      if (ptPreviewWrap) ptPreviewWrap.hidden = true;
    }

    ptModal.hidden = false;
  }

  if (ptFileInput) {
    ptFileInput.addEventListener("change", function () {
      clearPortraitModalAlert();
      const file = ptFileInput.files && ptFileInput.files[0];
      if (!file) return;
      if (ALLOWED_IMAGE_TYPES.indexOf(file.type) === -1) {
        showPortraitModalAlert("Unsupported image format. Use JPEG, PNG, or WebP.");
        ptFileInput.value = "";
        return;
      }
      if (file.size > MAX_PORTRAIT_BYTES) {
        showPortraitModalAlert("Portrait image exceeds 5 MB limit.");
        ptFileInput.value = "";
        return;
      }
      if (ptPreviewWrap && ptPreviewImg && typeof URL !== "undefined") {
        ptPreviewImg.src = URL.createObjectURL(file);
        ptPreviewWrap.hidden = false;
        if (ptPreviewNote) {
          ptPreviewNote.textContent = "Local preview (" + formatBytes(file.size) + ") — will upload to private staging.";
        }
      }
    });
  }

  async function renderPortraitsGrid() {
    if (!ptGrid) return;
    const q = ptSearch ? ptSearch.value.trim().toLowerCase() : "";
    const statusFilter = ptFilterStatus ? ptFilterStatus.value : "all";

    const sorted = allPortraits.slice().sort(function (a, b) {
      return (Number(a.display_order) || 0) - (Number(b.display_order) || 0) || a.id - b.id;
    });

    const filtered = sorted.filter(function (p) {
      if (statusFilter === "published" && !(p.is_approved && p.is_active)) return false;
      if (statusFilter === "pending" && p.is_approved) return false;
      if (statusFilter === "inactive" && p.is_active) return false;
      if (q) {
        const hay = [p.name, p.caption, p.alt_text].join(" ").toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (ptCountBar) {
      ptCountBar.textContent =
        "Showing " + filtered.length + " of " + allPortraits.length + " portraits";
    }
    ptGrid.textContent = "";

    if (!filtered.length) {
      ptGrid.appendChild(
        el("p", "admin-empty-text", "No portraits found. Click '+ Upload Portrait' to add one to staging.")
      );
      return;
    }

    for (let idx = 0; idx < filtered.length; idx++) {
      const p = filtered[idx];
      const card = el("article", "admin-ml-card");
      const mediaBox = el("div", "admin-ml-card__media admin-ml-card__media--portrait");
      const img = el("img", "");
      img.alt = p.alt_text || p.name || "NEWS9 Portrait";
      img.loading = "lazy";
      const previewUrl = await resolvePortraitPreviewUrl(p.image_path);
      img.src = previewUrl || "placeholders/latest-news.svg";
      mediaBox.appendChild(img);

      const body = el("div", "admin-ml-card__body");
      body.appendChild(el("h3", "admin-ml-card__title", p.name || "(No Name)"));
      if (p.caption) {
        body.appendChild(el("div", "admin-ml-card__meta", p.caption));
      }

      const badges = el("div", "admin-row-actions");
      badges.appendChild(
        el(
          "span",
          "admin-badge " + (p.is_approved ? "admin-badge--published" : "admin-badge--pending"),
          p.is_approved ? "APPROVED (PUBLIC)" : "STAGING (PENDING)"
        )
      );
      badges.appendChild(
        el(
          "span",
          "admin-badge " + (p.is_active ? "admin-badge--approved" : "admin-badge--rejected"),
          p.is_active ? "ACTIVE" : "INACTIVE"
        )
      );
      badges.appendChild(el("span", "admin-ml-card__meta", "Order: " + String(p.display_order ?? 0)));
      body.appendChild(badges);

      const act = el("div", "admin-row-actions");

      if (!p.is_approved) {
        const approveBtn = el("button", "admin-mini-btn", "Approve & Publish");
        approveBtn.type = "button";
        approveBtn.addEventListener("click", async function () {
          approveBtn.disabled = true;
          approveBtn.textContent = "Approving...";
          try {
            await sb.invokeEdgeFunction("approve-portrait", { portrait_id: p.id });
            await loadPortraitsModule();
            showInfo("Portrait '" + p.name + "' approved and published to public gallery.");
          } catch (err) {
            showError(
              "Edge Function approve-portrait failed: " +
                ((err && err.message) || "Deploy supabase/functions/approve-portrait first.")
            );
          } finally {
            approveBtn.disabled = false;
            approveBtn.textContent = "Approve & Publish";
          }
        });
        act.appendChild(approveBtn);
      }

      const editBtn = el("button", "admin-mini-btn", "Edit");
      editBtn.type = "button";
      editBtn.addEventListener("click", function () { openPortraitModal(p); });
      act.appendChild(editBtn);

      const toggleBtn = el("button", "admin-mini-btn", p.is_active ? "Deactivate" : "Activate");
      toggleBtn.type = "button";
      toggleBtn.addEventListener("click", async function () {
        toggleBtn.disabled = true;
        try {
          await sb.restPatch(
            "portraits",
            "id=eq." + encodeURIComponent(p.id),
            { is_active: !p.is_active },
            true
          );
          await loadPortraitsModule();
        } catch (err) {
          showError((err && err.message) || "Failed to update portrait status.");
        } finally {
          toggleBtn.disabled = false;
        }
      });
      act.appendChild(toggleBtn);

      if (idx > 0) {
        const upBtn = el("button", "admin-mini-btn", "↑");
        upBtn.type = "button";
        upBtn.addEventListener("click", async function () {
          const prev = filtered[idx - 1];
          const ordCur = Number(p.display_order) || 0;
          const ordPrev = Number(prev.display_order) || 0;
          const newCur = ordPrev < ordCur ? ordPrev : Math.max(0, ordCur - 1);
          const newPrev = ordCur > ordPrev ? ordCur : ordPrev + 1;
          await Promise.all([
            sb.restPatch("portraits", "id=eq." + encodeURIComponent(p.id), { display_order: newCur }, true),
            sb.restPatch("portraits", "id=eq." + encodeURIComponent(prev.id), { display_order: newPrev }, true),
          ]);
          await loadPortraitsModule();
        });
        act.appendChild(upBtn);
      }

      if (idx < filtered.length - 1) {
        const downBtn = el("button", "admin-mini-btn", "↓");
        downBtn.type = "button";
        downBtn.addEventListener("click", async function () {
          const nxt = filtered[idx + 1];
          const ordCur = Number(p.display_order) || 0;
          const ordNxt = Number(nxt.display_order) || 0;
          const newCur = ordNxt > ordCur ? ordNxt : ordCur + 1;
          const newNxt = ordCur < ordNxt ? ordCur : Math.max(0, ordNxt - 1);
          await Promise.all([
            sb.restPatch("portraits", "id=eq." + encodeURIComponent(p.id), { display_order: newCur }, true),
            sb.restPatch("portraits", "id=eq." + encodeURIComponent(nxt.id), { display_order: newNxt }, true),
          ]);
          await loadPortraitsModule();
        });
        act.appendChild(downBtn);
      }

      const delBtn = el("button", "admin-mini-btn", "Delete");
      delBtn.type = "button";
      delBtn.addEventListener("click", async function () {
        delBtn.disabled = true;
        try {
          await sb.restDelete("portraits", "id=eq." + encodeURIComponent(p.id), true);
          const rawPath = String(p.image_path || "");
          if (rawPath.startsWith("portraits-staging/")) {
            await sb.deleteStorageObject("portraits-staging", rawPath.slice("portraits-staging/".length)).catch(function () {});
          } else if (rawPath.startsWith("portraits/")) {
            await sb.deleteStorageObject("portraits", rawPath.slice("portraits/".length)).catch(function () {});
          }
          await loadPortraitsModule();
          showInfo("Portrait removed.");
        } catch (err) {
          showError((err && err.message) || "Failed to delete portrait.");
        } finally {
          delBtn.disabled = false;
        }
      });
      act.appendChild(delBtn);

      body.appendChild(act);
      card.append(mediaBox, body);
      ptGrid.appendChild(card);
    }
  }

  async function loadPortraitsModule() {
    if (!sb || !currentProfile || currentProfile.role !== "super_admin") return;
    try {
      const rows = await sb.restGet(
        "portraits",
        "select=id,name,caption,image_path,alt_text,display_order,is_approved,is_active,created_at&order=display_order.asc,id.asc",
        true
      );
      allPortraits = Array.isArray(rows) ? rows : [];
      if (navCountPortraits) navCountPortraits.textContent = String(allPortraits.length);
      await renderPortraitsGrid();
    } catch (err) {
      showError("Failed to load portraits: " + ((err && err.message) || "Permission denied"));
    }
  }

  if (ptForm) {
    ptForm.addEventListener("submit", async function (evt) {
      evt.preventDefault();
      clearPortraitModalAlert();
      if (!sb || !currentProfile || currentProfile.role !== "super_admin") return;

      const existingId = ptIdInput ? ptIdInput.value.trim() : "";
      const name = ptNameInput ? ptNameInput.value.trim() : "";
      const orderNum = ptOrderInput ? Number(ptOrderInput.value) : 0;
      const caption = ptCaptionInput ? ptCaptionInput.value.trim() : "";
      const altText = ptAltInput ? ptAltInput.value.trim() : "";
      const isActive = ptIsActiveInput ? ptIsActiveInput.checked : true;
      const file = ptFileInput && ptFileInput.files ? ptFileInput.files[0] : null;

      if (!name || !altText) {
        showPortraitModalAlert("Name and Alt Text are required.");
        return;
      }
      if (!existingId && !file) {
        showPortraitModalAlert("Please select a JPEG, PNG, or WebP portrait image (max 5 MB).");
        return;
      }
      if (file) {
        if (ALLOWED_IMAGE_TYPES.indexOf(file.type) === -1) {
          showPortraitModalAlert("Unsupported image type. Use JPEG, PNG, or WebP.");
          return;
        }
        if (file.size > MAX_PORTRAIT_BYTES) {
          showPortraitModalAlert("Portrait image exceeds 5 MB limit.");
          return;
        }
      }

      if (ptSaveBtn) {
        ptSaveBtn.disabled = true;
        ptSaveBtn.textContent = "Saving...";
      }

      try {
        const payload = {
          name: name,
          caption: caption,
          alt_text: altText,
          display_order: Math.max(0, Math.floor(orderNum || 0)),
          is_active: isActive,
        };

        if (file) {
          const storagePath =
            currentProfile.id + "/" + Date.now() + "-" + sanitizeFileName(file.name);
          setPortraitProgress(true, 0, "Uploading to staging (0%)");
          await sb.uploadStorageFile("portraits-staging", storagePath, file, function (pct) {
            setPortraitProgress(true, pct, "Uploading to staging (" + pct + "%)");
          });
          payload.image_path = "portraits-staging/" + storagePath;
          payload.is_approved = false;
        }

        if (existingId) {
          await sb.restPatch("portraits", "id=eq." + encodeURIComponent(existingId), payload, true);
        } else {
          payload.is_approved = false;
          payload.created_by = currentProfile.id;
          await sb.restPost("portraits", payload, true);
        }

        closePortraitModal();
        await loadPortraitsModule();
        showInfo(
          file
            ? "Portrait uploaded to private staging. Click 'Approve & Publish' to publish it."
            : "Portrait details updated."
        );
      } catch (err) {
        showPortraitModalAlert((err && err.message) || "Failed to save portrait.");
      } finally {
        setPortraitProgress(false, 0, "");
        if (ptSaveBtn) {
          ptSaveBtn.disabled = false;
          ptSaveBtn.textContent = "Save to Staging";
        }
      }
    });
  }

  if (ptAddBtn) ptAddBtn.addEventListener("click", function () { openPortraitModal(null); });
  if (ptRefreshBtn) ptRefreshBtn.addEventListener("click", loadPortraitsModule);
  if (ptSearch) ptSearch.addEventListener("input", renderPortraitsGrid);
  if (ptFilterStatus) ptFilterStatus.addEventListener("change", renderPortraitsGrid);
  if (ptModalClose) ptModalClose.addEventListener("click", closePortraitModal);
  if (ptCancelBtn) ptCancelBtn.addEventListener("click", closePortraitModal);
  if (ptModal) {
    ptModal.addEventListener("click", function (e) {
      if (e.target === ptModal) closePortraitModal();
    });
  }

  /* ------------------------------------------------------------------------
     Phase 2C Module 4: Immutable Audit Logs Viewer (Super Admin Read-Only)
     ------------------------------------------------------------------------ */
  function formatDateTimeHuman(raw) {
    if (!raw) return "—";
    try {
      return new Date(raw).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
    } catch (_e) {
      return String(raw);
    }
  }

  function summarizeAuditRow(row) {
    const newObj = row && row.new_data && typeof row.new_data === "object" ? row.new_data : null;
    const oldObj = row && row.old_data && typeof row.old_data === "object" ? row.old_data : null;
    const parts = [];
    const target = newObj || oldObj || {};
    if (target.status) parts.push("status=" + target.status);
    if (target.role) parts.push("role=" + target.role);
    if (typeof target.is_active === "boolean") parts.push("active=" + target.is_active);
    if (typeof target.is_approved === "boolean") parts.push("approved=" + target.is_approved);
    if (target.slug) parts.push("slug=" + target.slug);
    if (target.name) parts.push("name=" + target.name);
    return parts.length ? parts.join(" • ") : (row.action || "Recorded change");
  }

  function resolveActorLabel(row) {
    if (!row || !row.actor_id) return "System / Trigger";
    const user = allUsers.find(function (u) { return u.id === row.actor_id; });
    if (user && user.full_name) return user.full_name + " (" + row.actor_id.slice(0, 8) + ")";
    return row.actor_id;
  }

  function openAuditDetailModal(row) {
    if (!detailModal || !detailModalBody || !row) return;
    if (detailModalTitle) detailModalTitle.textContent = "Audit Log #" + String(row.id);
    detailModalBody.textContent = "";

    const meta = el("div", "admin-detail-meta");
    [
      ["Log ID", String(row.id)],
      ["Timestamp", formatDateTimeHuman(row.created_at)],
      ["Actor", resolveActorLabel(row)],
      ["Actor Role", row.actor_role || "—"],
      ["Action", row.action || "—"],
      ["Table", row.entity_type || "—"],
      ["Record ID", row.entity_id || "—"],
    ].forEach(function (pair) {
      const item = el("div");
      item.appendChild(el("strong", "", pair[0] + ": "));
      item.appendChild(el("span", "", pair[1]));
      meta.appendChild(item);
    });
    detailModalBody.appendChild(meta);

    if (row.old_data) {
      const hOld = el("h4", "", "Old Data (Sanitized DB Snapshot)");
      hOld.style.margin = "8px 0 4px";
      const preOld = el("pre", "admin-audit-pre", JSON.stringify(row.old_data, null, 2));
      detailModalBody.append(hOld, preOld);
    }

    if (row.new_data) {
      const hNew = el("h4", "", "New Data (Sanitized DB Snapshot)");
      hNew.style.margin = "10px 0 4px";
      const preNew = el("pre", "admin-audit-pre", JSON.stringify(row.new_data, null, 2));
      detailModalBody.append(hNew, preNew);
    }

    detailModal.hidden = false;
  }

  function renderAuditLogsTable() {
    if (!alTbody) return;
    const q = alSearch ? alSearch.value.trim().toLowerCase() : "";
    const tableFilter = alFilterTable ? alFilterTable.value : "all";
    const actionFilter = alFilterAction ? alFilterAction.value : "all";
    const fromDate = alDateFrom ? alDateFrom.value : "";
    const toDate = alDateTo ? alDateTo.value : "";

    const filtered = allAuditLogs.filter(function (row) {
      if (tableFilter !== "all" && row.entity_type !== tableFilter) return false;
      if (actionFilter !== "all" && String(row.action || "").toUpperCase() !== actionFilter) return false;
      const isoDay = row.created_at ? String(row.created_at).slice(0, 10) : "";
      if (fromDate && (!isoDay || isoDay < fromDate)) return false;
      if (toDate && (!isoDay || isoDay > toDate)) return false;
      if (q) {
        const hay = [
          row.actor_id,
          resolveActorLabel(row),
          row.actor_role,
          row.action,
          row.entity_type,
          row.entity_id,
          JSON.stringify(row.old_data || {}),
          JSON.stringify(row.new_data || {}),
        ]
          .join(" ")
          .toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / AUDIT_PAGE_SIZE));
    if (auditPage > totalPages) auditPage = totalPages;
    if (auditPage < 1) auditPage = 1;

    const start = (auditPage - 1) * AUDIT_PAGE_SIZE;
    const pageRows = filtered.slice(start, start + AUDIT_PAGE_SIZE);

    if (alCountBar) {
      alCountBar.textContent =
        "Showing " + pageRows.length + " of " + filtered.length + " matching log(s) (" + allAuditLogs.length + " loaded)";
    }
    if (alPageInfo) {
      alPageInfo.textContent = "Page " + auditPage + " of " + totalPages;
    }
    if (alPrevBtn) alPrevBtn.disabled = auditPage <= 1;
    if (alNextBtn) alNextBtn.disabled = auditPage >= totalPages;

    alTbody.textContent = "";
    if (!pageRows.length) {
      const tr = el("tr");
      const td = el("td", "admin-empty-text", "No audit records match the selected filters.");
      td.colSpan = 6;
      tr.appendChild(td);
      alTbody.appendChild(tr);
      return;
    }

    pageRows.forEach(function (row) {
      const tr = el("tr");
      tr.appendChild(el("td", "", formatDateTimeHuman(row.created_at)));

      const tdActor = el("td");
      tdActor.appendChild(el("strong", "", resolveActorLabel(row)));
      tdActor.appendChild(el("span", "admin-subtext", row.actor_role || "system"));

      const actBadge = el(
        "span",
        "admin-badge " +
          (row.action === "DELETE"
            ? "admin-badge--rejected"
            : row.action === "INSERT"
            ? "admin-badge--published"
            : "admin-badge--pending"),
        row.action || "EVENT"
      );
      const tdAction = el("td");
      tdAction.appendChild(actBadge);

      const tdEntity = el("td");
      tdEntity.appendChild(el("strong", "", row.entity_type || "—"));
      tdEntity.appendChild(el("span", "admin-subtext", "ID: " + (row.entity_id || "—")));

      const tdSummary = el("td", "", summarizeAuditRow(row));

      const tdInspect = el("td");
      const viewBtn = el("button", "admin-mini-btn", "Details");
      viewBtn.type = "button";
      viewBtn.addEventListener("click", function () { openAuditDetailModal(row); });
      tdInspect.appendChild(viewBtn);

      tr.append(tdActor, tdAction, tdEntity, tdSummary, tdInspect);
      alTbody.appendChild(tr);
    });
  }

  async function loadAuditLogsModule() {
    if (!sb || !currentProfile || currentProfile.role !== "super_admin") return;
    if (alErrorBox) alErrorBox.hidden = true;
    if (alTbody) {
      alTbody.textContent = "";
      const tr = el("tr");
      const td = el("td", "admin-empty-text", "Loading audit logs...");
      td.colSpan = 6;
      tr.appendChild(td);
      alTbody.appendChild(tr);
    }

    try {
      const promises = [
        sb.restGet(
          "audit_logs",
          "select=id,actor_id,actor_role,action,entity_type,entity_id,old_data,new_data,created_at&order=created_at.desc,id.desc&limit=300",
          true
        ),
      ];
      if (!allUsers.length) {
        promises.push(
          sb.restGet("user_profiles", "select=id,full_name,email,role&limit=200", true).catch(function () { return []; })
        );
      }
      const res = await Promise.all(promises);
      allAuditLogs = Array.isArray(res[0]) ? res[0] : [];
      if (res[1] && Array.isArray(res[1]) && res[1].length) {
        allUsers = res[1];
      }
      if (navCountAudit) navCountAudit.textContent = String(allAuditLogs.length);
      auditPage = 1;
      renderAuditLogsTable();
    } catch (err) {
      const msg = "Failed to load audit logs: " + ((err && err.message) || "Permission denied");
      if (alErrorBox) {
        alErrorBox.textContent = msg;
        alErrorBox.hidden = false;
      }
      if (alTbody) {
        alTbody.textContent = "";
        const tr = el("tr");
        const td = el("td", "admin-empty-text", msg);
        td.colSpan = 6;
        tr.appendChild(td);
        alTbody.appendChild(tr);
      }
    }
  }

  if (alRefreshBtn) alRefreshBtn.addEventListener("click", loadAuditLogsModule);
  [alSearch, alFilterTable, alFilterAction, alDateFrom, alDateTo].forEach(function (ctrl) {
    if (!ctrl) return;
    ctrl.addEventListener("input", function () {
      auditPage = 1;
      renderAuditLogsTable();
    });
    ctrl.addEventListener("change", function () {
      auditPage = 1;
      renderAuditLogsTable();
    });
  });
  if (alClearBtn) {
    alClearBtn.addEventListener("click", function () {
      if (alSearch) alSearch.value = "";
      if (alFilterTable) alFilterTable.value = "all";
      if (alFilterAction) alFilterAction.value = "all";
      if (alDateFrom) alDateFrom.value = "";
      if (alDateTo) alDateTo.value = "";
      auditPage = 1;
      renderAuditLogsTable();
    });
  }
  if (alPrevBtn) {
    alPrevBtn.addEventListener("click", function () {
      if (auditPage > 1) {
        auditPage -= 1;
        renderAuditLogsTable();
      }
    });
  }
  if (alNextBtn) {
    alNextBtn.addEventListener("click", function () {
      auditPage += 1;
      renderAuditLogsTable();
    });
  }

  /* ------------------------------------------------------------------------
     Init & Auth Guard
     ------------------------------------------------------------------------ */
  (async function init() {
    if (!sb || !sb.isConfigured()) {
      redirectToLogin("unauthenticated");
      return;
    }

    const result = await sb.verifyAdminAccess();
    if (!result.authorized) {
      redirectToLogin(result.reason);
      return;
    }

    currentProfile = result.profile;
    const isSuper = currentProfile.role === "super_admin";

    if (nameEl) {
      nameEl.textContent =
        currentProfile.full_name || currentProfile.email || "Admin";
    }
    if (emailEl) {
      emailEl.textContent = currentProfile.email || result.user.email || "";
    }
    if (badgeEl) {
      badgeEl.textContent = formatRole(currentProfile.role);
      badgeEl.classList.toggle("admin-role-badge--super", isSuper);
    }

    document.querySelectorAll('[data-super-only="true"]').forEach(function (elNode) {
      elNode.hidden = !isSuper;
    });

    if (gateWrap) gateWrap.hidden = true;
    if (adminShell) adminShell.hidden = false;
    if (logoutBtn) logoutBtn.hidden = false;
    if (sidebarToggle) sidebarToggle.hidden = false;

    await loadDashboardData();
  })();
})();
