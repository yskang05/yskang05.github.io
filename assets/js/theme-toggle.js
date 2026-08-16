(() => {
  const button = document.getElementById("theme-toggle");
  if (!button) return;

  const setTheme = (theme) => {
    document.body.dataset.theme = theme;
    button.textContent = theme === "dark" ? "Light mode" : "Dark mode";
    button.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} mode`);
  };

  setTheme(localStorage.getItem("theme") || "light");
  button.addEventListener("click", () => {
    const theme = document.body.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", theme);
    setTheme(theme);
  });
})();
