// Animation au scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observer tous les éléments avec animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.intro-card, .skill-icon, .avatar-container, .tag, .project-card, .tool-icon');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Gestion du bouton contact
    const btnContact = document.querySelector('.btn-contact');
    if (btnContact) {
        btnContact.addEventListener('click', () => {
            // Remplacer par votre email ou lien de contact
            window.location.href = 'mailto:kenzo@example.com';
        });
    }

    // Gestion du bouton projets
    const btnProjets = document.querySelector('.btn-projects');
    if (btnProjets) {
        btnProjets.addEventListener('click', () => {
            // Remplacer par votre page projets
            alert('Redirection vers la page projets');
        });
    }

    // Animation des cartes de compétences
    const skillIcons = document.querySelectorAll('.skill-icon, .tool-icon');
    skillIcons.forEach((icon, index) => {
        setTimeout(() => {
            icon.style.opacity = '1';
            icon.style.transform = 'translateY(0)';
        }, index * 100);
    });

    // Animation des tags
    const tags = document.querySelectorAll('.tag');
    tags.forEach((tag, index) => {
        setTimeout(() => {
            tag.style.opacity = '1';
            tag.style.transform = 'translateX(0)';
        }, index * 150);
    });

    // Effet parallaxe léger sur l'avatar
    const avatar = document.querySelector('.avatar-container');
    if (avatar) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.3;
            avatar.style.transform = `translateY(${rate}px)`;
        });
    }

    // Animation au hover des cartes de projet
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
            this.style.boxShadow = '0 10px 30px rgba(74, 95, 255, 0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = 'none';
        });
    });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});