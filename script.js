// ============================================
// PORTFOLIO WEBSITE - MAIN JAVASCRIPT
// ============================================

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// ============================================
// 1. LOADING SCREEN
// ============================================
document.body.classList.add('loading');

window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    const loaderFill = document.getElementById('loader-fill');
    const loaderPercent = document.getElementById('loader-percent');

    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);

            setTimeout(() => {
                loader.classList.add('hide');
                document.body.classList.remove('loading');

                // Start hero animations after loader
                setTimeout(() => {
                    initHeroAnimations();
                    animateStats();
                }, 500);
            }, 500);
        }
        loaderFill.style.width = progress + '%';
        loaderPercent.textContent = Math.floor(progress) + '%';
    }, 100);
});

// ============================================
// 2. CUSTOM CURSOR
// ============================================
const cursorDot = document.getElementById('cursor-dot');
const cursorOutline = document.getElementById('cursor-outline');

let mouseX = 0, mouseY = 0;
let outlineX = 0, outlineY = 0;

window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
});

// Smooth cursor outline animation
function animateCursor() {
    outlineX += (mouseX - outlineX) * 0.15;
    outlineY += (mouseY - outlineY) * 0.15;

    cursorOutline.style.left = outlineX + 'px';
    cursorOutline.style.top = outlineY + 'px';

    requestAnimationFrame(animateCursor);
}
animateCursor();

// Cursor hover effect on interactive elements
const hoverElements = document.querySelectorAll('a, button, .skill-tag, .project-card, .hamburger, .social-link, .contact-info-item, .process-item');

hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorOutline.classList.add('hover');
    });
    el.addEventListener('mouseleave', () => {
        cursorOutline.classList.remove('hover');
    });
});

// Hide cursor when leaving window
document.addEventListener('mouseleave', () => {
    cursorDot.style.opacity = '0';
    cursorOutline.style.opacity = '0';
});

document.addEventListener('mouseenter', () => {
    cursorDot.style.opacity = '1';
    cursorOutline.style.opacity = '1';
});

// ============================================
// 3. NAVBAR SCROLL EFFECT
// ============================================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ============================================
// 4. ACTIVE NAV LINK ON SCROLL
// ============================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// ============================================
// 5. MOBILE MENU
// ============================================
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
});

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// ============================================
// 6. HERO ANIMATIONS (After loader)
// ============================================
function initHeroAnimations() {
    // Parallax effect on hero background text
    const heroBgText = document.getElementById('hero-bg-text');
    const heroImage = document.getElementById('hero-image');

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        if (heroBgText) {
            heroBgText.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
        if (heroImage && scrolled < window.innerHeight) {
            heroImage.style.transform = `translateY(${scrolled * 0.15}px) scale(${1 + scrolled * 0.0003})`;
        }
    });

    // Mouse move parallax on hero image
    const heroSection = document.querySelector('.hero');
    heroSection.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;

        if (heroImage) {
            heroImage.style.transform = `translate(${x}px, ${y}px) scale(1.05)`;
        }
    });

    heroSection.addEventListener('mouseleave', () => {
        if (heroImage) {
            heroImage.style.transform = '';
        }
    });
}

// ============================================
// 7. ANIMATED COUNTER FOR STATS
// ============================================
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');

    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const counter = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(counter);
            }
            stat.textContent = Math.floor(current);
        }, 16);
    });
}

// ============================================
// 8. SCROLL REVEAL ANIMATIONS (GSAP)
// ============================================

// Section titles reveal
gsap.utils.toArray('.reveal-text').forEach(title => {
    ScrollTrigger.create({
        trigger: title,
        start: 'top 85%',
        onEnter: () => title.classList.add('animate')
    });
});

// Project cards animation
gsap.utils.toArray('.project-card').forEach((card, i) => {
    ScrollTrigger.create({
        trigger: card,
        start: 'top 85%',
        onEnter: () => {
            setTimeout(() => card.classList.add('animate'), i * 150);
        }
    });
});

// Process items animation
gsap.utils.toArray('.process-item').forEach((item, i) => {
    ScrollTrigger.create({
        trigger: item,
        start: 'top 90%',
        onEnter: () => {
            setTimeout(() => item.classList.add('animate'), i * 100);
        }
    });
});

// Fade up animations for various elements
gsap.utils.toArray('.education-item, .skill-tag, .contact-info-item').forEach((el, i) => {
    gsap.from(el, {
        scrollTrigger: {
            trigger: el,
            start: 'top 90%',
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        delay: i * 0.05,
        ease: 'power3.out'
    });
});

// Quote block animation
gsap.from('.quote-block', {
    scrollTrigger: {
        trigger: '.quote-block',
        start: 'top 80%',
    },
    scale: 0.8,
    opacity: 0,
    duration: 1,
    ease: 'power3.out'
});

// Contact title lines animation
gsap.from('.contact-title span', {
    scrollTrigger: {
        trigger: '.contact-title',
        start: 'top 80%',
    },
    y: 100,
    opacity: 0,
    duration: 1,
    stagger: 0.15,
    ease: 'power4.out'
});

// Contact description
gsap.from('.contact-desc, .contact-freelance', {
    scrollTrigger: {
        trigger: '.contact-desc',
        start: 'top 85%',
    },
    y: 30,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: 'power3.out'
});

// Social links animation
gsap.from('.social-link', {
    scrollTrigger: {
        trigger: '.contact-socials',
        start: 'top 90%',
    },
    y: 30,
    opacity: 0,
    scale: 0.5,
    duration: 0.6,
    stagger: 0.1,
    ease: 'back.out(1.7)'
});

// ============================================
// 9. SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// 10. PROJECT CARD MOUSE MOVE EFFECT
// ============================================
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    const image = card.querySelector('.project-image');

    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        image.style.transform = `scale(1.1) translate(${x * 15}px, ${y * 15}px)`;
    });

    card.addEventListener('mouseleave', () => {
        image.style.transform = '';
    });
});

