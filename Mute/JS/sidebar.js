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
// PAGE NAVIGATION
// ========================================

pageLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    const targetPage = link.dataset.pageLink;

    // UPDATE ACTIVE NAV ITEM

    pageLinks.forEach((item) => {
      item.classList.remove("nav-item--active");
      item.removeAttribute("aria-current");
    });

    link.classList.add("nav-item--active");
    link.setAttribute("aria-current", "page");

    // HIDE ALL PAGES

    pages.forEach((page) => {
      page.classList.remove("page--active");
    });

    // SHOW SELECTED PAGE

    const selectedPage = document.querySelector(`[data-page="${targetPage}"]`);

    if (selectedPage) {
      selectedPage.classList.add("page--active");
    }
  });
});
