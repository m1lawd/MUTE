// ========================================
// MUTE - SIDEBAR
// ========================================

// SELECT ELEMENTS
// ========================================

const sidebar = document.querySelector(".sidebar");
const toggleButton = document.querySelector(".sidebar__toggle");

// COLLAPSE / EXPAND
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
