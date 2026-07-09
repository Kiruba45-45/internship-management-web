/* ==========================================================
   admin.js
   Handles:
   - Admin login (POST /api/login)
   - Storing the returned token in localStorage
   - Fetching all applications (GET /api/applications) - protected route
   - Rendering applications table + stats
   - Deleting an application (DELETE /api/applications/:id)
   - Logout
   ========================================================== */

const TOKEN_KEY = "idthirdeye_admin_token";

document.addEventListener("DOMContentLoaded", () => {
  // If admin is already logged in (token saved), show dashboard directly
  if (localStorage.getItem(TOKEN_KEY)) {
    showDashboard();
  } else {
    showLogin();
  }

  setupLoginForm();
  setupLogout();
});

// ---------- Show / hide sections ----------
function showLogin() {
  document.getElementById("loginSection").style.display = "flex";
  document.getElementById("dashboardSection").style.display = "none";
}

function showDashboard() {
  document.getElementById("loginSection").style.display = "none";
  document.getElementById("dashboardSection").style.display = "block";
  loadApplications();
}

// ---------- Login form handling ----------
function setupLoginForm() {
  const form = document.getElementById("loginForm");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    let isValid = true;
    if (!username) {
      toggleError("userGroup", true);
      isValid = false;
    } else {
      toggleError("userGroup", false);
    }
    if (!password) {
      toggleError("passGroup", true);
      isValid = false;
    } else {
      toggleError("passGroup", false);
    }

    if (!isValid) {
      showToast("Please enter both username and password.", "error");
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      const result = await response.json();

      if (result.success) {
        localStorage.setItem(TOKEN_KEY, result.token);
        showToast("Login successful!", "success");
        showDashboard();
      } else {
        showToast(result.message || "Invalid credentials.", "error");
      }
    } catch (error) {
      showToast("Server not reachable. Please try again later.", "error");
      console.error("Login error:", error);
    }
  });
}

function toggleError(groupId, hasError) {
  const group = document.getElementById(groupId);
  if (hasError) group.classList.add("error");
  else group.classList.remove("error");
}

// ---------- Logout ----------
function setupLogout() {
  const logoutBtn = document.getElementById("logoutBtn");
  if (!logoutBtn) return;

  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem(TOKEN_KEY);
    showToast("Logged out successfully.", "info");
    showLogin();
  });
}

// ---------- Fetch & render applications ----------
async function loadApplications() {
  const spinner = document.getElementById("dashSpinner");
  const table = document.getElementById("applicationsTable");
  const tbody = document.getElementById("applicationsBody");
  const emptyState = document.getElementById("emptyState");

  spinner.style.display = "block";
  table.style.display = "none";
  emptyState.style.display = "none";

  try {
    const response = await fetch(`${API_BASE}/applications`, {
      headers: { Authorization: localStorage.getItem(TOKEN_KEY) }
    });

    // If token is invalid/expired, backend returns 401 -> send back to login
    if (response.status === 401) {
      localStorage.removeItem(TOKEN_KEY);
      showToast("Session expired. Please log in again.", "error");
      showLogin();
      return;
    }

    const result = await response.json();
    spinner.style.display = "none";

    const applications = result.data || [];
    renderStats(applications);

    if (applications.length === 0) {
      emptyState.style.display = "block";
      return;
    }

    table.style.display = "table";
    tbody.innerHTML = applications
      .map(
        (app, index) => `
      <tr>
        <td>${index + 1}</td>
        <td>${app.name}</td>
        <td>${app.email}</td>
        <td>${app.course}</td>
        <td>${app.date}</td>
        <td><button class="delete-btn" onclick="deleteApplication('${app.id}')">Delete</button></td>
      </tr>
    `
      )
      .join("");
  } catch (error) {
    spinner.style.display = "none";
    emptyState.style.display = "block";
    emptyState.textContent = "⚠️ Could not load applications. Is the server running?";
    console.error("Error loading applications:", error);
  }
}

// ---------- Render stat cards ----------
function renderStats(applications) {
  document.getElementById("totalApplications").textContent = applications.length;

  const today = new Date().toISOString().split("T")[0];
  const todayCount = applications.filter((app) => app.date === today).length;
  document.getElementById("todayApplications").textContent = todayCount;

  const uniqueCourses = new Set(applications.map((app) => app.course));
  document.getElementById("totalCourses").textContent = uniqueCourses.size;
}

// ---------- Delete an application ----------
async function deleteApplication(id) {
  const confirmDelete = confirm("Are you sure you want to delete this application?");
  if (!confirmDelete) return;

  try {
    const response = await fetch(`${API_BASE}/applications/${id}`, {
      method: "DELETE",
      headers: { Authorization: localStorage.getItem(TOKEN_KEY) }
    });

    const result = await response.json();

    if (result.success) {
      showToast("Application deleted.", "success");
      loadApplications(); // refresh table + stats
    } else {
      showToast(result.message || "Could not delete application.", "error");
    }
  } catch (error) {
    showToast("Server not reachable. Please try again later.", "error");
    console.error("Error deleting application:", error);
  }
}
