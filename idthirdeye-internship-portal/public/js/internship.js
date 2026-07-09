/* ==========================================================
   internship.js
   - Fetches the list of internships from the backend API
     and renders them as cards on the page.
   - Handles the "Apply for Internship" form:
       * client-side validation
       * sends data to backend using fetch()
       * shows toast notifications
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  loadInternships();
  setupApplyForm();
});

// ---------- 1. Load internships from backend and render cards ----------
async function loadInternships() {
  const listContainer = document.getElementById("internshipList");
  const spinner = document.getElementById("loadingSpinner");

  try {
    const response = await fetch(`${API_BASE}/internships`);
    const result = await response.json();

    spinner.style.display = "none";

    if (result.success && result.data.length > 0) {
      listContainer.innerHTML = result.data
        .map(
          (item) => `
        <div class="internship-card">
          <h3>${item.title}</h3>
          <div class="meta">
            <span class="badge">⏱ ${item.duration}</span>
            <span class="badge">📍 ${item.mode}</span>
          </div>
          <p class="desc">${item.description}</p>
          <a href="#apply" class="btn btn-primary" onclick="preselectCourse('${item.title.replace(
            " Internship",
            ""
          )}')">Apply Now</a>
        </div>
      `
        )
        .join("");
    } else {
      listContainer.innerHTML = `<div class="empty-state">No internships available right now. Please check back later.</div>`;
    }
  } catch (error) {
    spinner.style.display = "none";
    listContainer.innerHTML = `<div class="empty-state">⚠️ Could not load internships. Please make sure the backend server is running.</div>`;
    console.error("Error fetching internships:", error);
  }
}

// Pre-select the course dropdown when user clicks "Apply Now" on a specific card
function preselectCourse(title) {
  const courseSelect = document.getElementById("course");
  const options = Array.from(courseSelect.options);
  const match = options.find((opt) => title.includes(opt.value) || opt.value.includes(title));
  if (match) {
    courseSelect.value = match.value;
  }
}

// ---------- 2. Handle Apply Form submission ----------
function setupApplyForm() {
  const form = document.getElementById("applyForm");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const course = document.getElementById("course").value;

    let isValid = true;

    // --- Validate Name ---
    if (name.length < 3) {
      setError("nameGroup", true);
      isValid = false;
    } else {
      setError("nameGroup", false);
    }

    // --- Validate Email ---
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("emailGroup", true);
      isValid = false;
    } else {
      setError("emailGroup", false);
    }

    // --- Validate Course ---
    if (!course) {
      setError("courseGroup", true);
      isValid = false;
    } else {
      setError("courseGroup", false);
    }

    if (!isValid) {
      showToast("Please fix the errors in the form.", "error");
      return;
    }

    // --- Send data to backend ---
    const submitBtn = form.querySelector("button[type=submit]");
    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting...";

    try {
      const response = await fetch(`${API_BASE}/apply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, course })
      });

      const result = await response.json();

      if (result.success) {
        showToast(result.message, "success");
        form.reset();
      } else {
        showToast(result.message || "Something went wrong.", "error");
      }
    } catch (error) {
      showToast("Server not reachable. Please try again later.", "error");
      console.error("Error submitting application:", error);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Submit Application";
    }
  });
}

// Helper to toggle the error state on a form group
function setError(groupId, hasError) {
  const group = document.getElementById(groupId);
  if (hasError) {
    group.classList.add("error");
  } else {
    group.classList.remove("error");
  }
}
