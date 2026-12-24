/* ==========================================================================
   NEWS9 – THE VOICE OF TRUTH
   Phase 3A: Reporter Login Controller (Vanilla JS)
   - Authenticates via isolated `news9_reporter_session`.
   - Allows ONLY active accounts with role === 'reporter' and a valid
     `public.reporter_profiles` record.
   - Rejects editor, super_admin, inactive, and missing-profile accounts.
   ========================================================================== */

(function () {
  "use strict";

  const form = document.getElementById("reporter-login-form");
  const emailInput = document.getElementById("reporter-email");
  const passwordInput = document.getElementById("reporter-password");
  const pwToggle = document.getElementById("reporter-pw-toggle");
  const submitBtn = document.getElementById("reporter-login-submit");
  const alertBox = document.getElementById("reporter-login-alert");
  const infoBox = document.getElementById("reporter-login-info");
  const sb = window.NEWS9_SUPABASE;

  function showError(msg) {
    if (infoBox) infoBox.hidden = true;
    if (!alertBox) return;
    alertBox.textContent = msg;
    alertBox.hidden = false;
  }

  function showInfo(msg) {
    if (alertBox) alertBox.hidden = true;
    if (!infoBox) return;
    infoBox.textContent = msg;
    infoBox.hidden = false;
  }

  function clearMessages() {
    if (alertBox) alertBox.hidden = true;
    if (infoBox) infoBox.hidden = true;
  }

  function setBusy(busy) {
    if (!submitBtn) return;
    submitBtn.disabled = busy;
    submitBtn.textContent = busy
      ? "Verifying reporter credentials..."
      : "Sign In to Reporter Portal";
  }

  function reasonMessage(reason) {
    switch (reason) {
      case "forbidden_role":
        return "Access denied: Only Reporter accounts can enter the Reporter Portal. Use Admin Login for Editor or Super Admin access.";
      case "inactive":
        return "Account inactive: Please contact the Super Admin to activate your reporter account.";
      case "no_reporter_profile":
        return "Access denied: No reporter profile is linked to this account. Please contact the Super Admin.";
      case "no_profile":
        return "Access denied: No newsroom user profile was found for this account.";
      case "profile_error":
      case "reporter_profile_error":
        return "Unable to verify your reporter profile right now. Please try again.";
      case "unauthenticated":
        return "Please sign in with an authorized active Reporter account.";
      default:
        return "Unauthorized access. Please sign in again.";
    }
  }

  const params = new URLSearchParams(window.location.search);
  if (params.get("logged_out") === "1") {
    showInfo("You have been signed out from the Reporter Portal.");
  } else if (params.has("reason")) {
    showError(reasonMessage(params.get("reason")));
  }

  if (pwToggle && passwordInput) {
    pwToggle.addEventListener("click", function () {
      const showing = passwordInput.type === "text";
      passwordInput.type = showing ? "password" : "text";
      pwToggle.textContent = showing ? "Show" : "Hide";
      pwToggle.setAttribute("aria-pressed", String(!showing));
      pwToggle.setAttribute("aria-label", showing ? "Show password" : "Hide password");
    });
  }

  (async function init() {
    if (!sb || !sb.isConfigured()) {
      showError(
        "Supabase configuration not loaded. Ensure preview/js/supabase-config.local.js is present."
      );
      if (submitBtn) submitBtn.disabled = true;
      return;
    }

    if (sb.getReporterSession()) {
      const check = await sb.verifyReporterAccess();
      if (check.authorized) {
        window.location.replace("reporter-dashboard.html");
      }
    }
  })();

  if (form) {
    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      clearMessages();

      if (!sb || !sb.isConfigured()) {
        showError("Supabase configuration is missing.");
        return;
      }

      const email = emailInput ? emailInput.value.trim() : "";
      const password = passwordInput ? passwordInput.value : "";

      if (!email || !password) {
        showError("Please enter both your email address and password.");
        return;
      }

      setBusy(true);
      try {
        await sb.reporterSignInWithPassword(email, password);
        const check = await sb.verifyReporterAccess();
        if (!check.authorized) {
          showError(reasonMessage(check.reason));
          if (passwordInput) passwordInput.value = "";
          setBusy(false);
          return;
        }
        if (passwordInput) passwordInput.value = "";
        window.location.replace("reporter-dashboard.html");
      } catch (err) {
        await sb.reporterSignOut();
        showError(
          (err && err.message) || "Sign in failed. Please check your email and password."
        );
        setBusy(false);
      }
    });
  }
})();
