// js/script.js

// Активне посилання у навігації
document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll(".nav-link");
  links.forEach(a => {
    if (a.href === location.href || a.href === location.pathname.split("/").pop()) {
      a.classList.add("active");
    }
  });

  // Ініціалізація лічильника кошика
  updateCartCount();
});
