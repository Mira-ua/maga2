// --- auth.js ---
// Зберігаємо дані користувача у LocalStorage (імітація акаунта без сервера)

// Функція для входу
function loginUser(email, password) {
  const savedUser = JSON.parse(localStorage.getItem("auraUser"));
  if (savedUser && savedUser.email === email && savedUser.password === password) {
    localStorage.setItem("loggedIn", "true");
    alert("Вхід успішний 🌸");
    window.location.href = "account.html";
  } else {
    alert("Неправильна пошта або пароль ❌");
  }
}

// Функція для реєстрації
function registerUser(name, email, password) {
  const userData = { name, email, password };
  localStorage.setItem("auraUser", JSON.stringify(userData));
  localStorage.setItem("loggedIn", "true");
  alert("Реєстрація успішна 💖");
  window.location.href = "account.html";
}

// Функція для виходу
function logoutUser() {
  localStorage.removeItem("loggedIn");
  alert("Ви вийшли з акаунта 💫");
  window.location.href = "index.html";
}

// Перевірка авторизації
function checkAuth() {
  const loggedIn = localStorage.getItem("loggedIn");
  if (loggedIn !== "true") {
    // Якщо користувач не авторизований — перекидаємо на сторінку входу
    window.location.href = "login.html";
  }
}

// Автоматичне відображення імені в акаунті
document.addEventListener("DOMContentLoaded", () => {
  const nameDisplay = document.getElementById("userName");
  const logoutBtn = document.getElementById("logoutBtn");

  const user = JSON.parse(localStorage.getItem("auraUser"));
  const loggedIn = localStorage.getItem("loggedIn");

  if (nameDisplay && user && loggedIn === "true") {
    nameDisplay.textContent = user.name;
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", logoutUser);
  }
});
