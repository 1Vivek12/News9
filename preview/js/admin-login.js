/* ==========================================================================
   NEWS9 – THE VOICE OF TRUTH
   Secure Admin Login Controller (Vanilla JS)
   - Authenticates via Supabase Auth email + password.
   - Verifies public.user_profiles (role in ['super_admin', 'editor'] && is_active).
   - Rejects reporters and inactive accounts; clears session immediately.
   - Never hardcodes or stores passwords.
   ========================================================================== */

(function () {
  "use strict";

  const form = document.getElementById("admin-login-form");
  const emailInput = document.getElementById("admin-email");
  const passwordInput = document.getElementById("admin-password");
  const pwToggle = document.getElementById("admin-pw-toggle");
  const submitBtn = document.getElementById("admin-login-submit");
  const alertBox = document.getElementById("admin-login-alert");
  const infoBox = document.getElementById("admin-login-info");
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
      ? "Verifying credentials..."
      : "Sign In to Admin Dashboard";
  }

  function reasonMessage(reason) {
    switch (reason) {
      case "forbidden_role":
        return "Access denied: Reporter accounts cannot access the Admin Dashboard.";
      case "inactive":
        return "Account inactive: Please contact the Super Admin to activate your account.";
      case "no_profile":
        return "Access denied: No newsroom profile was found for this account.";
      case "profile_error":
        return "Unable to verify your newsroom profile. Please try again.";
      case "unauthenticated":
        return "Please sign in with an authorized Super Admin or Editor account.";
      default:
        return "Unauthorized access. Please sign in again.";
    }
  }

  // Handle redirect messages
  const params = new URLSearchParams(window.location.search);
  if (params.get("logged_out") === "1") {
    showInfo("You have been signed out securely.");
  } else if (params.has("reason")) {
    showError(reasonMessage(params.get("reason")));
  }

  // Show/hide password toggle
  if (pwToggle && passwordInput) {
    pwToggle.addEventListener("click", function () {
      const showing = passwordInput.type === "text";
      passwordInput.type = showing ? "password" : "text";
      pwToggle.textContent = showing ? "Show" : "Hide";
      pwToggle.setAttribute("aria-pressed", String(!showing));
      pwToggle.setAttribute("aria-label", showing ? "Show password" : "Hide password");
    });
  }

  // Check configuration & existing session on load
  (async function init() {
    if (!sb || !sb.isConfigured()) {
      showError(
        "Supabase configuration not loaded. Ensure preview/js/supabase-config.local.js is present."
      );
      if (submitBtn) submitBtn.disabled = true;
      return;
    }

    if (sb.getSession()) {
      const check = await sb.verifyAdminAccess();
      if (check.authorized) {
        window.location.replace("admin-dashboard.html");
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
        await sb.signInWithPassword(email, password);
        const check = await sb.verifyAdminAccess();
        if (!check.authorized) {
          showError(reasonMessage(check.reason));
          if (passwordInput) passwordInput.value = "";
          setBusy(false);
          return;
        }
        if (passwordInput) passwordInput.value = "";
        window.location.replace("admin-dashboard.html");
      } catch (err) {
        await sb.signOut();
        showError(
          (err && err.message) || "Sign in failed. Please check your email and password."
        );
        setBusy(false);
      }
    });
  }
})();
