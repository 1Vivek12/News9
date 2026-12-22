/* ==========================================================================
   NEWS9 – THE VOICE OF TRUTH
   STEP 4: Accessible Navigation & Breaking News Ticker Interactions
   Zero dependencies, progressive enhancement, keyboard-friendly.
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Mobile Hamburger Menu Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("news9-menu-toggle");
  const mobileMenu = document.getElementById("news9-mobile-menu");

  function setMenuOpen(isOpen) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "नेविगेशन मेनू बंद करें" : "नेविगेशन मेनू खोलें"
    );
    if (isOpen) {
      mobileMenu.hidden = false;
    } else {
      mobileMenu.hidden = true;
    }
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      const currentlyOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!currentlyOpen);
    });

    // Close menu on Escape and return focus cleanly to the toggle button
    document.addEventListener("keydown", function (event) {
      if (
        event.key === "Escape" &&
        menuToggle.getAttribute("aria-expanded") === "true"
      ) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    // Close menu if clicking outside the navigation container
    document.addEventListener("click", function (event) {
      const navRoot = document.querySelector(".news9-nav");
      if (
        navRoot &&
        menuToggle.getAttribute("aria-expanded") === "true" &&
        !navRoot.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    // Ensure drawer resets cleanly when resizing to desktop breakpoint
    const desktopMq = window.matchMedia("(min-width: 1024px)");
    const handleViewportChange = function (e) {
      if (e.matches) {
        setMenuOpen(false);
      }
    };
    if (typeof desktopMq.addEventListener === "function") {
      desktopMq.addEventListener("change", handleViewportChange);
    } else if (typeof desktopMq.addListener === "function") {
      desktopMq.addListener(handleViewportChange);
    }
  }

  /* ------------------------------------------------------------------------
     2. Active Navigation Indicator Sync (Desktop + Mobile Drawer)
        Preview-only handler so users can test active red indicator across
        all 11 navigation items without leaving the isolated preview page.
     ------------------------------------------------------------------------ */
  const allNavLinks = document.querySelectorAll("[data-nav-key]");

  function setActiveNav(key) {
    allNavLinks.forEach(function (link) {
      const isMatch = link.getAttribute("data-nav-key") === key;
      link.classList.toggle("is-active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  allNavLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      const href = link.getAttribute("href") || "";
      // Keep preview navigation inside the isolated page
      if (href.startsWith("#")) {
        event.preventDefault();
        setActiveNav(link.getAttribute("data-nav-key"));
        if (mobileMenu && !mobileMenu.hidden) {
          setMenuOpen(false);
        }
      }
    });
  });

  /* ------------------------------------------------------------------------
     3. Breaking News Ticker Pause / Play Toggle
     ------------------------------------------------------------------------ */
  const tickerRoot = document.getElementById("news9-ticker");
  const tickerBtn = document.getElementById("news9-ticker-toggle");
  const tickerIcon = document.getElementById("news9-ticker-icon");
  const tickerLabel = document.getElementById("news9-ticker-label");
  const tickerStatus = document.getElementById("news9-ticker-status");

  if (tickerRoot && tickerBtn) {
    function setTickerPaused(paused) {
      tickerRoot.classList.toggle("is-paused", paused);
      tickerBtn.setAttribute("aria-pressed", String(paused));
      tickerBtn.setAttribute(
        "aria-label",
        paused ? "ब्रेकिंग न्यूज़ टिकर चलाएँ" : "ब्रेकिंग न्यूज़ टिकर रोकें"
      );
      if (tickerIcon) {
        tickerIcon.textContent = paused ? "▶" : "❚❚";
      }
      if (tickerLabel) {
        tickerLabel.textContent = paused ? "Play" : "Pause";
      }
      if (tickerStatus) {
        tickerStatus.textContent = paused
          ? "Ticker paused"
          : "Ticker playing";
      }
    }

    tickerBtn.addEventListener("click", function () {
      const isPaused = tickerRoot.classList.contains("is-paused");
      setTickerPaused(!isPaused);
    });
  }
})();
