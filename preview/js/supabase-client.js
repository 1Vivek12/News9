/* ==========================================================================
   NEWS9 – THE VOICE OF TRUTH
   Lightweight Supabase Client Helper (Vanilla JS — No Build Step / No Next.js)
   --------------------------------------------------------------------------
   - Does NOT execute migrations or alter existing pages until explicitly wired.
   - Does NOT bundle or hardcode credentials.
   - Reads config from `window.NEWS9_SUPABASE_CONFIG` (if loaded).
   - Uses standard fetch() against Supabase REST API with the publishable key.
   ========================================================================== */

(function () {
  "use strict";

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

  /**
   * Read-only REST helper for future Supabase integration (Phase 2).
   * Example: NEWS9_SUPABASE.restGet("categories", "select=*&order=display_order.asc")
   */
  async function restGet(table, queryString) {
    const cfg = getConfig();
    if (!cfg) {
      throw new Error(
        "Supabase is not configured. Provide window.NEWS9_SUPABASE_CONFIG first."
      );
    }
    const qs = queryString ? "?" + queryString : "";
    const endpoint = cfg.url + "/rest/v1/" + encodeURIComponent(table) + qs;

    const response = await fetch(endpoint, {
      method: "GET",
      headers: {
        apikey: cfg.publishableKey,
        Authorization: "Bearer " + cfg.publishableKey,
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Supabase REST GET failed with status " + response.status);
    }

    return response.json();
  }

  window.NEWS9_SUPABASE = {
    isConfigured: isConfigured,
    restGet: restGet,
  };
})();
