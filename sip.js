const traducciones = {
    "int-btn": {
        es: { ul: ["Inicio", "Recetas", "Consejos", "Contacto"] },
        en: { ul: ["Home", "Recipes", "Tips", "Contact"] }
    },
    banner: {
        es: "Recetas Diabéticas",
        en: "Diabetic Recipes"
    },
    intro: {
        es: {
            h1: "Bienvenido a Recetas Diabéticas",
            p: "Aquí encontrarás una selección de recetas deliciosas, fáciles y especialmente pensadas para quienes buscan cuidar su salud y mantener niveles de glucosa estables. Nuestro objetivo es ayudarte a disfrutar de la comida sin preocupaciones, con ingredientes frescos y consejos prácticos para una alimentación equilibrada. ¡Descubre cómo comer rico y saludable cada día!"
        },
        en: {
            h1: "Welcome to Diabetic Recipes",
            p: "Here you will find a selection of delicious, easy recipes specially designed for those who want to take care of their health and maintain stable glucose levels. Our goal is to help you enjoy food without worries, with fresh ingredients and practical tips for a balanced diet. Discover how to eat tasty and healthy every day!"
        }
    },
    info1: {
        es: {
            h2: "Consejos para Preparar Recetas Saludables para Personas Diabéticas",
            h3: "Consejo Destacado: Elige Ingredientes Frescos y Naturales",
            p: "Descubre cómo cocinar platillos deliciosos y saludables, ideales para mantener niveles de glucosa estables. Aquí te compartimos recomendaciones para elegir ingredientes y técnicas de cocina que favorecen una alimentación balanceada.",
            ul: [
                "Prefiere verduras frescas y de temporada",
                "Elige proteínas magras como pollo, pescado o pavo",
                "Utiliza aceites saludables como el de oliva extra virgen",
                "Evita productos procesados y altos en sodio"
            ]
        },
        en: {
            h2: "Tips for Preparing Healthy Recipes for Diabetic People",
            h3: "Featured Tip: Choose Fresh and Natural Ingredients",
            p: "Discover how to cook delicious and healthy dishes, ideal for maintaining stable glucose levels. Here we share recommendations for choosing ingredients and cooking techniques that promote a balanced diet.",
            ul: [
                "Prefer fresh, seasonal vegetables.",
                "Choose lean proteins like chicken, fish, or turkey.",
                "Use healthy oils like extra virgin olive oil.",
                "Avoid processed products high in sodium."
            ]
        }
    },
    info2: {
        es: {
            h1: "Beneficios de Cocinar en Casa",
            p: "Cocinar en casa te permite controlar los ingredientes y reducir el consumo de azúcares y grasas no saludables. ¡Haz de la cocina tu aliada para una vida más sana!"
        },
        en: {
            h1: "Benefits of Cooking at Home",
            p: "Cooking at home allows you to control the ingredients and reduce the consumption of unhealthy sugars and fats. Make the kitchen your ally for a healthier life!"
        }
    },
    info3: {
        es: {
            h4: "Recomendaciones para Cocinar Saludable",
            ul: [
                "Usa métodos de cocción como hornear, asar o cocer al vapor",
                "Agrega hierbas y especias para dar sabor sin azúcar",
                "Incluye fibra en tus recetas con legumbres y cereales integrales",
                "Lee las etiquetas de los alimentos antes de usarlos"
            ]
        },
        en: {
            h4: "Recommendations for Healthy Cooking",
            ul: [
                "Use cooking methods like baking, roasting, or steaming",
                "Add herbs and spices for flavor without sugar",
                "Include fiber in your recipes with legumes and whole grains",
                "Read food labels before using them"
            ]
        }
    }
};

let idioma = 'es'; // idioma global (si quieres traducir toda la página)

// Actualiza textos de toda la página según 'idioma'
function updateTexts() {
    // Banner
    const banner = document.getElementById('banner-title');
    if (banner) banner.textContent = traducciones.banner[idioma];

    // Intro
    const introH1 = document.querySelector('.intro h1');
    if (introH1) introH1.textContent = traducciones.intro[idioma].h1;
    const introP = document.getElementById('intro-text');
    if (introP) introP.textContent = traducciones.intro[idioma].p;
    const introBtn = document.getElementById('intro-btn');
    if (introBtn) introBtn.textContent = idioma.toUpperCase();

    // Info1
    const infoH2 = document.querySelector('#section-info1 h2');
    if (infoH2) infoH2.textContent = traducciones.info1[idioma].h2;
    const infoH3 = document.querySelector('#section-info1 h3');
    if (infoH3) infoH3.textContent = traducciones.info1[idioma].h3;
    const info1P = document.getElementById('info1-text');
    if (info1P) info1P.textContent = traducciones.info1[idioma].p;
    const info1Ul = document.querySelector('#section-info1 ul');
    if (info1Ul) {
        info1Ul.innerHTML = '';
        traducciones.info1[idioma].ul.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            info1Ul.appendChild(li);
        });
    }
    const info1Btn = document.getElementById('info1-btn');
    if (info1Btn) info1Btn.textContent = idioma.toUpperCase();

    // Info2
    const info2H1 = document.querySelector('#section-info2 h1');
    if (info2H1 && traducciones.info2[idioma].h1) info2H1.textContent = traducciones.info2[idioma].h1;
    const info2P = document.getElementById('info2-text');
    if (info2P) info2P.textContent = traducciones.info2[idioma].p;
    const info2Btn = document.getElementById('info2-btn');
    if (info2Btn) info2Btn.textContent = idioma.toUpperCase();

    // Menú navegación
    const navLinks = document.querySelectorAll('.nav-links li a');
    const ul = traducciones["int-btn"][idioma].ul;
    navLinks.forEach((a, i) => {
        if (ul[i]) a.textContent = ul[i];
    });
    const intBtn = document.getElementById('int-btn');
    if (intBtn) intBtn.textContent = idioma.toUpperCase();

    // Info3 (compatibiliza h4 en ES y h1 en EN)
    const info3Data = traducciones.info3[idioma] || {};
    const info3H4 = document.querySelector('#section-info3 h4');
    const info3H1 = document.querySelector('#section-info3 h1');
    // rellenar ambos si existe contenido (usar fallback h4 <-> h1)
    if (info3H4 && (info3Data.h4 || info3Data.h1)) info3H4.textContent = info3Data.h4 || info3Data.h1;
    if (info3H1 && (info3Data.h1 || info3Data.h4)) info3H1.textContent = info3Data.h1 || info3Data.h4;
    const info3Ul = document.querySelector('#section-info3 ul');
    if (info3Ul) {
        info3Ul.innerHTML = '';
        (info3Data.ul || []).forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            info3Ul.appendChild(li);
        });
    }
    const info3Btn = document.getElementById('info3-btn');
    if (info3Btn) info3Btn.textContent = idioma.toUpperCase();
}

