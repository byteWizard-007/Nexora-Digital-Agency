/**
 * NEXORA DIGITAL AGENCY LOGIC PLATFORM (PRODUCTION 2026)
 * Pure Vanilla ECMA Architecture
 */

document.addEventListener("DOMContentLoaded", () => {
    initLoader();
    initNavbarSticky();
    initMobileNavigation();
    initThemeControl();
    initScrollReveal();
    initBackToTop();
    initCounters();
    initTestimonialSlider();
    initPortfolioFilteringAndModal();
    initContactValidationAndFaq();
});

/* 1. Loading Overlay Dismiss Execution */
function initLoader() {
    const loader = document.getElementById("loader");
    if (loader) {
        window.addEventListener("load", () => {
            setTimeout(() => {
                loader.classList.add("hidden");
            }, 400); // Intentionally soft ease out state
        });
        // Contingency fallback
        setTimeout(() => { loader.classList.add("hidden"); }, 2500);
    }
}

/* 2. Sticky Glass Header Controller Grid */
function initNavbarSticky() {
    const navbar = document.getElementById("navbar");
    if (navbar) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 50) {
                navbar.classList.add("sticky");
            } else {
                navbar.classList.remove("sticky");
            }
        });
    }
}

/* 3. Mobile Navigation Layout Interface Mechanics */
function initMobileNavigation() {
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            navMenu.classList.toggle("open");
            // Simple animated burger conversions
            const bars = menuToggle.querySelectorAll(".bar");
            bars[0].style.transform = navMenu.classList.contains("open") ? "rotate(45deg) translate(6px, 5px)" : "none";
            bars[1].style.opacity = navMenu.classList.contains("open") ? "0" : "1";
            bars[2].style.transform = navMenu.classList.contains("open") ? "rotate(-45deg) translate(6px, -5px)" : "none";
        });

        // Close menu on navigation selection
        navMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("open");
                menuToggle.querySelectorAll(".bar").forEach(b => b.style.transform = "none");
                menuToggle.querySelectorAll(".bar")[1].style.opacity = "1";
            });
        });
    }
}

/* 4. Native Dark/Light Client Visual State System */
function initThemeControl() {
    const toggleBtn = document.getElementById("themeToggle");
    const htmlElement = document.documentElement;

    // Read stored profile configuration state
    const currentTheme = localStorage.getItem("nexora-theme") || "dark";
    htmlElement.setAttribute("data-theme", currentTheme);
    updateToggleIcon(toggleBtn, currentTheme);

    if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
            const targetTheme = htmlElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
            htmlElement.setAttribute("data-theme", targetTheme);
            localStorage.setItem("nexora-theme", targetTheme);
            updateToggleIcon(toggleBtn, targetTheme);
        });
    }
}

function updateToggleIcon(btn, theme) {
    if (!btn) return;
    const icon = btn.querySelector("i");
    if (theme === "light") {
        icon.className = "fas fa-sun";
    } else {
        icon.className = "fas fa-moon";
    }
}

/* 5. Custom Real-Time Viewport Scroll Optimization Reveal Engine */
function initScrollReveal() {
    const revealElements = document.querySelectorAll(".reveal");
    
    const revealOnScroll = () => {
        const triggerBottom = (window.innerHeight / 10) * 8.5;
        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            if (elTop < triggerBottom) {
                el.classList.add("active");
            }
        });
    };

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll(); // Trigger single pass immediate load checks
}

/* 6. Dynamic Scroll Return Execution Component */
function initBackToTop() {
    const btn = document.getElementById("backToTop");
    if (btn) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 400) {
                btn.classList.add("visible");
            } else {
                btn.classList.remove("visible");
            }
        });
        btn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
}

/* 7. Precision Numeric Accumulator Framework */
function initCounters() {
    const counters = document.querySelectorAll(".stat-number");
    if (counters.length === 0) return;

    const runCounters = () => {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute("data-target"));
            let current = 0;
            const step = target / 40; // Fluid division pacing metrics
            
            const updateCount = () => {
                current += step;
                if (current < target) {
                    counter.innerText = Math.ceil(current) + (target === 95 ? "%" : "+");
                    setTimeout(updateCount, 25);
                } else {
                    counter.innerText = target + (target === 95 ? "%" : "+");
                }
            };
            updateCount();
        });
    };

    // Lazy initialization framework observation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                runCounters();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.6 });

    const parentSection = document.querySelector(".stats-section");
    if (parentSection) observer.observe(parentSection);
}

