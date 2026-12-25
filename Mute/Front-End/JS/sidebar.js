// ========================================
// MUTE - SIDEBAR
// ========================================

// SELECT ELEMENTS
// ========================================

const sidebar = document.querySelector(".sidebar");
const toggleButton = document.querySelector(".sidebar__toggle");

const pageLinks = document.querySelectorAll("[data-page-link]");
const pages = document.querySelectorAll("[data-page]");

// ========================================
// COLLAPSE / EXPAND SIDEBAR
// ========================================

if (sidebar && toggleButton) {
  toggleButton.addEventListener("click", () => {
    const isCollapsed = sidebar.classList.toggle("sidebar--collapsed");

    toggleButton.setAttribute("aria-expanded", String(!isCollapsed));

    toggleButton.setAttribute(
      "aria-label",
      isCollapsed ? "Expand sidebar" : "Collapse sidebar",
    );
  });
}

// ========================================
// PAGE ROUTING
// ========================================

function getCurrentRoute() {
  const hash = window.location.hash || "#library";

  const podcastMatch = hash.match(/^#podcast\/(\d+)$/);

  if (podcastMatch) {
    return {
      page: "podcast-details",
      podcastId: podcastMatch[1],
    };
  }

  const pageName = hash.slice(1);

  if (["library", "explore"].includes(pageName)) {
    return {
      page: pageName,
    };
  }

  return {
    page: "library",
  };
}

// ========================================
// RENDER CURRENT PAGE
// ========================================

function renderRoute() {
  const route = getCurrentRoute();

  // HIDE ALL PAGES

  pages.forEach((page) => {
    page.classList.remove("page--active");
  });

  // SHOW SELECTED PAGE

  const selectedPage = document.querySelector(`[data-page="${route.page}"]`);

  if (!selectedPage) return;

  selectedPage.classList.add("page--active");

  // KEEP EXPLORE ACTIVE ON PODCAST DETAILS

  const activeNavPage =
    route.page === "podcast-details" ? "explore" : route.page;

  pageLinks.forEach((link) => {
    const isActive = link.dataset.pageLink === activeNavPage;

    link.classList.toggle("nav-item--active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  // STORE PODCAST ID

  if (route.page === "podcast-details") {
    selectedPage.dataset.podcastId = route.podcastId;
  }

  // NOTIFY OTHER SCRIPTS

  window.dispatchEvent(
    new CustomEvent("mute:routechange", {
      detail: route,
    }),
  );
}

// ========================================
// LISTEN TO URL CHANGES
// ========================================

window.addEventListener("hashchange", renderRoute);

renderRoute();