// Toggle global (queda por compatibilidad)
function toggleIdioma() {
    idioma = (idioma === 'es') ? 'en' : 'es';
    updateTexts();
}

// Mapa para traducción por sección (cada botón cambia sólo su sección)
const sectionMap = {
    "int-btn": function(lang) {
        const navLinks = document.querySelectorAll('.nav-links li a');
        const arr = traducciones["int-btn"][lang].ul;
        navLinks.forEach((a, i) => { if (arr[i]) a.textContent = arr[i]; });
        const btn = document.getElementById('int-btn');
        if (btn) btn.textContent = lang.toUpperCase();
    },
    "intro": function(lang) {
        const h1 = document.querySelector('.intro h1');
        if (h1) h1.textContent = traducciones.intro[lang].h1;
        const p = document.getElementById('intro-text');
        if (p) p.textContent = traducciones.intro[lang].p;
        const btn = document.getElementById('intro-btn');
        if (btn) btn.textContent = lang.toUpperCase();
    },
    "info1": function(lang) {
        const h2 = document.querySelector('#section-info1 h2');
        if (h2) h2.textContent = traducciones.info1[lang].h2;
        const h3 = document.querySelector('#section-info1 h3');
        if (h3) h3.textContent = traducciones.info1[lang].h3;
        const p = document.getElementById('info1-text');
        if (p) p.textContent = traducciones.info1[lang].p;
        const ul = document.querySelector('#section-info1 ul');
        if (ul) {
            ul.innerHTML = '';
            traducciones.info1[lang].ul.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                ul.appendChild(li);
            });
        }
        const btn = document.getElementById('info1-btn');
        if (btn) btn.textContent = lang.toUpperCase();
    },
    "info2": function(lang) {
        const h1 = document.querySelector('#section-info2 h1');
        if (h1 && traducciones.info2[lang].h1) h1.textContent = traducciones.info2[lang].h1;
        const p = document.getElementById('info2-text');
        if (p) p.textContent = traducciones.info2[lang].p;
        const btn = document.getElementById('info2-btn');
        if (btn) btn.textContent = lang.toUpperCase();
    },
    "info3": function(lang) {
        const data = traducciones.info3[lang] || {};
        const h4 = document.querySelector('#section-info3 h4');
        const h1 = document.querySelector('#section-info3 h1');
        if (h4 && data.h4) h4.textContent = data.h4;
        if (h1 && data.h1) h1.textContent = data.h1;
        // si no hay h1/h4 en los datos, usar fallback
        if (h4 && !data.h4 && data.h1) h4.textContent = data.h1;
        if (h1 && !data.h1 && data.h4) h1.textContent = data.h4;
        const ul = document.querySelector('#section-info3 ul');
        if (ul) {
            ul.innerHTML = '';
            (data.ul || []).forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                ul.appendChild(li);
            });
        }
        const btn = document.getElementById('info3-btn');
        if (btn) btn.textContent = lang.toUpperCase();
    }
};

// Inicialización: ejecutar tras DOM ready para asegurar que los botones existen
document.addEventListener('DOMContentLoaded', () => {
    // inicializa toda la página con el idioma global actual
    updateTexts();

    // attach listeners a cada botón por sección
    document.querySelectorAll('.translate-btn').forEach(btn => {
        // estado por botón (puede empezar en 'es' o detectar texto actual)
        btn.dataset.lang = 'es';
        btn.addEventListener('click', function() {
            const prev = this.dataset.lang || 'es';
            const next = (prev === 'es') ? 'en' : 'es';
            this.dataset.lang = next;
            const section = this.dataset.section;
            if (section === 'all') {
                idioma = next;
                updateTexts();
            } else if (section && sectionMap[section]) {
                sectionMap[section](next);
            }
        });
    });
});