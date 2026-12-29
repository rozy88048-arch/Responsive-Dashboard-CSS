// Select Theme Toggle Button
const themeToggle = document.getElementById("themeToggle");

// Check Saved Theme
const savedTheme = localStorage.getItem("dashboardTheme");

// Apply Saved Theme
if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
    themeToggle.textContent = "☀️ Light Mode";
}

// Toggle Dark and Light Theme
themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-theme");

    const isDark =
        document.body.classList.contains("dark-theme");

    themeToggle.textContent = isDark
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";

    // Save Theme Preference
    localStorage.setItem(
        "dashboardTheme",
        isDark ? "dark" : "light"
    );

});