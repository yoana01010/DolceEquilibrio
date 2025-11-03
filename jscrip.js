document.addEventListener('DOMContentLoaded', function() {

    // --- Función de Debounce (para optimizar eventos como scroll y resize) ---
    function debounce(func, delay) {
        let timeout;
        return function(...args) {
            const context = this;
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(context, args), delay);
        };
    }

    // ...existing code...
const translations = {
    floto: {
        es: {
            
            ul: [
                "Inicio",
                "¿Qué es?",
                "Causas",
                "Control",
                "Importancia",
                "Testimonios",
                "Contacto"
            ]
        },
        en: {
            
            ul: [
                "Home",
                "What is Diabetes?",
                "Causes",
                "Control",
                "Importance",
                "Testimonials",
                "Contact"
            ]
        }
    },
    inicio: {
        es: {
            h1: "¿Qué es la Diabetes?",
            p: "Conoce los aspectos esenciales sobre la diabetes y cómo afecta la vida diaria.",
            indicator: "Desplázate para conocer más"
        },
        en: {
            h1: "What is Diabetes?",
            p: "Learn the essentials about diabetes and how it affects daily life.",
            indicator: "Scroll to learn more"
        }
    },
    problema: {
        es: {
            h2: "¿Qué es la Diabetes?",
            p: "La diabetes es una enfermedad crónica que se caracteriza por niveles elevados de glucosa (azúcar) en la sangre. Esto ocurre cuando el cuerpo no produce suficiente insulina o no la utiliza de manera eficiente.",
            h3: "Tipos de Diabetes",
            ul: [
                "Diabetes tipo 1: El cuerpo no produce insulina.",
                "Diabetes tipo 2: El cuerpo no utiliza bien la insulina.",
                "Diabetes gestacional: Aparece durante el embarazo."
            ]
        },
        en: {
            h2: "What is Diabetes?",
            p: "Diabetes is a chronic disease characterized by high levels of glucose (sugar) in the blood. This happens when the body does not produce enough insulin or does not use it efficiently.",
            h3: "Types of Diabetes",
            ul: [
                "Type 1 Diabetes: The body does not produce insulin.",
                "Type 2 Diabetes: The body does not use insulin properly.",
                "Gestational Diabetes: Appears during pregnancy."
            ]
        }
    },
    causas: {
        es: {
            h2: "Causas de la Diabetes",
            items: [
                { h4: "Factores genéticos", p: "La predisposición familiar aumenta el riesgo de desarrollar diabetes." },
                { h4: "Estilo de vida", p: "La falta de actividad física y una alimentación poco saludable pueden contribuir al desarrollo de la enfermedad." },
                { h4: "Obesidad", p: "El exceso de peso es un factor de riesgo importante, especialmente para la diabetes tipo 2." },
                { h4: "Otros factores", p: "La edad avanzada, el estrés y ciertas condiciones médicas también pueden influir." }
            ]
        },
        en: {
            h2: "Causes of Diabetes",
            items: [
                { h4: "Genetic factors", p: "Family predisposition increases the risk of developing diabetes." },
                { h4: "Lifestyle", p: "Lack of physical activity and unhealthy eating can contribute to the disease." },
                { h4: "Obesity", p: "Excess weight is an important risk factor, especially for type 2 diabetes." },
                { h4: "Other factors", p: "Older age, stress, and certain medical conditions can also influence." }
            ]
        }
    },
    solucion: {
        es: {
            h3: "Control de la Diabetes",
            p: "El control adecuado de la diabetes implica monitorear los niveles de glucosa, seguir las indicaciones médicas y mantener hábitos saludables. La educación y el seguimiento regular son fundamentales para prevenir complicaciones."
        },
        en: {
            h3: "Diabetes Control",
            p: "Proper diabetes control involves monitoring glucose levels, following medical advice, and maintaining healthy habits. Education and regular follow-up are essential to prevent complications."
        }
    },
    beneficios: {
        es: {
            h2: "Importancia del Control de la Diabetes",
            items: [
                { h4: "Prevención de complicaciones", p: "Un buen control ayuda a evitar problemas en órganos como riñones, ojos y corazón." },
                { h4: "Mejor calidad de vida", p: "Las personas con diabetes pueden llevar una vida activa y saludable con el manejo adecuado." },
                { h4: "Reducción de riesgos", p: "Disminuye la probabilidad de infecciones y otras enfermedades asociadas." },
                { h4: "Bienestar emocional", p: "El conocimiento y el autocuidado contribuyen a una mejor salud mental y emocional." }
            ]
        },
        en: {
            h2: "Importance of Diabetes Control",
            items: [
                { h4: "Prevention of complications", p: "Good control helps avoid problems in organs such as kidneys, eyes, and heart." },
                { h4: "Better quality of life", p: "People with diabetes can lead an active and healthy life with proper management." },
                { h4: "Risk reduction", p: "Reduces the likelihood of infections and other associated diseases." },
                { h4: "Emotional well-being", p: "Knowledge and self-care contribute to better mental and emotional health." }
            ]
        }
    },
    testimonios: {
        es: {
            h3: "Testimonios",
            p1: '"Vivir con diabetes me ha enseñado la importancia de cuidar mi salud día a día." - Ana P.',
            p2: '"El apoyo médico y la información adecuada han sido clave para mi bienestar." - José L.'
        },
        en: {
            h3: "Testimonials",
            p1: '"Living with diabetes has taught me the importance of taking care of my health every day." - Ana P.',
            p2: '"Medical support and proper information have been key to my well-being." - José L.'
        }
    },
    contacto: {
        es: {
            h2: "Recibe Más Información",
            p: "Explora recursos y consejos para personas con diabetes. Estamos aquí para brindarte apoyo y orientación.",
            btn: "Saber Más"
        },
        en: {
            h2: "Get More Information",
            p: "Explore resources and tips for people with diabetes. We are here to support and guide you.",
            btn: "Learn More"
        }
    }
};
// ...existing code...

    const sectionMap = {
        floto: function (lang) {
        // Cambia los textos de los enlaces del menú
        const links = document.querySelectorAll("#main-nav ul li a");
        translations.floto[lang].ul.forEach((txt, i) => {
            links[i].textContent = txt;
        });
    },

// ...existing code...
    inicio: function(lang) {
        document.querySelector("#inicio h1").textContent = translations.inicio[lang].h1;
        document.querySelector("#inicio .subtitle").textContent = translations.inicio[lang].p;
        document.querySelector("#inicio .scroll-indicator span").textContent = translations.inicio[lang].indicator;
    },
    problema: function(lang) {
        const sec = document.getElementById("problema");
        sec.querySelector("h2").textContent = translations.problema[lang].h2;
        sec.querySelector("p").textContent = translations.problema[lang].p;
        sec.querySelector("h3").textContent = translations.problema[lang].h3;
        const ul = sec.querySelector("ul");
        ul.innerHTML = "";
        translations.problema[lang].ul.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item;
            ul.appendChild(li);
        });
    },
    causas: function(lang) {
        const sec = document.getElementById("causas");
        sec.querySelector("h2").textContent = translations.causas[lang].h2;
        const items = sec.querySelectorAll(".feature-item");
        translations.causas[lang].items.forEach((item, i) => {
            items[i].querySelector("h4").textContent = item.h4;
            items[i].querySelector("p").textContent = item.p;
        });
    },
    solucion: function(lang) {
        const sec = document.getElementById("solucion");
        sec.querySelector("h3").textContent = translations.solucion[lang].h3;
        sec.querySelector("p").textContent = translations.solucion[lang].p;
    },
    beneficios: function(lang) {
        const sec = document.getElementById("beneficios");
        sec.querySelector("h2").textContent = translations.beneficios[lang].h2;
        const items = sec.querySelectorAll(".feature-item");
        translations.beneficios[lang].items.forEach((item, i) => {
            items[i].querySelector("h4").textContent = item.h4;
            items[i].querySelector("p").textContent = item.p;
        });
    },
    testimonios: function(lang) {
        const sec = document.getElementById("testimonios");
        sec.querySelector("h3").textContent = translations.testimonios[lang].h3;
        const ps = sec.querySelectorAll(".parallax-content p");
        ps[0].textContent = translations.testimonios[lang].p1;
        ps[1].textContent = translations.testimonios[lang].p2;
    },
    contacto: function(lang) {
        const sec = document.getElementById("contacto");
        sec.querySelector("h2").textContent = translations.contacto[lang].h2;
        sec.querySelector("p").textContent = translations.contacto[lang].p;
        sec.querySelector(".cta-button").textContent = translations.contacto[lang].btn;
    }
};

