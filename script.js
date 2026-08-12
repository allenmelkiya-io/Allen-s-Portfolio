document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================================================
       1. AMBIENT BACKGROUND CURSOR TRACKING VECTOR SYSTEM
       ========================================================================== */
    const pointerGlow = document.getElementById('ambient_pointer_glow');
    if (pointerGlow) {
        window.addEventListener('mousemove', (e) => {
            window.requestAnimationFrame(() => {
                pointerGlow.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
            });
        });
    }

    /* ==========================================================================
       2. RE-ENGINEERED DYNAMIC GRAMMAR TYPEWRITER LOOP ENGINE
       ========================================================================== */
    class AdvancedTyperScrambler {
        constructor(textEl, articleEl) {
            this.textEl = textEl;
            this.articleEl = articleEl;
            this.phrases = ['Web Designer', 'Aspiring Full Stack Developer'];
            this.chars = '!<>-_\\/[]{}—=+*^?#________';
            this.loopIndex = 0;
            this.txt = '';
            this.isDeleting = false;
        }
        start() {
            const currentFullPhrase = this.phrases[this.loopIndex % this.phrases.length];
            let targetSpeed = 100;

            // DYNAMIC ARTICLE LINGUISTIC SWITCH ENGINE
            if (this.articleEl) {
                const firstLetter = currentFullPhrase.charAt(0).toLowerCase();
                if (['a', 'e', 'i', 'o', 'u'].includes(firstLetter)) {
                    this.articleEl.textContent = 'an';
                } else {
                    this.articleEl.textContent = 'a';
                }
            }

            if (this.isDeleting) {
                this.txt = currentFullPhrase.substring(0, this.txt.length - 1);
                targetSpeed = 40; // Swift backspacing execution pace
            } else {
                this.txt = currentFullPhrase.substring(0, this.txt.length + 1);
            }

            // INJECT ORGANIC CYBER GLITCH MATRIX ELEMENTS ON TYPING EDGE
            if (!this.isDeleting && this.txt.length < currentFullPhrase.length && Math.random() > 0.4) {
                const randomMatrixSymbol = this.chars[Math.floor(Math.random() * this.chars.length)];
                this.textEl.innerHTML = `${this.txt}<span style="color: #00f2fe; text-shadow: 0 0 8px #00f2fe;">${randomMatrixSymbol}</span>`;
            } else {
                this.textEl.innerHTML = this.txt;
            }

            if (!this.isDeleting && this.txt === currentFullPhrase) {
                targetSpeed = 2500; // Hold full phrase visible for 2.5 seconds
                this.isDeleting = true;
            } else if (this.isDeleting && this.txt === '') {
                this.isDeleting = false;
                this.loopIndex++; // Progress layout node target to next index string array role
                targetSpeed = 600;
            }
            setTimeout(() => this.start(), targetSpeed);
        }
    }

    const typeTarget = document.querySelector('.multiple-text');
    const articleTarget = document.querySelector('.scramble-title .article-target');
    if (typeTarget) {
        const matrixTyper = new AdvancedTyperScrambler(typeTarget, articleTarget);
        matrixTyper.start();
    }

    /* ==========================================================================
       3. HIGH-PERFORMANCE INTERSECTION OBSERVER FOR SCROLL REVEALS
       ========================================================================== */
    const revealOptions = { 
        root: null, 
        threshold: 0.1, 
        rootMargin: "0px 0px -40px 0px" // Triggers early animation right before coming into viewport view
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            } else {
                entry.target.classList.remove("active"); // Optional: resets animation when scrolling away
            }
        });
    }, revealOptions);

    // Target all hidden scroll components seamlessly
    document.querySelectorAll(".fx-reveal").forEach(target => revealObserver.observe(target));

    /* ==========================================================================
       4. ACTIVE NAV LINK TRACKER WITH AUTO VIEWPORT CAPTURE
       ========================================================================== */
    const sections = document.querySelectorAll("section, .timeline-section");
    const navLinks = document.querySelectorAll(".navbar a");

    window.addEventListener("scroll", () => {
        let currentActiveSectionId = "";
        const scrollTriggerPoint = window.scrollY + window.innerHeight / 3;

        sections.forEach(section => {
            if (scrollTriggerPoint >= section.offsetTop && scrollTriggerPoint < section.offsetTop + section.offsetHeight) {
                currentActiveSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") && link.getAttribute("href").includes(currentActiveSectionId)) {
                link.classList.add("active");
            }
        });
    });

    /* ==========================================================================
       5. ASYNCHRONOUS FORM MESSAGING & NOTIFICATION INTERFACES
       ========================================================================== */
    const contactForm = document.querySelector('.contact form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(this);
            fetch(this.getAttribute('action'), {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            })
            .then(() => {
                showToastNotification("Connection Established.", "Signal transmitted successfully.", "success");
                this.reset();
            })
            .catch(() => {
                showToastNotification("Transmission Error.", "Signal interrupted. Please retry.", "error");
            });
        });
    }

    function showToastNotification(title, description, type) {
        const toast = document.createElement('div');
        toast.className = `toast-message ${type}`;
        toast.innerHTML = `
            <div class="toast-content">
                <i class='bx ${type === 'success' ? 'bx-check-circle' : 'bx-x-circle'}'></i>
                <div class="toast-text-group">
                    <h4>${title}</h4>
                    <p>${description}</p>
                </div>
            </div>
            <div class="toast-progress"></div>
        `;
        document.body.appendChild(toast);
        setTimeout(() => toast.classList.add('slide-in'), 50);
        setTimeout(() => {
            toast.classList.remove('slide-in');
            toast.classList.add('slide-out');
            setTimeout(() => toast.remove(), 500);
        }, 4500);
    }

    /* ==========================================================================
       6. MAGNETIC 3D ROTATION PHYSICS FOR PORTFOLIO CARDS
       ========================================================================== */
    const cards = document.querySelectorAll('.skills-box, .portfolio-box');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left - (rect.width / 2);
            const y = e.clientY - rect.top - (rect.height / 2);
            const rotateX = -(y / rect.height) * 14;
            const rotateY = (x / rect.width) * 14;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });

    /* ==========================================================================
       7. RESPONSIVE MOBILE TRAY TOGGLE LOCK
       ========================================================================== */
    const menuIcon = document.querySelector("#menu_icons");
    const navbar = document.querySelector(".navbar");
    if (menuIcon && navbar) {
        menuIcon.addEventListener("click", () => navbar.classList.toggle("active"));
        navLinks.forEach(link => link.addEventListener("click", () => navbar.classList.remove("active")));
    }
});


