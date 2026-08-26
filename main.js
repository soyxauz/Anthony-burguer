// Initialize GSAP ScrollTrigger
document.addEventListener("DOMContentLoaded", (event) => {
    // Register the plugin
    gsap.registerPlugin(ScrollTrigger);

    // 1. Sticky Navbar Effect (Vanilla JS)
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Hero Parallax Effect
    // Moves the background slower than the content when scrolling down
    gsap.to(".hero-bg", {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });

    // Subtly move the burger image on scroll
    gsap.to(".hero-image-wrapper", {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });

    // 3. Staggered Menu Cards Animation (Fade In & Slide Up)
    const menuCategories = document.querySelectorAll(".menu-category");

    menuCategories.forEach((category) => {
        const title = category.querySelector(".category-title");
        const cards = category.querySelectorAll(".menu-card");
        
        // Animate title first
        gsap.from(title, {
            y: 30,
            opacity: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
                trigger: category,
                start: "top 85%", // Triggers when the top of the category hits 85% of the viewport height
                toggleActions: "play none none reverse"
            }
        });

        // Stagger animate cards
        if(cards.length > 0) {
            gsap.from(cards, {
                y: 40,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1, // Delay between each card animation
                ease: "power3.out",
                clearProps: "all",
                scrollTrigger: {
                    trigger: category,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            });
        }
    });

    // Experiencias Cards Animation
    gsap.from(".exp-card", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        clearProps: "all",
        scrollTrigger: {
            trigger: "#experiencias",
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });

    // 4. Reviews Cards Animation
    gsap.from(".review-card", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        clearProps: "all",
        scrollTrigger: {
            trigger: "#resenas",
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });

    // 5. Glass Panel Animations (About & Gallery)
    gsap.utils.toArray(".glass-panel").forEach(panel => {
        gsap.from(panel, {
            scale: 0.95,
            opacity: 0,
            duration: 1,
            ease: "power2.out",
            clearProps: "all",
            scrollTrigger: {
                trigger: panel,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        });
    });

    // Mobile Menu Toggle (Basic implementation)
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    // In a real production scenario, you'd toggle a specific mobile menu class 
    // and style it in CSS (e.g., fixed full-screen overlay).
    mobileBtn.addEventListener('click', () => {
        // Quick toggle logic (could be improved with dedicated mobile CSS classes)
        if (navLinks.style.display === 'flex') {
            navLinks.style.display = 'none';
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'rgba(10, 12, 16, 0.95)';
            navLinks.style.padding = '2rem';
            navLinks.style.backdropFilter = 'blur(10px)';
        }
    });

    // 6. Reseñas animadas con GSAP (El carrusel infinito se maneja por CSS)
});
