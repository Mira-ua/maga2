// js/auth.js

// Простий імітатор логіну
function mockLogin(username = "User") {
  localStorage.setItem("aura_user", JSON.stringify({ name: username }));
  applyAuthState();
}

function logout() {
  localStorage.removeItem("aura_user");
  applyAuthState();
}

function applyAuthState() {
  const user = JSON.parse(localStorage.getItem("aura_user") || "null");
  const logoutBtn = document.getElementById("logoutGlobal");
  if (user) {
    logoutBtn.style.display = "inline-block";
    logoutBtn.textContent = `Вийти (${user.name})`;
    logoutBtn.onclick = () => logout();
  } else {
    logoutBtn.style.display = "none";
  }
}

// При завантаженні
document.addEventListener("DOMContentLoaded", () => {
  applyAuthState();
});

// Для демонстрації: якщо хочеш — виклич mockLogin() в консолі, або додай форму логіну на сторінку.
/* ============================================
   SIMPLE AUTH SYSTEM FOR AURASKIN
   login + register + profile using localStorage
   ============================================ */

function saveUser(user) {
  localStorage.setItem("aura_user", JSON.stringify(user));
}

function getUser() {
  return JSON.parse(localStorage.getItem("aura_user"));
}

function logout() {
  localStorage.removeItem("aura_user");
  window.location.href = "account.html";
}

/* ========== LOGIN / REGISTER PAGE ========== */
document.addEventListener("DOMContentLoaded", () => {

  const loginForm = document.getElementById("loginForm");
  const registerLink = document.getElementById("register-link");

  // ===================== REGISTRATION FORM =====================
  if (registerLink) {
    registerLink.addEventListener("click", (e) => {
      e.preventDefault();

      document.querySelector(".auth-card").innerHTML = `
        <h2>📝 Реєстрація</h2>
        
        <form id="registerForm">
          <input type="text" id="regName" placeholder="Ваше ім’я" required />
          <input type="email" id="regEmail" placeholder="Email" required />
          <input type="password" id="regPass" placeholder="Пароль (мін. 6 символів)" required />
          <button type="submit" class="btn-primary">Створити акаунт</button>
        </form>

        <p class="register-text">
          Вже є акаунт?  
          <a href="account.html">Увійти</a>
        </p>
      `;

      // init registration logic
      initRegister();
    });
  }

  function initRegister() {
    const registerForm = document.getElementById("registerForm");
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("regName").value.trim();
      const email = document.getElementById("regEmail").value.trim();
      const password = document.getElementById("regPass").value.trim();

      if (password.length < 6) {
        alert("Пароль повинен містити мінімум 6 символів!");
        return;
      }

      const user = {
        name,
        email,
        password,
        regDate: new Date().toLocaleDateString(),
        orders: []
      };

      saveUser(user);
      alert("Акаунт створено! 🎉");

      window.location.href = "profile.html";
    });
  }


  // ===================== LOGIN =====================
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();
      const user = getUser();

      if (!user || user.email !== email || user.password !== password) {
        alert("Невірний email або пароль ❌");
        return;
      }

      alert("Успішний вхід! 💜");
      window.location.href = "profile.html";
    });
  }

});

