// ============================================
// مطبعة روعة التصاميم - Main JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', function () {

    // ===== Navbar Scroll Effect =====
    const navbar = document.getElementById('navbar');
    
    function handleScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        updateActiveNavLink();
    }
    
    window.addEventListener('scroll', handleScroll);

    // ===== Mobile Navigation Toggle =====
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    navToggle.addEventListener('click', function () {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu on link click
    document.querySelectorAll('.nav-link').forEach(function (link) {
        link.addEventListener('click', function () {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // ===== Active Nav Link on Scroll =====
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('.page-section');
        const navLinksAll = document.querySelectorAll('.nav-link');
        let current = '';

        sections.forEach(function (section) {
            var sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinksAll.forEach(function (link) {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === current) {
                link.classList.add('active');
            }
        });
    }

    // ===== Counter Animation =====
    var countersAnimated = false;

    function animateCounters() {
        if (countersAnimated) return;

        var countersSection = document.querySelector('.counters-section');
        if (!countersSection) return;

        var rect = countersSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            countersAnimated = true;

            document.querySelectorAll('.counter-number').forEach(function (counter) {
                var target = parseInt(counter.getAttribute('data-target'));
                var current = 0;
                var increment = target / 60;
                var duration = 2000;
                var stepTime = duration / 60;

                function updateCounter() {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.floor(current);
                        setTimeout(updateCounter, stepTime);
                    } else {
                        counter.textContent = target;
                    }
                }

                updateCounter();
            });
        }
    }

    window.addEventListener('scroll', animateCounters);
    animateCounters(); // Check on load

    // ===== Category Tabs =====
    var tabButtons = document.querySelectorAll('.tab-btn');

    tabButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            // Update active tab
            tabButtons.forEach(function (b) { b.classList.remove('active'); });
            btn.classList.add('active');

            // Scroll to category
            var categoryId = 'cat-' + btn.getAttribute('data-category');
            var categoryEl = document.getElementById(categoryId);
            if (categoryEl) {
                categoryEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ===== Scroll Animation (Intersection Observer) =====
    var observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe product cards
    document.querySelectorAll('.product-card').forEach(function (card) {
        card.style.opacity = '0';
        observer.observe(card);
    });

    // Observe feature cards
    document.querySelectorAll('.feature-card').forEach(function (card) {
        card.style.opacity = '0';
        observer.observe(card);
    });

    // Observe about cards
    document.querySelectorAll('.about-card').forEach(function (card) {
        card.style.opacity = '0';
        observer.observe(card);
    });

    // Observe contact items
    document.querySelectorAll('.contact-info-item').forEach(function (item) {
        item.style.opacity = '0';
        observer.observe(item);
    });

    // ===== Smooth Scroll for all anchor links =====
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            var targetId = this.getAttribute('href');
            var targetEl = document.querySelector(targetId);
            if (targetEl) {
                targetEl.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

});