document.querySelectorAll(".translate-btn").forEach(btn => {
    btn.langState = "es";
    btn.addEventListener("click", function() {
        this.langState = this.langState === "es" ? "en" : "es";
        sectionMap[this.dataset.section](this.langState);
    });
});


    // --- Módulo de Navegación ---
    const NavigationManager = (function() {
        const nav = document.getElementById('main-nav');
        const navLinks = document.querySelectorAll('#main-nav ul li a');
        const heroSection = document.getElementById('inicio'); // Usado para detectar el scroll inicial

        function handleScroll() {
            if (window.scrollY > heroSection.offsetHeight / 2) { // Si hemos scrolleado más de la mitad del hero
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        }

        function smoothScroll(targetId) {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Obtenemos la posición superior del elemento y restamos la altura del navegador fijo
                const offsetTop = targetElement.getBoundingClientRect().top + window.scrollY - nav.offsetHeight;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth' // Desplazamiento suave nativo
                });
            }
        }

        function init() {
            // Manejar el scroll para cambiar el estilo del navegador
            window.addEventListener('scroll', debounce(handleScroll, 50)); // Debounce para optimizar

            // Manejar el clic en los enlaces del navegador para desplazamiento suave
            navLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault(); // Prevenir el comportamiento por defecto del enlace (salto instantáneo)
                    smoothScroll(this.getAttribute('href'));
                });
            });

            // Llamar al inicio para establecer el estado inicial del navegador
            handleScroll();
        }

        return { init };
    })();

    // --- Módulo de Parallax ---
    const ParallaxManager = (function() {
        const sections = document.querySelectorAll('.parallax-section');
        let animationFrameId = null;

        function updateParallax() {
            let scrollY = window.pageYOffset;

            sections.forEach(section => {
                const speed = parseFloat(section.dataset.speed || 0);
                section.style.backgroundPositionY = -(scrollY * speed) + 'px';
            });

            animationFrameId = requestAnimationFrame(updateParallax);
        }

        function init() {
            if (window.innerWidth > 768) {
                updateParallax();
            } else {
                sections.forEach(section => {
                    section.style.backgroundAttachment = 'scroll';
                    section.style.backgroundPositionY = 'center';
                });
            }

            window.addEventListener('resize', debounce(() => {
                if (window.innerWidth > 768 && !animationFrameId) {
                    init();
                } else if (window.innerWidth <= 768 && animationFrameId) {
                    cancelAnimationFrame(animationFrameId);
                    animationFrameId = null;
                    sections.forEach(section => {
                        section.style.backgroundAttachment = 'scroll';
                        section.style.backgroundPositionY = 'center';
                    });
                }
            }, 250));
        }

        return { init };
    })();

    // --- Módulo de Cursor Personalizado ---
    const CustomCursor = (function() {
        const cursor = document.querySelector('.custom-cursor');
        let cursorX = 0, cursorY = 0;
        let targetX = 0, targetY = 0;
        const speed = 0.4;
        let animationFrameId = null;

        function animateCursor() {
            if (!cursor) return;
            cursorX += (targetX - cursorX) * speed;
            cursorY += (targetY - cursorY) * speed;
            cursor.style.left = cursorX + 'px';
            cursor.style.top = cursorY + 'px';
            requestAnimationFrame(animateCursor);
        }
        function showCursor() {
        if (cursor) cursor.style.display = 'block';
    }

    function hideCursor() {
        if (cursor) cursor.style.display = 'none';
   }

        function init() {
            if (!cursor) return;
            if (window.innerWidth > 768) {
                document.addEventListener('mousemove', (e) => {
                    targetX = e.clientX;
                    targetY = e.clientY;
                    showCursor();
                });

                document.addEventListener('mousedown', () => cursor.classList.add('active'));
                document.addEventListener('mouseup', () => cursor.classList.remove('active'));

                animateCursor();
                } else {
            hideCursor();
            if (animationFrameId) cancelAnimationFrame(animationFrameId);
        }
    }
    return { init };
})();

    // --- Módulo de Animación de Texto de Encabezado ---
    const HeroTextAnimator = (function() {
        const heroTextElement = document.getElementById('hero-text');
        const textToAnimate = "Bienvenido a la Experiencia";
        let charIndex = 0;
        const typingSpeed = 70;
        const initialDelay = 500;

        function typeWriter() {
            if (charIndex < textToAnimate.length) {
                heroTextElement.textContent += textToAnimate.charAt(charIndex);
                charIndex++;
                setTimeout(typeWriter, typingSpeed);
            } else {
                setTimeout(() => {
                    heroTextElement.classList.add('is-visible');
                    document.querySelector('.subtitle').classList.add('is-visible');
                }, 500);
            }
        }

        function init() {
            heroTextElement.textContent = '';
            setTimeout(typeWriter, initialDelay);
        }
        return { init };
    })();

    // --- Módulo de Scroll Reveal ---
    const ScrollReveal = (function() {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        function handleIntersect(entries, observer) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }

        function init() {
            const observer = new IntersectionObserver(handleIntersect, observerOptions);
            const fadeElements = document.querySelectorAll('.fade-in-section, .feature-item');
            fadeElements.forEach(el => observer.observe(el));
        }
        return { init };
    })();

    // --- Inicialización de todos los módulos ---
    NavigationManager.init(); // navegador!
    ParallaxManager.init();
    CustomCursor.init();
    HeroTextAnimator.init();
    ScrollReveal.init();

    // Evento para el botón CTA
    document.querySelector('.cta-button').addEventListener('click', function() {
        window.location.href = 'Ejercicio 1.html';
    });
});
