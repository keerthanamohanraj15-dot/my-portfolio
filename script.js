
/* =====================================================
   KEERTHANA DEEPAM MOHAN RAJ
   PREMIUM MINIMAL PORTFOLIO
   Clean | Modern | Responsive
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    // =========================================
    // 1. ELEMENTS & SETTINGS
    // =========================================

    const navbar = document.querySelector(".navbar");
    const navToggle = document.querySelector(".nav-toggle");
    const navLinks = document.querySelector(".nav-links");
    const allNavLinks = document.querySelectorAll(".nav-links a");
    const sections = document.querySelectorAll("main section[id]");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // =========================================
    // 2. MOBILE NAVIGATION
    // =========================================

    function closeMenu() {
        if (!navToggle || !navLinks) return;

        navToggle.classList.remove("active");
        navLinks.classList.remove("active");

        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open navigation menu");
    }

    if (navToggle && navLinks) {

        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open navigation menu");

        navToggle.addEventListener("click", () => {

            const isOpen = !navLinks.classList.contains("active");

            navLinks.classList.toggle("active", isOpen);
            navToggle.classList.toggle("active", isOpen);

            navToggle.setAttribute("aria-expanded", String(isOpen));

            navToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );
        });

        allNavLinks.forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", event => {

            const clickedInsideMenu =
                navLinks.contains(event.target) ||
                navToggle.contains(event.target);

            if (!clickedInsideMenu) {
                closeMenu();
            }
        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape" && navLinks.classList.contains("active")) {
                closeMenu();
                navToggle.focus();
            }
        });

        window.addEventListener("resize", () => {

            if (window.innerWidth > 900) {
                closeMenu();
            }
        });
    }


    // =========================================
    // 3. NAVBAR SCROLL EFFECT
    // =========================================

    function updateNavbar() {

        if (!navbar) return;

        navbar.classList.toggle(
            "scrolled",
            window.scrollY > 30
        );
    }

    window.addEventListener("scroll", updateNavbar, {
        passive: true
    });

    updateNavbar();


    // =========================================
    // 4. ACTIVE NAVIGATION LINK
    // =========================================

    if ("IntersectionObserver" in window) {

        const navigationObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    const currentId = entry.target.id;

                    allNavLinks.forEach(link => {

                        const isActive =
                            link.getAttribute("href") === `#${currentId}`;

                        link.classList.toggle("active", isActive);

                        if (isActive) {
                            link.setAttribute("aria-current", "location");
                        } else {
                            link.removeAttribute("aria-current");
                        }
                    });
                });

            },
            {
                rootMargin: "-35% 0px -55% 0px",
                threshold: 0
            }
        );

        sections.forEach(section => {
            navigationObserver.observe(section);
        });
    }


    // =========================================
    // 5. SMOOTH SCROLL
    // =========================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: reducedMotion ? "auto" : "smooth",
                block: "start"
            });
        });
    });


    // =========================================
    // 6. SCROLL REVEAL ANIMATIONS
    // =========================================

    const revealElements = document.querySelectorAll(
        ".section-heading, .about-card, .info-card, " +
        ".skill-card, .project-card, .contact-card"
    );

    if (!reducedMotion && "IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("reveal-visible");

                        observer.unobserve(entry.target);
                    }
                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {

            element.classList.add("reveal-element");

            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("reveal-visible");
        });
    }


    // =========================================
    // 7. BACK TO TOP BUTTON
    // =========================================

    let backToTop = document.querySelector(".back-to-top");

    if (!backToTop) {

        backToTop = document.createElement("button");

        backToTop.type = "button";
        backToTop.className = "back-to-top";
        backToTop.textContent = "↑";

        backToTop.setAttribute("aria-label", "Back to top");

        document.body.appendChild(backToTop);
    }

    function updateBackToTop() {

        backToTop.classList.toggle(
            "visible",
            window.scrollY > 450
        );
    }

    window.addEventListener("scroll", updateBackToTop, {
        passive: true
    });

    updateBackToTop();

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "auto" : "smooth"
        });
    });


    // =========================================
    // 8. AUTOMATIC FOOTER YEAR
    // =========================================

    const copyright = document.querySelector(".footer-copyright");

    if (copyright) {

        copyright.textContent =
            `© ${new Date().getFullYear()} Keerthana Deepam Mohan Raj. All Rights Reserved.`;
    }


    // =========================================
    // 9. EXTERNAL LINK SECURITY
    // =========================================

    document.querySelectorAll('a[target="_blank"]').forEach(link => {

        link.setAttribute("rel", "noopener noreferrer");
    });


    // =========================================
    // 10. CONSOLE MESSAGE
    // =========================================

    console.log(
        "%c Keerthana Deepam Mohan Raj | Portfolio ",
        "background:#172033;color:#b8e8f5;font-size:14px;font-weight:bold;padding:12px;"
    );

});
