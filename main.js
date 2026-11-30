/* =============================================================
   VISHAL PRAMANIK — PORTFOLIO MAIN SCRIPT
   Build. Create. Evolve.
   Version 2.0
============================================================= */

"use strict";

// =============================================
// 1. LOADER
// =============================================
(function initLoader() {
    const loader = document.getElementById("loader");
    const progress = document.getElementById("loaderProgress");
    if (!loader || !progress) return;

    let pct = 0;
    const timer = setInterval(() => {
        pct = Math.min(pct + Math.random() * 18 + 2, 100);
        progress.style.width = pct + "%";
        if (pct >= 100) {
            clearInterval(timer);
            setTimeout(() => loader.classList.add("hidden"), 300);
        }
    }, 60);
})();


// =============================================
// 2. CUSTOM CURSOR
// =============================================
(function initCursor() {
    const cursor = document.getElementById("cursor");
    const follower = document.getElementById("cursorFollower");
    if (!cursor || !follower) return;

    let fx = 0, fy = 0;

    document.addEventListener("mousemove", (e) => {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
        fx += (e.clientX - fx) * 0.12;
        fy += (e.clientY - fy) * 0.12;
        follower.style.left = fx + "px";
        follower.style.top = fy + "px";
    });

    // Smooth follower via rAF
    function smoothFollow(e) {
        requestAnimationFrame(() => smoothFollow(e));
    }

    function animateFollower() {
        requestAnimationFrame(animateFollower);
    }
    animateFollower();

    // Hover effects
    document.querySelectorAll("a, button, .skill-card, .project-card, .tool-card, .philosophy-card").forEach(el => {
        el.addEventListener("mouseenter", () => follower.classList.add("hovering"));
        el.addEventListener("mouseleave", () => follower.classList.remove("hovering"));
    });
})();


