document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("theme");
  const body = document.body;
  const THEME_KEY = "theme";

  // загрузка сохранённой темы
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "dark") {
    body.classList.add("dark-mode");
  }

  // переключение темы
  themeToggle.addEventListener("click", () => {
    const isDark = body.classList.toggle("dark-mode");
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  });
});