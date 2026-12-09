// ===== Primera Iglesia Bautista de Quivicán - JavaScript =====

document.addEventListener('DOMContentLoaded', () => {
    // Número de contacto (formato internacional sin +, espacios ni guiones)
    const PHONE_NUMBER = '15028218893';
    const DEFAULT_MESSAGE = 'Hola, me gustaría saber más sobre la Primera Iglesia Bautista de Quivicán';

    // ===== Smooth scroll para enlaces internos =====
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===== Header con sombra al hacer scroll =====
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            header.style.boxShadow = '0 4px 30px rgba(44, 74, 124, 0.15)';
        } else {
            header.style.boxShadow = '0 2px 20px rgba(44, 74, 124, 0.08)';
        }
    });

    // ===== Animación de aparición al hacer scroll =====
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card, .ministry-card, .about-card, .contact-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // ===== Manejo de enlaces de WhatsApp =====
    document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (!href.includes('?text=')) {
                e.preventDefault();
                window.open(
                    `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`,
                    '_blank'
                );
            }
        });
    });

    // ===== Detectar clics en botón de llamar =====
    document.querySelectorAll('a[href^="tel:"]').forEach(link => {
        link.addEventListener('click', () => {
            console.log('📞 Iniciando llamada...');
        });
    });

    // ===== Año dinámico en el footer =====
    const footerCopy = document.querySelector('.footer-copy');
    if (footerCopy) {
        const currentYear = new Date().getFullYear();
        footerCopy.textContent = `© ${currentYear} Primera Iglesia Bautista de Quivicán. Todos los derechos reservados.`;
    }

    // ===== Efecto de rotación de versículos en el hero (opcional) =====
    const verses = [
        { text: '"Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar."', ref: 'Mateo 11:28' },
        { text: '"Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito..."', ref: 'Juan 3:16' },
        { text: '"Jehová es mi pastor; nada me faltará."', ref: 'Salmo 23:1' },
        { text: '"Todo lo puedo en Cristo que me fortalece."', ref: 'Filipenses 4:13' },
        { text: '"El Señor es mi luz y mi salvación; ¿de quién temeré?"', ref: 'Salmo 27:1' }
    ];

    const heroVerse = document.querySelector('.hero-verse');
    if (heroVerse) {
        let currentVerse = 0;
        setInterval(() => {
            currentVerse = (currentVerse + 1) % verses.length;
            heroVerse.style.opacity = '0';
            setTimeout(() => {
                heroVerse.textContent = `${verses[currentVerse].text} — ${verses[currentVerse].ref}`;
                heroVerse.style.opacity = '0.95';
            }, 400);
        }, 7000);
    }

    console.log('✝ Primera Iglesia Bautista de Quivicán - Página cargada correctamente');
});