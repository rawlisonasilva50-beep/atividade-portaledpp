document.addEventListener("DOMContentLoaded", function () {
  const year = new Date().getFullYear();
  document.querySelectorAll("#year, .year").forEach(el => el.textContent = year);
  document.querySelectorAll(".navbar-collapse .nav-link").forEach(link => {
    link.addEventListener("click", () => {
      const menu = document.querySelector(".navbar-collapse");
      if (menu && menu.classList.contains("show") && window.bootstrap) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });
});