/* 8. Carousel Logic Slider Structural Pattern */
function initTestimonialSlider() {
    const track = document.getElementById("testimonialTrack");
    const dotsContainer = document.getElementById("sliderDots");
    if (!track) return;

    const slides = Array.from(track.children);
    let activeIdx = 0;

    // Programmatically inject controls structure safely
    slides.forEach((_, idx) => {
        const dot = document.createElement("div");
        dot.className = `dot ${idx === 0 ? "active" : ""}`;
        dot.addEventListener("click", () => moveToSlide(idx));
        dotsContainer.appendChild(dot);
    });

    const dots = Array.from(dotsContainer.children);

    function moveToSlide(idx) {
        track.style.transform = `translateX(-${idx * 100}%)`;
        dots[activeIdx].classList.remove("active");
        dots[idx].classList.add("active");
        activeIdx = idx;
    }

    // Auto layout alternation sequences
    let interval = setInterval(() => {
        let nextIdx = (activeIdx + 1) % slides.length;
        moveToSlide(nextIdx);
    }, 6000);

    track.addEventListener("mouseenter", () => clearInterval(interval));
}

/* 9. Interactive Category Image Pipeline & Overlay Dialog Box */
function initPortfolioFilteringAndModal() {
    const filterBtns = document.querySelectorAll(".filter-btn");
    const items = document.querySelectorAll(".data-item");

    // Filtering Pipeline System Execution
    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const targetFilter = btn.getAttribute("data-filter");

            items.forEach(item => {
                const itemCategory = item.getAttribute("data-category");
                if (targetFilter === "all" || itemCategory === targetFilter) {
                    item.classList.remove("hidden");
                } else {
                    item.classList.add("hidden");
                }
            });
        });
    });

    // Modal Presentation Layer Logic Engine Elements
    const modal = document.getElementById("projectModal");
    const closeBtn = document.getElementById("modalClose");
    
    if (modal && items.length > 0) {
        items.forEach(item => {
            item.addEventListener("click", () => {
                const title = item.getAttribute("data-title");
                const desc = item.getAttribute("data-desc");
                const cat = item.querySelector(".portfolio-category").innerText;
                const imgSrc = item.querySelector("img").getAttribute("src");

                document.getElementById("modalTitle").innerText = title;
                document.getElementById("modalDesc").innerText = desc;
                document.getElementById("modalCategory").innerText = cat;
                document.getElementById("modalImg").setAttribute("src", imgSrc);

                modal.classList.add("open");
            });
        });

        const closeModal = () => modal.classList.remove("open");
        closeBtn.addEventListener("click", closeModal);
        modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
    }
}

/* 10. Form Protection Filters & Expandable Layout Accords */
function initContactValidationAndFaq() {
    const form = document.getElementById("agencyContactForm");
    
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            let pass = true;

            const name = document.getElementById("clientName");
            const email = document.getElementById("clientEmail");
            const phone = document.getElementById("clientPhone");
            const msg = document.getElementById("clientMessage");

            // Simple state string tracking filters
            if (name.value.trim().length < 2) {
                document.getElementById("nameError").style.display = "block"; pass = false;
            } else { document.getElementById("nameError").style.display = "none"; }

            const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRx.test(email.value.trim())) {
                document.getElementById("emailError").style.display = "block"; pass = false;
            } else { document.getElementById("emailError").style.display = "none"; }

            if (phone.value.trim().length < 10) {
                document.getElementById("phoneError").style.display = "block"; pass = false;
            } else { document.getElementById("phoneError").style.display = "none"; }

            if (msg.value.trim().length < 15) {
                document.getElementById("messageError").style.display = "block"; pass = false;
            } else { document.getElementById("messageError").style.display = "none"; }

            if (pass) {
                document.getElementById("formSuccessBanner").style.display = "block";
                form.reset();
            }
        });
    }

    // Modern Native Expandable Panel Interactivity
    const faqItems = document.querySelectorAll(".faq-item");
    faqItems.forEach(item => {
        item.addEventListener("click", () => {
            const isOpened = item.classList.contains("active");
            faqItems.forEach(i => {
                i.classList.remove("active");
                i.querySelector(".faq-content").style.maxHeight = null;
            });

            if (!isOpened) {
                item.classList.add("active");
                const content = item.querySelector(".faq-content");
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });
}