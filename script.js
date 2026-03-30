/**
 * Jan Galba - Senior Expert Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    // Remove no-js class from body
    document.body.classList.remove('no-js');

    // Cursor Glow Follow
    const cursor = document.querySelector('.cursor-glow');
    if (cursor) {
        document.addEventListener('mousemove', (e) => {
            requestAnimationFrame(() => {
                cursor.style.left = e.clientX + 'px';
                cursor.style.top = e.clientY + 'px';
            });
        });
    }

    // Reveal on Scroll using [data-reveal] attribute
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Initialize reveal elements
    const revealElements = document.querySelectorAll('[data-reveal]');
    if (revealElements.length > 0) {
        revealElements.forEach(el => {
            observer.observe(el);
        });
    } else {
        // Fallback if no elements found or observer fails
        console.warn('No reveal elements found or observer failed.');
    }

    // Header Scroll Effect
    const header = document.querySelector('header nav');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.style.padding = '12px 32px';
                header.style.background = 'rgba(10, 10, 10, 0.9)';
            } else {
                header.style.padding = '24px 32px';
                header.style.background = 'rgba(10, 10, 10, 0.7)';
            }
        });
    }

    // Form Handling
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const status = document.getElementById('form-status');
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerText = 'ODESÍLÁM...';
            }
            
            // Simulate API call
            setTimeout(() => {
                if (status) {
                    status.style.display = 'block';
                    status.innerText = 'DÍKY! VAŠE ZPRÁVA JE NA CESTĚ. OZVU SE VÁM CO NEJDŘÍVE.';
                    status.style.color = 'var(--accent)';
                }
                contactForm.reset();
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerText = 'ZPRÁVA ODESLÁNA';
                }
            }, 1500);
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
