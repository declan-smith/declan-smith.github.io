// Resolve links from this file so nested projects and local previews work alike.
const portfolioUrl = new URL("../index.html", document.currentScript.src);
const root = document.documentElement;
const favicon = document.querySelector('link[rel="icon"][type="image/svg+xml"]');
const navigationArrow = `<svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20 12H4m7-7-7 7 7 7"/>
</svg>`;

function applyTheme(dark) {
    root.classList.toggle("dark-mode", dark);
    document.querySelector(".theme-toggle")?.setAttribute("aria-pressed", String(dark));
    if (favicon) {
        favicon.href = new URL(`assets/images/favicon-${dark ? "dark" : "light"}.svg`, portfolioUrl).href;
    }
}

// Restore the preference before the first paint.
try {
    applyTheme(localStorage.getItem("darkMode") === "enabled");
} catch {
    // Storage may be unavailable in private or local browsing.
    applyTheme(false);
}

function watchIntroName(heading) {
    const header = document.querySelector("header");
    const brand = header.querySelector(".brand-text");
    const fadeThreshold = 0.99;

    function updateBrand() {
        // Measure in the page's own viewport, including when embedded in a preview.
        const { bottom, height } = heading.getBoundingClientRect();
        const visibleHeight = bottom - header.getBoundingClientRect().bottom;
        brand.classList.toggle("is-visible", visibleHeight < height * fadeThreshold);
    }

    updateBrand();
    window.addEventListener("scroll", updateBrand, { passive: true });
    window.addEventListener("resize", updateBrand);
    const observer = new ResizeObserver(updateBrand);
    observer.observe(header);
    observer.observe(heading);
}

function renderHeader() {
    const home = document.body.classList.contains("home") ? "" : portfolioUrl.href;
    document.querySelector("header").innerHTML = `
        <div class="container header-inner">
            <a class="brand" href="${home}#about" aria-label="Declan Smith Engineering Portfolio">
                <span class="brand-text">Declan Smith<span class="brand-title">Engineering Portfolio</span></span>
            </a>
            <nav aria-label="Main">
                <a href="${home}#about">About</a>
                <a href="${home}#projects">Projects</a>
                <a href="#contact">Contact</a>
            </nav>
            <button type="button" class="theme-toggle" aria-label="Dark mode"
                    aria-pressed="${root.classList.contains("dark-mode")}">
                <svg class="moon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>
                </svg>
                <svg class="sun" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="4"/>
                    <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>
                </svg>
            </button>
        </div>`;

    const heading = document.querySelector("#about #name");
    if (heading) watchIntroName(heading);

    document.querySelector(".theme-toggle").addEventListener("click", () => {
        const dark = !root.classList.contains("dark-mode");
        applyTheme(dark);
        try {
            localStorage.setItem("darkMode", dark ? "enabled" : "disabled");
        } catch {
            // The switch still works on this page without storage.
        }
    });

    if (!document.body.classList.contains("home")) {
        document.querySelector("main").insertAdjacentHTML("afterbegin", `
            <a class="back-link arrow-link" href="${portfolioUrl}">
                ${navigationArrow}
                Back to Portfolio
            </a>`);
    }
}

function renderFooter() {
    document.querySelector("footer").innerHTML = `
        <div class="container">
            <h2>Get in Contact</h2>
            <div class="contact-links">
                <a href="mailto:declan.smith@unb.ca" aria-label="Email declan.smith@unb.ca">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <rect x="2" y="4" width="20" height="16" rx="2"/>
                        <path d="m3 6 9 7 9-7"/>
                    </svg>
                    declan.smith@unb.ca
                </a>
                <a href="https://linkedin.com/in/declan-c-smith" target="_blank" rel="noopener"
                   aria-label="LinkedIn profile at linkedin.com/in/declan-c-smith">
                    <svg class="brand-icon" viewBox="0 0 24 24" aria-hidden="true">
                        <path fill-rule="evenodd" d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Z
                            M4.3 9.3h3.2v10.4H4.3Z M5.9 4a1.85 1.85 0 1 0 0 3.7 1.85 1.85 0 1 0 0-3.7Z
                            M9.7 9.3h3.1v1.4c.5-.9 1.6-1.7 3.1-1.7 3.3 0 3.9 2.1 3.9 4.9v5.8h-3.2v-5.1c0-1.3 0-2.9-1.8-2.9s-1.9 1.4-1.9 2.8v5.2H9.7Z"/>
                    </svg>
                    linkedin.com/in/declan-c-smith
                </a>
                <a href="https://github.com/declan-smith" target="_blank" rel="noopener"
                   aria-label="GitHub profile at github.com/declan-smith">
                    <svg class="brand-icon" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38l-.01-1.49c-2.23.49-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.22.83 1.22.83.72 1.22 1.88.87 2.34.67.07-.52.28-.87.51-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.82-2.15-.08-.2-.35-1.02.08-2.12 0 0 .67-.22 2.2.82a7.65 7.65 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.43 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.74-3.66 3.94.29.25.55.74.55 1.49l-.01 2.31c0 .21.15.46.55.38A8 8 0 0 0 8 0Z"/>
                    </svg>
                    github.com/declan-smith
                </a>
            </div>
        </div>`;
}

document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
});

window.addEventListener("storage", event => {
    if (event.key === "darkMode") applyTheme(event.newValue === "enabled");
});
