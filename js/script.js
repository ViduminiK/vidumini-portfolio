document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");

    // 1. Highlight the active navbar link while scrolling
    const updateActiveNav = () => {
        const scrollPosition = window.scrollY + 140;
        let currentId = "";

        sections.forEach((section) => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
                currentId = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            const targetId = link.getAttribute("href").replace("#", "");
            link.classList.toggle("active", targetId === currentId);
        });
    };

    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();

    // 2. Smooth scroll-reveal for cards and timeline items
    const revealTargets = document.querySelectorAll(
        ".highlight-card, .skill-card, .project-card, .timeline-item, .contact-box"
    );

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!prefersReducedMotion && "IntersectionObserver" in window) {
        revealTargets.forEach((el) => el.classList.add("reveal"));

        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
        );

        revealTargets.forEach((el) => observer.observe(el));
    }

    // 3. Keep footer year up to date
    const footerText = document.querySelector(".footer p");
    if (footerText) {
        const year = new Date().getFullYear();
        footerText.innerHTML = `&copy; ${year} Vidumini. Built with HTML, CSS &amp; JavaScript.`;
    }
});
