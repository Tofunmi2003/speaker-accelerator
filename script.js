document.addEventListener('DOMContentLoaded', () => {

    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    revealElements.forEach(el => observer.observe(el));

    // Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    // SYSTEME.IO FORM TRIGGER
    const joinBtn = document.getElementById("join-btn");

    if (joinBtn) {
        joinBtn.addEventListener("click", function (e) {
            e.preventDefault();

            // Remove existing script if present to force re-execution
            const existingScript = document.getElementById("form-script-tag-22636690");
            if (existingScript) {
                existingScript.remove();
            }

            const script = document.createElement("script");
            script.id = "form-script-tag-22636690";
            script.src = "https://limam.systeme.io/public/remote/page/37621392a3ec5bf3841c78500f0be4813b8d6856.js";
            script.type = "text/javascript";
            document.body.appendChild(script);
        });
    }
});

