
document.getElementById("nav-placeholder").innerHTML = `
    <nav class="topNav">
        <a class="nav-home" href="index.html">Alisha Goel</a>

        <button
            class="nav-toggle"
            type="button"
            aria-label="Open navigation menu"
            aria-expanded="false"
            aria-controls="nav-links">
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path class="hamburger-line hamburger-line-top" d="M5 8H19" />
				<path class="hamburger-line hamburger-line-bottom" d="M5 16H19" />
            </svg>
        </button>

        <div class="nav-links" id="nav-links">
            <div class="nav-overlay-header">
                <a class="nav-overlay-home" href="index.html">Home</a>
            </div>

            <a href="websites.html">Projects</a>
            <a href="photos.html">Photos/Videos</a>
            <a href="tearsheets.html">Tearsheets</a>
            <a href="resume.html">Resume</a>

            <div class="nav-overlay-footer">
                <a href="mailto:12alisha17@gmail.com" aria-label="Email Alisha">
                        <span class="social-icon mail-icon"></span>
                    </a>

                    <a href="https://www.linkedin.com/in/alisha-goel-10128222b/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                        <span class="social-icon linkedin-icon"></span>
                    </a>
            </div>
        </div>
    </nav>
`;

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = navLinks.querySelectorAll("a");

function closeMenu() {
    navLinks.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation menu");
    document.body.classList.remove("nav-menu-open");
}

navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";

    if (isOpen) {
        closeMenu();
    } else {
        navLinks.classList.add("nav-open");
        navToggle.setAttribute("aria-expanded", "true");
        navToggle.setAttribute("aria-label", "Close navigation menu");
        document.body.classList.add("nav-menu-open");
    }
});

navItems.forEach(link => {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeMenu();
    }
});