// =============================================
// 3. HERO PARTICLE CANVAS
// =============================================
(function initParticles() {
    const canvas = document.getElementById("heroCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let W, H, particles = [];
    const COUNT = 55;

    function resize() {
        W = canvas.width = canvas.offsetWidth;
        H = canvas.height = canvas.offsetHeight;
    }

    class Particle {
        constructor() { this.reset(); }
        reset() {
            this.x = Math.random() * W;
            this.y = Math.random() * H;
            this.r = Math.random() * 1.8 + 0.4;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.alpha = Math.random() * 0.5 + 0.1;
        }
        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(99,102,241,${this.alpha})`;
            ctx.fill();
        }
    }

    function init() {
        particles = Array.from({ length: COUNT }, () => new Particle());
    }

    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 100) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(99,102,241,${0.08 * (1 - dist / 100)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }

    function loop() {
        ctx.clearRect(0, 0, W, H);
        particles.forEach(p => { p.update(); p.draw(); });
        drawConnections();
        requestAnimationFrame(loop);
    }

    window.addEventListener("resize", () => { resize(); init(); });
    resize();
    init();
    loop();
})();


// =============================================
// 4. NAVBAR — SCROLL EFFECTS + ACTIVE LINKS
// =============================================
(function initNavbar() {
    const navbar = document.getElementById("navbar");
    const navLinks = document.querySelectorAll(".nav-links a");
    const sections = document.querySelectorAll("section[id]");

    function onScroll() {
        // Scrolled class
        if (window.scrollY > 60) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

        // Active nav link
        let current = "";
        sections.forEach(sec => {
            const top = sec.offsetTop - 110;
            if (window.scrollY >= top) current = sec.id;
        });
        navLinks.forEach(a => {
            a.classList.toggle("active", a.getAttribute("href") === "#" + current);
        });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
})();


// =============================================
// 5. MOBILE NAV
// =============================================
(function initMobileNav() {
    const hamburger = document.getElementById("hamburger");
    const mobileNav = document.getElementById("mobileNav");
    const backdrop = document.getElementById("mobileNavBackdrop");
    const closeBtn = document.getElementById("mobileNavClose");
    const links = document.querySelectorAll(".mobile-nav-link, .mobile-nav-cv");

    function open() {
        mobileNav.classList.add("open");
        backdrop.classList.add("open");
        hamburger.classList.add("open");
        hamburger.setAttribute("aria-expanded", "true");
        document.body.style.overflow = "hidden";
    }

    function close() {
        mobileNav.classList.remove("open");
        backdrop.classList.remove("open");
        hamburger.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
    }

    hamburger?.addEventListener("click", () =>
        mobileNav.classList.contains("open") ? close() : open()
    );
    closeBtn?.addEventListener("click", close);
    backdrop?.addEventListener("click", close);
    links.forEach(l => l.addEventListener("click", close));
})();


// =============================================
// 6. THEME TOGGLE
// =============================================
(function initTheme() {
    const toggle = document.getElementById("themeToggle");
    const html = document.documentElement;
    const saved = localStorage.getItem("vp-theme") || "dark";
    html.setAttribute("data-theme", saved);

    toggle?.addEventListener("click", () => {
        const current = html.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        html.setAttribute("data-theme", next);
        localStorage.setItem("vp-theme", next);
    });
})();


// =============================================
// 7. SCROLL REVEAL (INTERSECTION OBSERVER)
// =============================================
(function initReveal() {
    const els = document.querySelectorAll(".reveal, .reveal-delay");
    if (!els.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    els.forEach(el => observer.observe(el));
})();


// =============================================
// 8. SKILLS FILTER
// =============================================
(function initSkillsFilter() {
    const btns = document.querySelectorAll(".skills-filter .filter-btn");
    const cards = document.querySelectorAll(".skill-card");

    btns.forEach(btn => {
        btn.addEventListener("click", () => {
            btns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.dataset.filter;
            cards.forEach(card => {
                const show = filter === "all" || card.dataset.category === filter;
                card.classList.toggle("hidden", !show);
            });
        });
    });
})();


// =============================================
// 9. TOOLS FILTER
// =============================================
(function initToolsFilter() {
    const btns = document.querySelectorAll(".tools-filter .filter-btn");
    const cards = document.querySelectorAll(".tool-card");

    btns.forEach(btn => {
        btn.addEventListener("click", () => {
            btns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.dataset.toolsFilter;
            cards.forEach(card => {
                const show = filter === "all" || card.dataset.toolsCategory === filter;
                card.classList.toggle("hidden", !show);
            });
        });
    });
})();


// =============================================
// 10. BACK TO TOP
// =============================================
(function initBackToTop() {
    const btn = document.getElementById("backToTop");
    if (!btn) return;

    window.addEventListener("scroll", () => {
        btn.classList.toggle("visible", window.scrollY > 400);
    }, { passive: true });

    btn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
})();


// =============================================
// 11. PROJECT MODAL
// =============================================
const projectData = {
    vipmarket: {
        status: "in-dev",
        statusLabel: "In Development",
        type: "Full-Stack E-Commerce",
        title: "ViP Market",
        desc: "ViP Market is a premium e-commerce and clothing marketplace I'm actively building. It's a full-stack application designed to offer a smooth shopping experience for both customers and store administrators.",
        features: [
            "Product catalogue with browsing, search, and advanced filters",
            "Shopping cart with real-time quantity management",
            "Product variants (size, colour, stock levels)",
            "Inventory management system",
            "Secure checkout flow",
            "Admin dashboard for product and order management"
        ],
        stack: ["React.js", "Vite", "Tailwind CSS", "NestJS", "PostgreSQL"],
        demo: null,
        github: "https://github.com/Vishal1pramanik"
    },
    findback: {
        status: "concept",
        statusLabel: "Concept",
        type: "Lost & Found Platform",
        title: "FindBack",
        desc: "FindBack is a lost-and-found platform concept designed to help people report missing belongings and reconnect owners with items that have been found. The platform aims to solve a common, real-world problem through a simple and accessible web interface.",
        features: [
            "Report missing items with photos and descriptions",
            "Browse and search found items near your location",
            "Secure owner-contact functionality to reunite people with belongings",
            "Category-based filtering for easy item discovery",
            "Notification system when matching items are reported"
        ],
        stack: ["React.js", "Node.js", "PostgreSQL", "REST API"],
        demo: null,
        github: "https://github.com/Vishal1pramanik"
    },
    clipforge: {
        status: "concept",
        statusLabel: "Concept",
        type: "AI-Powered SaaS",
        title: "ClipForge AI",
        desc: "ClipForge AI is a planned SaaS product that uses artificial intelligence to help content creators repurpose their own video content into short-form clips optimised for social media platforms. The tool will only process content that the user owns or has explicit permission to use.",
        features: [
            "AI-powered scene detection and clip selection",
            "Automatic caption and subtitle generation",
            "Export clips in formats optimised for different platforms",
            "User dashboard to manage uploads and exports",
            "Subscription-based access with usage tiers"
        ],
        stack: ["React / Next.js", "TypeScript", "Tailwind CSS", "Python", "FastAPI"],
        demo: null,
        github: "https://github.com/Vishal1pramanik"
    },
    tracker: {
        status: "academic",
        statusLabel: "Academic Project",
        type: "Python CLI Application",
        title: "Student Expense Tracker",
        desc: "A Python-based academic project built to help students record and manage their daily expenses. The application provides a simple command-line interface for tracking spending across different categories.",
        features: [
            "Add, view, and delete expense entries",
            "Categorise expenses (food, transport, stationery, etc.)",
            "View monthly or weekly expense summaries",
            "Simple data persistence with file storage",
            "Command-line interface designed for ease of use"
        ],
        stack: ["Python", "File I/O", "CLI"],
        demo: null,
        github: "https://github.com/Vishal1pramanik"
    },
    campusloop: {
        status: "academic",
        statusLabel: "Academic Project",
        type: "Student Web Application",
        title: "CampusLoop",
        desc: "CampusLoop is a student-focused academic web application built to streamline campus life. It aims to connect students, organise resources, and simplify day-to-day academic workflows through a clean, accessible interface.",
        features: [
            "Student resource sharing and organisation",
            "Campus announcements and notice board",
            "Academic schedule management",
            "Responsive design for desktop and mobile use",
            "Simple, accessible interface for all students"
        ],
        stack: ["HTML5", "CSS3", "JavaScript"],
        demo: null,
        github: "https://github.com/Vishal1pramanik"
    },
    leadash: {
        status: "live",
        statusLabel: "Live",
        type: "Productivity Dashboard",
        title: "Leadash",
        desc: "Leadash is a modern task and team management dashboard designed to help teams assign work, track progress, monitor productivity, and collaborate efficiently. It features a clean, responsive interface built with React and Tailwind CSS.",
        features: [
            "Task creation, assignment, and status tracking",
            "Team member management and work assignment",
            "Progress overview and productivity monitoring",
            "Modern, responsive dashboard UI",
            "Smooth, interactive experience across devices"
        ],
        stack: ["React.js", "Tailwind CSS", "JavaScript", "Vite"],
        demo: "https://leadash-coral.vercel.app/",
        github: "https://github.com/Vishal1pramanik"
    }
};

function openModal(id) {
    const data = projectData[id];
    if (!data) return;

    const backdrop = document.getElementById("modalBackdrop");
    const body = document.getElementById("modalBody");

    const statusColors = {
        "in-dev": "in-dev",
        "concept": "concept",
        "academic": "academic",
        "live": "live"
    };

    body.innerHTML = `
        <div class="modal-status project-meta">
            <span class="project-status ${statusColors[data.status]}">${data.statusLabel}</span>
            <span class="project-type">${data.type}</span>
        </div>
        <h2 class="modal-title">${data.title}</h2>
        <p class="modal-desc">${data.desc}</p>
        <div class="modal-features">
            <h4>Key Features</h4>
            <ul>${data.features.map(f => `<li>${f}</li>`).join("")}</ul>
        </div>
        <div class="modal-stack">
            <h4>Technology Stack</h4>
            <div class="tags" style="margin-top: 8px;">
                ${data.stack.map(s => `<span>${s}</span>`).join("")}
            </div>
        </div>
        <div class="modal-links">
            ${data.demo ? `<a href="${data.demo}" target="_blank" rel="noopener" class="primary-btn">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                Live Demo
            </a>` : `<span style="font-size:13px; color: var(--text-muted); align-self: center;">No live demo yet</span>`}
            <a href="${data.github}" target="_blank" rel="noopener" class="secondary-btn">
                <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>
                GitHub
            </a>
        </div>
    `;

    backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
}

(function initModal() {
    const backdrop = document.getElementById("modalBackdrop");
    const closeBtn = document.getElementById("modalClose");

    function closeModal() {
        backdrop.classList.remove("open");
        document.body.style.overflow = "";
    }

    closeBtn?.addEventListener("click", closeModal);
    backdrop?.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModal();
    });
})();


// =============================================
// 12. CONTACT FORM WITH VALIDATION
// =============================================
(function initContactForm() {
    const form = document.getElementById("contactForm");
    const status = document.getElementById("contactStatus");
    const submitBtn = document.getElementById("submitBtn");

    if (!form) return;

    function validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function setError(id, msg) {
        const el = document.getElementById(id + "Error");
        if (el) el.textContent = msg;
    }

    function clearErrors() {
        ["name", "email", "subject", "message"].forEach(id => setError(id, ""));
    }

    function validateForm(data) {
        let valid = true;
        clearErrors();

        if (!data.name.trim() || data.name.trim().length < 2) {
            setError("name", "Please enter your name (at least 2 characters).");
            valid = false;
        }
        if (!data.email.trim() || !validateEmail(data.email)) {
            setError("email", "Please enter a valid email address.");
            valid = false;
        }
        if (!data.subject.trim() || data.subject.trim().length < 3) {
            setError("subject", "Please enter a subject.");
            valid = false;
        }
        if (!data.message.trim() || data.message.trim().length < 10) {
            setError("message", "Please enter a message (at least 10 characters).");
            valid = false;
        }
        return valid;
    }

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        const data = {
            name: formData.get("name") || "",
            email: formData.get("email") || "",
            subject: formData.get("subject") || "",
            message: formData.get("message") || ""
        };

        if (!validateForm(data)) return;

        // Check Supabase
        const hasSupabase = typeof SUPABASE_URL !== "undefined" &&
                            typeof SUPABASE_ANON_KEY !== "undefined" &&
                            !SUPABASE_URL.includes("PASTE_");

        submitBtn.disabled = true;
        const btnText = submitBtn.querySelector(".btn-text");
        const originalText = btnText.textContent;
        btnText.textContent = "Sending...";
        status.textContent = "";
        status.className = "contact-status";

        try {
            if (hasSupabase) {
                // Supabase backend
                const res = await fetch(`${SUPABASE_URL}/rest/v1/contact_messages`, {
                    method: "POST",
                    headers: {
                        apikey: SUPABASE_ANON_KEY,
                        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
                        "Content-Type": "application/json",
                        Prefer: "return=minimal"
                    },
                    body: JSON.stringify({ name: data.name, email: data.email, message: `[${data.subject}] ${data.message}` })
                });
                if (!res.ok) throw new Error("Supabase error");
            } else {
                // Fallback: mailto link
                const mailtoLink = `mailto:vpramanik681@gmail.com?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`)}`;
                window.location.href = mailtoLink;
                form.reset();
                status.textContent = "Opening your email client...";
                status.className = "contact-status success";
                return;
            }

            form.reset();
            clearErrors();
            status.textContent = "✓ Message sent successfully! I'll get back to you soon.";
            status.className = "contact-status success";
        } catch (err) {
            status.textContent = "Something went wrong. Please email me directly at vpramanik681@gmail.com";
            status.className = "contact-status error";
        } finally {
            submitBtn.disabled = false;
            btnText.textContent = originalText;
        }
    });

    // Live validation on blur
    ["name", "email", "subject", "message"].forEach(id => {
        const el = form.querySelector(`[name="${id}"]`);
        el?.addEventListener("blur", () => {
            const data = {
                name: form.querySelector('[name="name"]').value,
                email: form.querySelector('[name="email"]').value,
                subject: form.querySelector('[name="subject"]').value,
                message: form.querySelector('[name="message"]').value
            };
            // Only validate the blurred field
            setError(id, "");
            if (id === "name" && (!data.name.trim() || data.name.trim().length < 2))
                setError("name", "Name must be at least 2 characters.");
            if (id === "email" && data.email.trim() && !validateEmail(data.email))
                setError("email", "Please enter a valid email address.");
            if (id === "subject" && data.subject.trim() && data.subject.trim().length < 3)
                setError("subject", "Subject is too short.");
            if (id === "message" && data.message.trim() && data.message.trim().length < 10)
                setError("message", "Message is too short (10+ characters required).");
        });
    });
})();


// =============================================
// 13. SMOOTH SCROLL FOR ALL ANCHOR LINKS
// =============================================
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", (e) => {
        const target = document.querySelector(a.getAttribute("href"));
        if (target) {
            e.preventDefault();
            const offset = 80;
            const top = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: "smooth" });
        }
    });
});


// =============================================
// 14. LEARNING PROGRESS BARS ANIMATION
// =============================================
(function initProgressBars() {
    const bars = document.querySelectorAll(".learning-progress");
    if (!bars.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const target = bar.style.width;
                bar.style.width = "0%";
                setTimeout(() => { bar.style.width = target; }, 100);
                observer.unobserve(bar);
            }
        });
    }, { threshold: 0.4 });

    bars.forEach(bar => observer.observe(bar));
})();
