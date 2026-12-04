// MENU HAMBURGER
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const isOpen = navLinks.classList.contains('active');
    hamburger.setAttribute('aria-expanded', String(isOpen));
    hamburger.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
});

// Fermer le menu au clic sur un lien
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-label', 'Ouvrir le menu');
    });
});

// FORMULAIRE DE CONTACT
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = e.target.querySelectorAll('input, textarea');
    const [name, email, subject, message] = [...fields].map(field => field.value.trim());
    const body = `Nom : ${name}%0D%0AEmail : ${email}%0D%0A%0D%0A${encodeURIComponent(message)}`;
    window.location.href = `mailto:dachelinedesir95@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    e.target.reset();
});

document.getElementById('year').textContent = new Date().getFullYear();

// ANIMATION D'APPARITION AU SCROLL
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    fadeObserver.observe(section);
});