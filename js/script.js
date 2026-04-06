// NAV SCROLL
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
});

// HAMBURGER
const hamburger = document.getElementById('hamburger');
const overlay = document.getElementById('nav-overlay');
if (hamburger && overlay) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        overlay.classList.toggle('open');
        document.body.style.overflow = overlay.classList.contains('open') ? 'hidden' : '';
    });
    overlay.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            hamburger.classList.remove('open');
            overlay.classList.remove('open');
            document.body.style.overflow = '';
        });
    });
}

// REVEAL ON SCROLL
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
reveals.forEach(el => observer.observe(el));

// SMOOTH ANCHOR SCROLL
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// FORM SUBMIT
const form = document.getElementById('contato-form');
if (form) {
    form.addEventListener('submit', e => {
        e.preventDefault();
        if (form._hp && form._hp.value) return;
        const nome = form.nome?.value.trim();
        const email = form.email?.value.trim();
        const mensagem = form.mensagem?.value.trim();
        if (!nome || !email || !mensagem) return;
        const successDiv = document.getElementById('form-success');
        if (successDiv) {
            successDiv.style.display = 'block';
        }
        form.reset();
        setTimeout(() => {
            if (successDiv) successDiv.style.display = 'none';
        }, 5000);
    });
}

// ACTIVE NAV LINK ON SCROLL
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 100) current = s.id;
    });
    document.querySelectorAll('.nav-links a').forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + current ? 'var(--white)' : '';
    });
});