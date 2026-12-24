/* ==========================================================================
   NEWS9 – THE VOICE OF TRUTH
   Lightweight Supabase Client & Auth Helper (Vanilla JS — No Framework)
   --------------------------------------------------------------------------
   - Reads config from `window.NEWS9_SUPABASE_CONFIG` (publishable key only).
   - NEVER embeds or uses service_role keys or hardcoded passwords.
   - Stores session in sessionStorage (`news9_admin_session`) for safer
     browser-tab isolation.
   ========================================================================== */

(function () {
  "use strict";

  const SESSION_KEY = "news9_admin_session";
  const REPORTER_SESSION_KEY = "news9_reporter_session";
  const ALLOWED_ADMIN_ROLES = ["super_admin", "editor"];

  function getConfig() {
    const cfg = window.NEWS9_SUPABASE_CONFIG;
    if (!cfg || !cfg.url || !cfg.publishableKey) {
      return null;
    }
    if (
      String(cfg.url).indexOf("YOUR_PROJECT_REF") !== -1 ||
      String(cfg.publishableKey).indexOf("YOUR_SUPABASE_") !== -1
    ) {
      return null;
    }
    return {
      url: String(cfg.url).replace(/\/+$/, ""),
      publishableKey: String(cfg.publishableKey),
    };
  }

  function isConfigured() {
    return getConfig() !== null;
  }

  function getSession() {
    try {
      const raw = window.sessionStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.access_token) return null;
      return parsed;
    } catch (_e) {
      return null;
    }
  }

  function saveSession(data) {
    if (!data || !data.access_token) return;
    const expiresIn = Number(data.expires_in) || 3600;
    const payload = {
      access_token: data.access_token,
      refresh_token: data.refresh_token || "",
      expires_at: Date.now() + expiresIn * 1000,
      user: data.user || null,
    };
    window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(payload));
  }

  function clearSession() {
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch (_e) {
      // ignore storage errors
    }
  }

  async function authRequest(path, options) {
    const cfg = getConfig();
    if (!cfg) {
      throw new Error(
        "Supabase configuration missing. Ensure supabase-config.local.js is loaded."
      );
    }
    const opts = options || {};
    const headers = Object.assign(
      {
        apikey: cfg.publishableKey,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      opts.headers || {}
    );
    const response = await fetch(cfg.url + path, {
      method: opts.method || "GET",
      headers: headers,
      body: opts.body,
    });
    const text = await response.text();
    let json = null;
    try {
      json = text ? JSON.parse(text) : null;
    } catch (_e) {
      json = null;
    }
    if (!response.ok) {
      const msg =
        (json && (json.error_description || json.msg || json.message)) ||
        "Authentication request failed (" + response.status + ")";
      const err = new Error(msg);
      err.status = response.status;
      throw err;
    }
    return json;
  }

  async function signInWithPassword(email, password) {
    const data = await authRequest("/auth/v1/token?grant_type=password", {
      method: "POST",
      body: JSON.stringify({
        email: String(email || "").trim(),
        password: String(password || ""),
      }),
    });
    saveSession(data);
    return data;
  }

  async function refreshSession() {
    const session = getSession();
    if (!session || !session.refresh_token) {
      clearSession();
      return null;
    }
    try {
      const data = await authRequest("/auth/v1/token?grant_type=refresh_token", {
        method: "POST",
        body: JSON.stringify({ refresh_token: session.refresh_token }),
      });
      saveSession(data);
      return getSession();
    } catch (_e) {
      clearSession();
      return null;
    }
  }

  async function getAuthUser() {
    let session = getSession();
    if (!session) return null;

    if (session.expires_at && Date.now() > session.expires_at - 30000) {
      session = await refreshSession();
      if (!session) return null;
    }

    try {
      return await authRequest("/auth/v1/user", {
        method: "GET",
        headers: {
          Authorization: "Bearer " + session.access_token,
        },
      });
    } catch (err) {
      if (err && err.status === 401) {
        session = await refreshSession();
        if (!session) return null;
        try {
          return await authRequest("/auth/v1/user", {
            method: "GET",
            headers: {
              Authorization: "Bearer " + session.access_token,
            },
          });
        } catch (_e2) {
          clearSession();
          return null;
        }
      }
      clearSession();
      return null;
    }
  }

  async function signOut() {
    const cfg = getConfig();
    const session = getSession();
    clearSession();
    if (!cfg || !session || !session.access_token) return;
    try {
      await fetch(cfg.url + "/auth/v1/logout", {
        method: "POST",
        headers: {
          apikey: cfg.publishableKey,
          Authorization: "Bearer " + session.access_token,
        },
      });
    } catch (_e) {
      // Session already cleared locally
    }
  }

  /**
   * REST GET helper. Uses authenticated user's JWT when useAuth === true.
   */
  async function restGet(table, queryString, useAuth) {
    const cfg = getConfig();
    if (!cfg) {
      throw new Error(
        "Supabase is not configured. Provide window.NEWS9_SUPABASE_CONFIG first."
      );
    }
    let token = cfg.publishableKey;
    if (useAuth) {
      const session = getSession();
      if (!session || !session.access_token) {
        throw new Error("Authenticated session required.");
      }
      token = session.access_token;
    }
    const qs = queryString ? "?" + queryString : "";
    const endpoint = cfg.url + "/rest/v1/" + encodeURIComponent(table) + qs;

    const response = await fetch(endpoint, {
      method: "GET",
      headers: {
        apikey: cfg.publishableKey,
        Authorization: "Bearer " + token,
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      const err = new Error("Supabase REST GET failed (" + response.status + ")");
      err.status = response.status;
      throw err;
    }

    return response.json();
  }

  /**
   * Efficient exact row count via PostgREST Prefer: count=exact + Range: 0-0.
   */
  async function restCount(table, queryString, useAuth) {
    const cfg = getConfig();
    if (!cfg) {
      throw new Error("Supabase is not configured.");
    }
    let token = cfg.publishableKey;
    if (useAuth) {
      const session = getSession();
      if (!session || !session.access_token) {
        throw new Error("Authenticated session required.");
      }
      token = session.access_token;
    }
    const qs = queryString ? "?" + queryString : "";
    const endpoint = cfg.url + "/rest/v1/" + encodeURIComponent(table) + qs;

    const response = await fetch(endpoint, {
      method: "GET",
      headers: {
        apikey: cfg.publishableKey,
        Authorization: "Bearer " + token,
        Accept: "application/json",
        Prefer: "count=exact",
        Range: "0-0",
      },
    });

    if (!response.ok && response.status !== 206 && response.status !== 416) {
      const err = new Error("Supabase REST COUNT failed (" + response.status + ")");
      err.status = response.status;
      throw err;
    }

    const contentRange = response.headers.get("Content-Range") || "";
    const parts = contentRange.split("/");
    if (parts.length === 2 && /^\d+$/.test(parts[1])) {
      return Number(parts[1]);
    }
    const rows = await response.json().catch(function () { return []; });
    return Array.isArray(rows) ? rows.length : 0;
  }

  async function restWrite(method, table, queryString, payload, useAuth) {
    const cfg = getConfig();
    if (!cfg) {
      throw new Error("Supabase is not configured.");
    }
    let token = cfg.publishableKey;
    if (useAuth) {
      const session = getSession();
      if (!session || !session.access_token) {
        throw new Error("Authenticated session required.");
      }
      token = session.access_token;
    }
    const qs = queryString ? "?" + queryString : "";
    const endpoint = cfg.url + "/rest/v1/" + encodeURIComponent(table) + qs;

    const response = await fetch(endpoint, {
      method: method,
      headers: {
        apikey: cfg.publishableKey,
        Authorization: "Bearer " + token,
        "Content-Type": "application/json",
        Accept: "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify(payload),
    });

    const text = await response.text();
    let json = null;
    try {
      json = text ? JSON.parse(text) : null;
    } catch (_e) {
      json = null;
    }

    if (!response.ok) {
      const msg =
        (json && (json.message || json.details || json.hint || json.error)) ||
        "Supabase " + method + " failed (" + response.status + ")";
      const err = new Error(msg);
      err.status = response.status;
      throw err;
    }

    return json;
  }

  function restPost(table, payload, useAuth) {
    return restWrite("POST", table, "", payload, useAuth);
  }

  function restPatch(table, queryString, payload, useAuth) {
    return restWrite("PATCH", table, queryString, payload, useAuth);
  }

  async function getUserProfile(userId) {
    if (!userId) return null;
    const rows = await restGet(
      "user_profiles",
      "select=id,full_name,email,role,is_active&id=eq." +
        encodeURIComponent(userId) +
        "&limit=1",
      true
    );
    return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
  }

  /**
   * Verifies BOTH Supabase Auth session AND public.user_profiles role/is_active.
   * Rejects reporters, inactive accounts, and missing profiles.
   */
  async function verifyAdminAccess() {
    const user = await getAuthUser();
    if (!user || !user.id) {
      clearSession();
      return { authorized: false, reason: "unauthenticated" };
    }

    let profile = null;
    try {
      profile = await getUserProfile(user.id);
    } catch (_e) {
      await signOut();
      return { authorized: false, reason: "profile_error" };
    }

    if (!profile) {
      await signOut();
      return { authorized: false, reason: "no_profile" };
    }

    if (profile.is_active !== true) {
      await signOut();
      return { authorized: false, reason: "inactive" };
    }

    if (ALLOWED_ADMIN_ROLES.indexOf(profile.role) === -1) {
      await signOut();
      return { authorized: false, reason: "forbidden_role", role: profile.role };
    }

    return {
      authorized: true,
      user: user,
      profile: profile,
    };
  }

  function encodeStoragePath(storagePath) {
    return String(storagePath || "")
      .split("/")
      .filter(Boolean)
      .map(function (seg) {
        return encodeURIComponent(seg);
      })
      .join("/");
  }

  function getPublicStorageUrl(bucket, storagePath) {
    const cfg = getConfig();
    if (!cfg || !bucket || !storagePath) return "";
    return (
      cfg.url +
      "/storage/v1/object/public/" +
      encodeURIComponent(bucket) +
      "/" +
      encodeStoragePath(storagePath)
    );
  }

  async function restDelete(table, queryString, useAuth) {
    return restWrite("DELETE", table, queryString, null, useAuth !== false);
  }

  function uploadStorageFile(bucket, storagePath, file, onProgress) {
    return new Promise(function (resolve, reject) {
      const cfg = getConfig();
      const session = getSession();
      if (!cfg) {
        reject(new Error("Supabase is not configured."));
        return;
      }
      if (!session || !session.access_token) {
        reject(new Error("Authenticated session required for media upload."));
        return;
      }
      if (!bucket || !storagePath || !file) {
        reject(new Error("Missing bucket, storage path, or file."));
        return;
      }

      const encoded = encodeStoragePath(storagePath);
      const endpoint =
        cfg.url +
        "/storage/v1/object/" +
        encodeURIComponent(bucket) +
        "/" +
        encoded;

      const xhr = new XMLHttpRequest();
      xhr.open("POST", endpoint, true);
      xhr.setRequestHeader("apikey", cfg.publishableKey);
      xhr.setRequestHeader("Authorization", "Bearer " + session.access_token);
      xhr.setRequestHeader("x-upsert", "false");
      if (file.type) {
        xhr.setRequestHeader("Content-Type", file.type);
      }

      if (typeof onProgress === "function" && xhr.upload) {
        xhr.upload.onprogress = function (evt) {
          if (evt.lengthComputable && evt.total > 0) {
            const pct = Math.min(100, Math.round((evt.loaded / evt.total) * 100));
            onProgress(pct, evt.loaded, evt.total);
          }
        };
      }

      xhr.onload = function () {
        let parsed = {};
        try {
          parsed = JSON.parse(xhr.responseText || "{}");
        } catch (_e) {
          parsed = {};
        }
        if (xhr.status >= 200 && xhr.status < 300) {
          if (typeof onProgress === "function") onProgress(100, file.size, file.size);
          resolve({
            bucket: bucket,
            path: storagePath,
            publicUrl: getPublicStorageUrl(bucket, storagePath),
            key: parsed.Key || "",
          });
        } else {
          const msg =
            parsed.message ||
            parsed.error ||
            "Storage upload failed (" + xhr.status + ")";
          const err = new Error(msg);
          err.status = xhr.status;
          reject(err);
        }
      };

      xhr.onerror = function () {
        reject(new Error("Network error while uploading media to Supabase Storage."));
      };

      xhr.send(file);
    });
  }

  async function listStorageObjects(bucket, prefix, limit) {
    const cfg = getConfig();
    const session = getSession();
    if (!cfg || !session || !session.access_token) {
      throw new Error("Authenticated session required.");
    }
    const endpoint =
      cfg.url + "/storage/v1/object/list/" + encodeURIComponent(bucket);
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        apikey: cfg.publishableKey,
        Authorization: "Bearer " + session.access_token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prefix: prefix || "",
        limit: limit || 50,
        offset: 0,
        sortBy: { column: "created_at", order: "desc" },
      }),
    });
    if (!response.ok) {
      throw new Error("Storage list failed (" + response.status + ")");
    }
    return response.json();
  }

  async function deleteStorageObject(bucket, storagePath) {
    const cfg = getConfig();
    const session = getSession();
    if (!cfg || !session || !session.access_token) {
      throw new Error("Authenticated session required.");
    }
    const endpoint =
      cfg.url +
      "/storage/v1/object/" +
      encodeURIComponent(bucket) +
      "/" +
      encodeStoragePath(storagePath);
    const response = await fetch(endpoint, {
      method: "DELETE",
      headers: {
        apikey: cfg.publishableKey,
        Authorization: "Bearer " + session.access_token,
      },
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error("Storage delete failed (" + response.status + "): " + text);
    }
    return response.json();
  }

  /**
   * Creates a new Supabase Auth user via /auth/v1/signup in an isolated request
   * using ONLY the public publishableKey (does NOT alter current admin sessionStorage).
   * DB trigger `on_auth_user_created` creates an INACTIVE reporter user_profiles row.
   */
  async function signUpUserIsolated(email, password, fullName) {
    const cfg = getConfig();
    if (!cfg) {
      throw new Error("Supabase is not configured.");
    }
    const response = await fetch(cfg.url + "/auth/v1/signup", {
      method: "POST",
      headers: {
        apikey: cfg.publishableKey,
        Authorization: "Bearer " + cfg.publishableKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email,
        password: password,
        data: { full_name: fullName || "" },
      }),
    });
    const payload = await response.json().catch(function () { return {}; });
    if (!response.ok) {
      const msg =
        payload.msg ||
        payload.error_description ||
        payload.message ||
        "User signup failed (" + response.status + ")";
      throw new Error(msg);
    }
    return payload;
  }

  async function createSignedStorageUrl(bucket, storagePath, expiresInSec) {
    const cfg = getConfig();
    const session = getSession();
    if (!cfg || !session || !session.access_token) {
      throw new Error("Authenticated session required.");
    }
    const endpoint =
      cfg.url +
      "/storage/v1/object/sign/" +
      encodeURIComponent(bucket) +
      "/" +
      encodeStoragePath(storagePath);
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        apikey: cfg.publishableKey,
        Authorization: "Bearer " + session.access_token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ expiresIn: expiresInSec || 300 }),
    });
    const data = await response.json().catch(function () { return {}; });
    if (!response.ok || !data.signedURL) {
      throw new Error(data.message || data.error || "Could not generate signed preview URL.");
    }
    const signedPath = String(data.signedURL);
    if (signedPath.startsWith("http://") || signedPath.startsWith("https://")) {
      return signedPath;
    }
    return cfg.url + "/storage/v1" + (signedPath.startsWith("/") ? signedPath : "/" + signedPath);
  }

  async function invokeEdgeFunction(fnName, body) {
    const cfg = getConfig();
    const session = getSession();
    if (!cfg || !session || !session.access_token) {
      throw new Error("Authenticated session required.");
    }
    const endpoint = cfg.url + "/functions/v1/" + encodeURIComponent(fnName);
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        apikey: cfg.publishableKey,
        Authorization: "Bearer " + session.access_token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body || {}),
    });
    const data = await response.json().catch(function () { return {}; });
    if (!response.ok) {
      const msg =
        data.error ||
        data.message ||
        "Edge Function '" + fnName + "' failed (" + response.status + ").";
      const err = new Error(msg);
      err.status = response.status;
      throw err;
    }
    return data;
  }

  /* ------------------------------------------------------------------------
     Phase 3A: Isolated Reporter Session Helpers
     Uses a completely separate sessionStorage key (`news9_reporter_session`)
     so reporter login never touches `news9_admin_session`.
     ------------------------------------------------------------------------ */
  function getReporterSession() {
    try {
      const raw = window.sessionStorage.getItem(REPORTER_SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.access_token) return null;
      return parsed;
    } catch (_e) {
      return null;
    }
  }

  function saveReporterSession(data) {
    if (!data || !data.access_token) return;
    const expiresIn = Number(data.expires_in) || 3600;
    const payload = {
      access_token: data.access_token,
      refresh_token: data.refresh_token || "",
      expires_at: Date.now() + expiresIn * 1000,
      user: data.user || null,
    };
    window.sessionStorage.setItem(REPORTER_SESSION_KEY, JSON.stringify(payload));
  }

  function clearReporterSession() {
    try {
      window.sessionStorage.removeItem(REPORTER_SESSION_KEY);
    } catch (_e) {
      // Ignore storage errors
    }
  }

  async function reporterSignInWithPassword(email, password) {
    const data = await authRequest("/auth/v1/token?grant_type=password", {
      method: "POST",
      body: JSON.stringify({ email: email, password: password }),
    });
    saveReporterSession(data);
    return data;
  }

  async function reporterGetAuthUser() {
    const session = getReporterSession();
    if (!session || !session.access_token) return null;
    try {
      return await authRequest("/auth/v1/user", {
        method: "GET",
        headers: {
          Authorization: "Bearer " + session.access_token,
        },
      });
    } catch (_e) {
      clearReporterSession();
      return null;
    }
  }

  async function reporterSignOut() {
    const cfg = getConfig();
    const session = getReporterSession();
    clearReporterSession();
    if (!cfg || !session || !session.access_token) return;
    try {
      await fetch(cfg.url + "/auth/v1/logout", {
        method: "POST",
        headers: {
          apikey: cfg.publishableKey,
          Authorization: "Bearer " + session.access_token,
        },
      });
    } catch (_e) {
      // Session already cleared locally
    }
  }

  async function reporterRestGet(table, queryString) {
    const cfg = getConfig();
    const session = getReporterSession();
    if (!cfg) {
      throw new Error("Supabase is not configured.");
    }
    if (!session || !session.access_token) {
      throw new Error("Authenticated reporter session required.");
    }
    const qs = queryString ? "?" + queryString : "";
    const endpoint = cfg.url + "/rest/v1/" + encodeURIComponent(table) + qs;
    const response = await fetch(endpoint, {
      method: "GET",
      headers: {
        apikey: cfg.publishableKey,
        Authorization: "Bearer " + session.access_token,
        Accept: "application/json",
      },
    });
    if (!response.ok) {
      const err = new Error("Supabase REST GET failed (" + response.status + ")");
      err.status = response.status;
      throw err;
    }
    return response.json();
  }

  async function reporterRestWrite(method, table, queryString, bodyObj) {
    const cfg = getConfig();
    const session = getReporterSession();
    if (!cfg) {
      throw new Error("Supabase is not configured.");
    }
    if (!session || !session.access_token) {
      throw new Error("Authenticated reporter session required.");
    }
    const qs = queryString ? "?" + queryString : "";
    const endpoint = cfg.url + "/rest/v1/" + encodeURIComponent(table) + qs;
    const response = await fetch(endpoint, {
      method: method,
      headers: {
        apikey: cfg.publishableKey,
        Authorization: "Bearer " + session.access_token,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: bodyObj ? JSON.stringify(bodyObj) : undefined,
    });
    const text = await response.text();
    let parsed = null;
    try {
      parsed = text ? JSON.parse(text) : null;
    } catch (_e) {
      parsed = null;
    }
    if (!response.ok) {
      const msg =
        (parsed && (parsed.message || parsed.error_description || parsed.error || parsed.hint)) ||
        "Supabase REST " + method + " failed (" + response.status + ")";
      const err = new Error(msg);
      err.status = response.status;
      throw err;
    }
    return parsed;
  }

  async function reporterRestPost(table, bodyObj) {
    return reporterRestWrite("POST", table, "", bodyObj);
  }

  async function reporterRestPatch(table, queryString, bodyObj) {
    return reporterRestWrite("PATCH", table, queryString, bodyObj);
  }

  async function reporterRestDelete(table, queryString) {
    return reporterRestWrite("DELETE", table, queryString, null);
  }

  function reporterUploadStorageFile(bucket, storagePath, file, onProgress) {
    return new Promise(function (resolve, reject) {
      const cfg = getConfig();
      const session = getReporterSession();
      if (!cfg) {
        reject(new Error("Supabase is not configured."));
        return;
      }
      if (!session || !session.access_token) {
        reject(new Error("Authenticated reporter session required for upload."));
        return;
      }
      if (!bucket || !storagePath || !file) {
        reject(new Error("Missing bucket, storage path, or file."));
        return;
      }

      const endpoint =
        cfg.url +
        "/storage/v1/object/" +
        encodeURIComponent(bucket) +
        "/" +
        encodeStoragePath(storagePath);

      const xhr = new XMLHttpRequest();
      xhr.open("POST", endpoint, true);
      xhr.setRequestHeader("apikey", cfg.publishableKey);
      xhr.setRequestHeader("Authorization", "Bearer " + session.access_token);
      xhr.setRequestHeader("x-upsert", "false");
      if (file.type) {
        xhr.setRequestHeader("Content-Type", file.type);
      }

      if (typeof onProgress === "function" && xhr.upload) {
        xhr.upload.onprogress = function (evt) {
          if (evt.lengthComputable && evt.total > 0) {
            const pct = Math.min(100, Math.round((evt.loaded / evt.total) * 100));
            onProgress(pct, evt.loaded, evt.total);
          }
        };
      }

      xhr.onload = function () {
        let parsed = {};
        try {
          parsed = JSON.parse(xhr.responseText || "{}");
        } catch (_e) {
          parsed = {};
        }
        if (xhr.status >= 200 && xhr.status < 300) {
          if (typeof onProgress === "function") onProgress(100, file.size, file.size);
          resolve({
            bucket: bucket,
            path: storagePath,
            publicUrl: getPublicStorageUrl(bucket, storagePath),
            key: parsed.Key || "",
          });
        } else {
          const msg =
            parsed.message ||
            parsed.error ||
            "Storage upload failed (" + xhr.status + ")";
          const err = new Error(msg);
          err.status = xhr.status;
          reject(err);
        }
      };

      xhr.onerror = function () {
        reject(new Error("Network error while uploading media."));
      };

      xhr.send(file);
    });
  }

  async function reporterDeleteStorageObject(bucket, storagePath) {
    const cfg = getConfig();
    const session = getReporterSession();
    if (!cfg || !session || !session.access_token) {
      throw new Error("Authenticated reporter session required.");
    }
    const endpoint =
      cfg.url +
      "/storage/v1/object/" +
      encodeURIComponent(bucket) +
      "/" +
      encodeStoragePath(storagePath);
    const response = await fetch(endpoint, {
      method: "DELETE",
      headers: {
        apikey: cfg.publishableKey,
        Authorization: "Bearer " + session.access_token,
      },
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error("Storage delete failed (" + response.status + "): " + text);
    }
    return response.json();
  }

  /**
   * Verifies BOTH Supabase Auth session AND public.user_profiles /
   * public.reporter_profiles for Reporter Portal access.
   * Allows ONLY: role === 'reporter', is_active === true, and reporter_profiles row exists.
   * Rejects inactive, editor, super_admin, and missing-profile accounts.
   */
  async function verifyReporterAccess() {
    const user = await reporterGetAuthUser();
    if (!user || !user.id) {
      clearReporterSession();
      return { authorized: false, reason: "unauthenticated" };
    }

    let profile = null;
    try {
      const rows = await reporterRestGet(
        "user_profiles",
        "select=id,full_name,email,role,is_active&id=eq." +
          encodeURIComponent(user.id) +
          "&limit=1"
      );
      profile = Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
    } catch (_e) {
      await reporterSignOut();
      return { authorized: false, reason: "profile_error" };
    }

    if (!profile) {
      await reporterSignOut();
      return { authorized: false, reason: "no_profile" };
    }

    if (profile.role !== "reporter") {
      await reporterSignOut();
      return { authorized: false, reason: "forbidden_role", role: profile.role };
    }

    if (profile.is_active !== true) {
      await reporterSignOut();
      return { authorized: false, reason: "inactive" };
    }

    let reporterProfile = null;
    try {
      const repRows = await reporterRestGet(
        "reporter_profiles",
        "select=id,user_id,display_name,beat,region,bio,phone,press_id,social_links,is_verified,created_at,updated_at&user_id=eq." +
          encodeURIComponent(user.id) +
          "&limit=1"
      );
      reporterProfile = Array.isArray(repRows) && repRows.length > 0 ? repRows[0] : null;
    } catch (_e) {
      await reporterSignOut();
      return { authorized: false, reason: "reporter_profile_error" };
    }

    if (!reporterProfile) {
      await reporterSignOut();
      return { authorized: false, reason: "no_reporter_profile" };
    }

    return {
      authorized: true,
      user: user,
      profile: profile,
      reporterProfile: reporterProfile,
    };
  }

  window.NEWS9_SUPABASE = {
    isConfigured: isConfigured,
    getSession: getSession,
    clearSession: clearSession,
    signInWithPassword: signInWithPassword,
    signOut: signOut,
    getAuthUser: getAuthUser,
    getUserProfile: getUserProfile,
    verifyAdminAccess: verifyAdminAccess,
    restGet: restGet,
    restCount: restCount,
    restPost: restPost,
    restPatch: restPatch,
    restDelete: restDelete,
    getPublicStorageUrl: getPublicStorageUrl,
    createSignedStorageUrl: createSignedStorageUrl,
    uploadStorageFile: uploadStorageFile,
    listStorageObjects: listStorageObjects,
    deleteStorageObject: deleteStorageObject,
    signUpUserIsolated: signUpUserIsolated,
    invokeEdgeFunction: invokeEdgeFunction,
    getReporterSession: getReporterSession,
    clearReporterSession: clearReporterSession,
    reporterSignInWithPassword: reporterSignInWithPassword,
    reporterSignOut: reporterSignOut,
    reporterGetAuthUser: reporterGetAuthUser,
    verifyReporterAccess: verifyReporterAccess,
    reporterRestGet: reporterRestGet,
    reporterRestPost: reporterRestPost,
    reporterRestPatch: reporterRestPatch,
    reporterRestDelete: reporterRestDelete,
    reporterUploadStorageFile: reporterUploadStorageFile,
    reporterDeleteStorageObject: reporterDeleteStorageObject,
  };
})();
