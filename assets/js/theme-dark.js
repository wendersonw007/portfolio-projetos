/* Shared behaviour for the dark "glass" theme pages
   (index.html, automacao-details.html, jmeter-details.html, qa-automacao-leilao-details.html) */

document.addEventListener('DOMContentLoaded', () => {

    // Smooth scroll for in-page anchors (href="#id")
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            const target = targetId.length > 1 ? document.querySelector(targetId) : null;
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Fade-in sections as they enter the viewport
    const sections = document.querySelectorAll('section');
    if (sections.length) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-visible');
                }
            });
        }, { threshold: 0.1 });

        sections.forEach(section => {
            section.classList.add('reveal');
            observer.observe(section);
        });
    }

    // Highlight the current section's nav link while scrolling
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    if (navLinks.length) {
        window.addEventListener('scroll', () => {
            let current = "";
            document.querySelectorAll('section[id]').forEach((section) => {
                if (window.pageYOffset >= section.offsetTop - 120) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach((link) => {
                link.classList.remove('text-primary', 'font-bold', 'border-b-2', 'border-primary', 'pb-1');
                link.classList.add('text-on-surface-variant');
                if (current && link.getAttribute('href') === `#${current}`) {
                    link.classList.add('text-primary', 'font-bold', 'border-b-2', 'border-primary', 'pb-1');
                    link.classList.remove('text-on-surface-variant');
                }
            });
        });
    }
});

// Accordion used on project detail pages
function toggleAccordion(button) {
    const item = button.parentElement;
    const isActive = item.classList.contains('accordion-active');

    item.parentElement.querySelectorAll('.accordion-item').forEach(el => {
        el.classList.remove('accordion-active');
    });

    if (!isActive) {
        item.classList.add('accordion-active');
    }
}
