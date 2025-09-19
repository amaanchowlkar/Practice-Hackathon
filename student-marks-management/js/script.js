// js/script.js
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("login-form");
    const emailInput = document.getElementById("email");
    const passInput = document.getElementById("password");
    const errorEl = document.getElementById("error");
  
    // Static credentials
    const CREDENTIALS = [
      { role: "admin", email: "admin@example.com", password: "admin123", redirect: "admin-dashboard.html" },
      { role: "teacher", email: "teacher@example.com", password: "teach123", redirect: "teacher-dashboard.html" },
      { role: "student", email: "student@example.com", password: "stud123", redirect: "student-dashboard.html" }
    ];
  
    function showError(msg) {
      if (errorEl) {
        errorEl.textContent = msg;
        errorEl.style.display = "block";
      } else {
        alert(msg);
      }
    }
  
    function clearError() {
      if (errorEl) {
        errorEl.textContent = "";
        errorEl.style.display = "none";
      }
    }
  
    // ---------- LOGIN HANDLER ----------
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        clearError();
  
        const email = emailInput.value.trim().toLowerCase();
        const password = passInput.value;
  
        const found = CREDENTIALS.find(c => c.email.toLowerCase() === email && c.password === password);
  
        if (!found) {
          showError("Invalid credentials. Use test credentials.");
          return;
        }
  
        // Redirect directly without storing session
        window.location.href = found.redirect;
      });
    }
  
    // ---------- LOGOUT HANDLER ----------
    const logoutBtn = document.getElementById("logout-btn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", (e) => {
        e.preventDefault();
        // Just redirect to login page, no session storage needed
        window.location.href = "index.html";
      });
    }
  });
  