// ============================================
// 11. TEXT SPLIT ANIMATION FOR HERO NAME
// ============================================
function splitText() {
    const nameLines = document.querySelectorAll('.name-line');
    nameLines.forEach(line => {
        const text = line.textContent;
        line.innerHTML = '';
        text.split('').forEach((char, i) => {
            const span = document.createElement('span');
            span.textContent = char === ' ' ? '\u00A0' : char;
            span.style.display = 'inline-block';
            span.style.animationDelay = (1.2 + i * 0.05) + 's';
            line.appendChild(span);
        });
    });
}

// ============================================
// 12. MAGNETIC BUTTON EFFECT
// ============================================
const magneticElements = document.querySelectorAll('.nav-cta, .freelance-icon, .social-link');

magneticElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });

    el.addEventListener('mouseleave', () => {
        el.style.transform = '';
    });
});

// ============================================
// 14. PREVENT RIGHT CLICK (Optional)
// ============================================
// Uncomment if you want to disable right click
// document.addEventListener('contextmenu', e => e.preventDefault());

// ============================================
// 15. CONSOLE MESSAGE
// ============================================
console.log('%c✦ Portfolio by Jibin Yesudasan', 'color: #e63946; font-size: 20px; font-weight: bold;');
console.log('%cDesigned & Developed with ❤️', 'color: #ffffff; font-size: 12px;');

// ============================================
// 16. PROJECT DETAIL MODAL
// ============================================
const projectModal = document.getElementById('project-modal');
const modalOverlay = document.getElementById('modal-overlay');
const modalClose = document.getElementById('modal-close');
const modalNextBtn = document.getElementById('modal-next-project');

const modalElements = {
    heroImage: document.getElementById('modal-hero-image'),
    title: document.getElementById('modal-title'),
    category: document.getElementById('modal-category'),
    number: document.getElementById('modal-number'),
    client: document.getElementById('modal-client'),
    year: document.getElementById('modal-year'),
    role: document.getElementById('modal-role'),
    duration: document.getElementById('modal-duration'),
    overview: document.getElementById('modal-overview'),
    challenge: document.getElementById('modal-challenge'),
    solution: document.getElementById('modal-solution'),
    features: document.getElementById('modal-features'),
    tech: document.getElementById('modal-tech'),
    liveLink: document.getElementById('modal-live-link')
};

const allProjectCards = document.querySelectorAll('.project-card');
let currentProjectIndex = 0;

// Open modal on project card click
allProjectCards.forEach((card, index) => {
    card.addEventListener('click', (e) => {
        e.preventDefault();
        currentProjectIndex = index;
        openProjectModal(card);
    });
});

function openProjectModal(card) {
    const data = card.dataset;
    const img = card.querySelector('.project-image').src;

    // Populate modal
    modalElements.heroImage.src = img;
    modalElements.heroImage.alt = data.title;
    modalElements.title.textContent = data.title;
    modalElements.category.textContent = data.category;
    modalElements.number.textContent = card.querySelector('.project-number').textContent;
    modalElements.client.textContent = data.client;
    modalElements.year.textContent = data.year;
    modalElements.role.textContent = data.role;
    modalElements.duration.textContent = data.duration;
    modalElements.overview.textContent = data.overview;
    modalElements.challenge.textContent = data.challenge;
    modalElements.solution.textContent = data.solution;
    modalElements.liveLink.href = data.live;

    // Features
    modalElements.features.innerHTML = '';
    data.features.split('|').forEach(feature => {
        const li = document.createElement('li');
        li.textContent = feature.trim();
        modalElements.features.appendChild(li);
    });

    // Technologies
    modalElements.tech.innerHTML = '';
    data.tech.split('|').forEach(tech => {
        const span = document.createElement('span');
        span.className = 'tech-tag';
        span.textContent = tech.trim();
        modalElements.tech.appendChild(span);
    });

    // Show modal
    projectModal.classList.add('active');
    document.body.classList.add('modal-open');

    // Reset scroll
    document.querySelector('.modal-scroll').scrollTop = 0;
}

function closeProjectModal() {
    projectModal.classList.remove('active');
    document.body.classList.remove('modal-open');
}

function nextProjectModal() {
    currentProjectIndex = (currentProjectIndex + 1) % allProjectCards.length;
    openProjectModal(allProjectCards[currentProjectIndex]);
}

// Event Listeners
modalClose.addEventListener('click', closeProjectModal);
modalOverlay.addEventListener('click', closeProjectModal);
modalNextBtn.addEventListener('click', nextProjectModal);

// Keyboard controls
document.addEventListener('keydown', (e) => {
    if (!projectModal.classList.contains('active')) return;

    if (e.key === 'Escape') closeProjectModal();
    if (e.key === 'ArrowRight') nextProjectModal();
});
// Auto update year
document.getElementById('current-year').textContent = new Date().getFullYear();