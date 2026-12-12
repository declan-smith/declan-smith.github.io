const homeUrl = new URL("../index.html", document.currentScript.src);
const navigation = document.body.classList.contains("home")
    ? `<nav>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
        </nav>`
    : `<a href="${homeUrl}" class="back-link">← Back to Portfolio</a>`;

document.querySelector("header").innerHTML = `
<div class="container">
    <h1>Declan Smith</h1>
    <div class="nav-wrapper">
        ${navigation}
        <div class="dark-mode-toggle">
            <span class="mode-icon" id="modeIcon">🔆</span>
            <button type="button" class="toggle-switch" id="darkModeToggle" aria-label="Dark mode">
                <span class="toggle-slider"></span>
            </button>
        </div>
    </div>
</div>`;

document.querySelector("footer").innerHTML = `
<div class="container">
    <h2>Get In Touch</h2>
    <div class="contact-info">
        <div class="contact-links">
            <div>
                <strong>Email:</strong><br>
                <a href="mailto:declan.smith@unb.ca">declan.smith@unb.ca</a>
            </div>
            <div>
                <strong>LinkedIn:</strong><br>
                <a href="https://linkedin.com/in/declan-c-smith" target="_blank">linkedin.com/in/declan-c-smith</a>
            </div>
            <div>
                <strong>GitHub:</strong><br>
                <a href="https://github.com/declan-smith" target="_blank">github.com/declan-smith</a>
            </div>
        </div>
    </div>
</div>`;

const toggle = document.getElementById("darkModeToggle");
const icon = document.getElementById("modeIcon");

function applyTheme(dark) {
    document.body.classList.toggle("dark-mode", dark);
    toggle.classList.toggle("active", dark);
    toggle.setAttribute("aria-pressed", String(dark));
    icon.textContent = dark ? "🌙" : "🔆";
}

try {
    applyTheme(localStorage.getItem("darkMode") === "enabled");
} catch {
    applyTheme(false);
}

toggle.addEventListener("click", () => {
    const dark = !document.body.classList.contains("dark-mode");
    applyTheme(dark);
    try {
        localStorage.setItem("darkMode", dark ? "enabled" : "disabled");
    } catch {
        // The switch still works when browser storage is disabled.
    }
});
