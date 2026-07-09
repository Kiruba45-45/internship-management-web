/* ==========================================================
   contact.js
   Handles the Contact page form:
   - Client-side validation
   - Sends data to backend via fetch()
   - Shows success message + toast notification
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("cName").value.trim();
    const email = document.getElementById("cEmail").value.trim();
    const message = document.getElementById("cMessage").value.trim();

    let isValid = true;

    if (name.length < 3) {
      setErrorState("cNameGroup", true);
      isValid = false;
    } else {
      setErrorState("cNameGroup", false);
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorState("cEmailGroup", true);
      isValid = false;
    } else {
      setErrorState("cEmailGroup", false);
    }

    if (message.length < 10) {
      setErrorState("cMessageGroup", true);
      isValid = false;
    } else {
      setErrorState("cMessageGroup", false);
    }

    if (!isValid) {
      showToast("Please fix the errors in the form.", "error");
      return;
    }

    const submitBtn = form.querySelector("button[type=submit]");
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    try {
      const response = await fetch(`${API_BASE}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message })
      });

      const result = await response.json();

      if (result.success) {
        showToast(result.message, "success");
        document.getElementById("successMessage").style.display = "block";
        form.reset();
        form.style.display = "none";
      } else {
        showToast(result.message || "Something went wrong.", "error");
      }
    } catch (error) {
      showToast("Server not reachable. Please try again later.", "error");
      console.error("Error sending contact message:", error);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message";
    }
  });
});

function setErrorState(groupId, hasError) {
  const group = document.getElementById(groupId);
  if (hasError) {
    group.classList.add("error");
  } else {
    group.classList.remove("error");
  }
}
