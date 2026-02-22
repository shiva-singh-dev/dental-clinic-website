// ===== DOM Ready =====
document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initStickyHeader();
    initScrollTop();
    initFAQ();
    initModals();
    initContactForm();
    initFadeAnimations();
    setActiveNav();
});

// ===== Mobile Navigation =====
function initMobileNav() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (!hamburger || !navLinks) return;

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });

    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('open');
        }
    });
}

// ===== Sticky Header =====
function initStickyHeader() {
    const header = document.querySelector('.header');
    if (!header) return;
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    });
}

// ===== Scroll To Top =====
function initScrollTop() {
    const btn = document.querySelector('.scroll-top');
    if (!btn) return;
    window.addEventListener('scroll', () => {
        btn.classList.toggle('visible', window.scrollY > 400);
    });
    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ===== FAQ Accordion =====
function initFAQ() {
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            const answer = item.querySelector('.faq-answer');
            const isActive = item.classList.contains('active');

            // Close all
            document.querySelectorAll('.faq-item').forEach(i => {
                i.classList.remove('active');
                i.querySelector('.faq-answer').style.maxHeight = null;
            });

            // Open clicked
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });
}

// ===== Service Modals =====
function initModals() {
    const overlay = document.getElementById('modal-overlay');
    if (!overlay) return;

    document.querySelectorAll('[data-modal]').forEach(trigger => {
        trigger.addEventListener('click', () => {
            const id = trigger.getAttribute('data-modal');
            const data = getServiceData(id);
            overlay.querySelector('.modal h3').textContent = data.title;
            overlay.querySelector('.modal p').textContent = data.description;
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    overlay.querySelector('.modal-close').addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    function closeModal() {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function getServiceData(id) {
    const services = {
        'root-canal': {
            title: 'Root Canal Treatment',
            description: 'Our advanced root canal therapy saves damaged teeth with minimal discomfort. Using state-of-the-art rotary instruments and apex locators, we ensure precise cleaning and sealing of root canals. The procedure is virtually painless with modern anesthesia techniques, and most treatments are completed in a single visit.'
        },
        'whitening': {
            title: 'Teeth Whitening',
            description: 'Achieve a dazzling smile with our professional whitening services. We offer both in-office power whitening that delivers results in just one hour, and custom take-home kits for gradual whitening. Our treatments use safe, enamel-friendly gels that can lighten your teeth by up to 8 shades.'
        },
        'braces': {
            title: 'Braces & Aligners',
            description: 'Straighten your teeth with our range of orthodontic solutions. Choose from traditional metal braces, discreet ceramic braces, or invisible clear aligners. Our orthodontic specialists create personalized treatment plans using 3D digital scanning technology for the perfect smile alignment.'
        },
        'implants': {
            title: 'Dental Implants',
            description: 'Replace missing teeth with permanent, natural-looking dental implants. Our implant specialists use titanium posts that fuse with your jawbone, providing a strong foundation for custom-made crowns. With a success rate of over 97%, implants are the gold standard for tooth replacement.'
        },
        'smile-makeover': {
            title: 'Smile Makeover',
            description: 'Transform your entire smile with our comprehensive makeover packages. Combining veneers, whitening, contouring, and bonding, we create your dream smile. Our digital smile design process lets you preview your results before treatment begins, ensuring complete satisfaction.'
        },
        'kids': {
            title: 'Kids Dentistry',
            description: 'We make dental visits fun and fear-free for children! Our pediatric dental services include preventive care, fluoride treatments, sealants, and gentle restorations. Our child-friendly environment with games and rewards helps build positive dental habits from an early age.'
        }
    };
    return services[id] || { title: 'Service', description: 'Details coming soon.' };
}

// ===== Contact Form Validation =====
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;

        // Clear previous errors
        form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
        form.querySelectorAll('.error-msg').forEach(el => el.remove());

        const name = form.querySelector('#name');
        const phone = form.querySelector('#phone');
        const message = form.querySelector('#message');

        if (!name.value.trim() || name.value.trim().length < 2) {
            showError(name, 'Please enter your full name');
            valid = false;
        }

        const phoneRegex = /^[0-9]{10,15}$/;
        if (!phoneRegex.test(phone.value.replace(/[\s\-\+]/g, ''))) {
            showError(phone, 'Please enter a valid phone number');
            valid = false;
        }

        if (!message.value.trim() || message.value.trim().length < 10) {
            showError(message, 'Message must be at least 10 characters');
            valid = false;
        }

        if (valid) {
            const btn = form.querySelector('button[type="submit"]');
            btn.textContent = '✓ Message Sent!';
            btn.style.background = '#34a853';
            form.reset();
            setTimeout(() => {
                btn.textContent = 'Send Message';
                btn.style.background = '';
            }, 3000);
        }
    });

    function showError(input, msg) {
        input.classList.add('error');
        const err = document.createElement('div');
        err.className = 'error-msg';
        err.textContent = msg;
        input.parentElement.appendChild(err);
    }
}

// ===== Fade-in Animations =====
function initFadeAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

// ===== Active Nav Link =====
function setActiveNav() {
    const page = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === page || (page === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}
