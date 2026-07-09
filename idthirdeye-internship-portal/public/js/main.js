/* ==========================================================
   main.js
   Shared code used on every page:
   - Mobile navbar toggle
   - Toast notification helper
   - Active nav link highlighting
   ========================================================== */

// Base URL of our backend API (same server, so relative path works)
const API_BASE = "/api";

// ---------- Mobile Navbar Toggle ----------
document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });
  }

  // Highlight the active page link based on current URL
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPage) {
      link.classList.add("active");
    }
  });
});

// ---------- Toast Notification Helper ----------
// Usage: showToast("Message here", "success" | "error" | "info")
function showToast(message, type = "info") {
  let container = document.getElementById("toast-container");

  // Create the container once if it doesn't exist yet
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;

  const icons = { success: "✅", error: "⚠️", info: "ℹ️" };
  toast.innerHTML = `<span>${icons[type] || ""}</span><span>${message}</span>`;

  container.appendChild(toast);

  // Automatically remove the toast after 3 seconds
  setTimeout(() => {
    toast.remove();
  }, 3000);
}
