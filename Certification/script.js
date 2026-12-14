const themeToggle = document.querySelector("#themeToggle");
const root = document.documentElement;
const savedTheme = localStorage.getItem("vp-theme") || "dark";

root.setAttribute("data-theme", savedTheme);

function updateThemeToggleLabel(theme) {
    const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    themeToggle.setAttribute("aria-label", label);
    themeToggle.setAttribute("title", label);
}

updateThemeToggleLabel(savedTheme);

themeToggle.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", nextTheme);
    localStorage.setItem("vp-theme", nextTheme);
    updateThemeToggleLabel(nextTheme);
});
