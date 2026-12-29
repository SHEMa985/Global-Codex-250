import { supabase } from "./supabase-client.js";
const translations = {

    en: {
        announcement: "Welcome to GLOBAL CODEX 250 — Your Digital Learning Hub",
        home: "Home",
        social: "Social Media",
        web: "Web Development",
        apps: "Mobile Apps",
        about: "About",
        contact: "Contact",

        tag: "THE FUTURE IS DIGITAL",
        heroTitle: 'Discover Technology. <span>Build Your Future.</span>',
        heroDescription: "Explore social media strategies, learn web development and discover mobile app development with GLOBAL CODEX 250.",
        start: "Start Learning →",
        explore: "Explore Topics",

        introLabel: "WELCOME TO OUR WORLD",
        introTitle: "Knowledge That Moves You Forward.",
        introText: "We make digital knowledge accessible through practical, understandable and informative learning resources.",

        courseLabel: "EXPLORE OUR KNOWLEDGE",
        courseTitle: "Choose Your Learning Path",

        socialTitle: "Social Media Tips",
        socialText: "Learn social media strategies, content creation, audience growth and digital branding.",

        webTitle: "Web Development",
        webText: "Learn HTML, CSS, JavaScript and create professional websites.",

        appsTitle: "Mobile App Development",
        appsText: "Discover Android and iOS app development, tools and programming concepts.",

        readMore: "Explore More →",

        whyLabel: "WHY GLOBAL CODEX 250",
        whyTitle: 'Learn Today. <span>Innovate Tomorrow.</span>',
        whyText: "Our mission is to make technology education easier and accessible to curious minds around the world.",
        aboutMore: "Discover Our Mission →",

        feature1Title: "Global Knowledge",
        feature1Text: "Educational resources for learners worldwide.",

        feature2Title: "Practical Learning",
        feature2Text: "Simple explanations and useful examples.",

        feature3Title: "Digital Innovation",
        feature3Text: "Explore ideas that inspire creativity.",

        ctaTitle: "Your Digital Journey Starts Here.",
        ctaText: "Learn new skills. Explore new possibilities.",
        contactButton: "Contact Us →",

        footerText: "Empowering the world through digital knowledge."
    },

    rw: {
        announcement: "Ikaze kuri GLOBAL CODEX 250 — Aho wiga ikoranabuhanga.",
        home: "Ahabanza",
        social: "Imbuga nkoranyambaga",
        web: "Gukora imbuga",
        apps: "Porogaramu za telefoni",
        about: "Ibyerekeye",
        contact: "Twandikire",

        tag: "EJO HAZAZA NI IKORANABUHANGA",
        heroTitle: 'Menya Ikoranabuhanga. <span>Wubake Ejo Hazaza.</span>',
        heroDescription: "Iga gukoresha imbuga nkoranyambaga, gukora imbuga za internet no gukora porogaramu za telefoni.",
        start: "Tangira Kwiga →",
        explore: "Reba Amasomo",

        introLabel: "IKAZE MU ISI YACU",
        introTitle: "Ubumenyi Bugufasha Gutera Imbere.",
        introText: "Dufasha abantu kubona ubumenyi bw'ikoranabuhanga binyuze mu masomo asobanutse kandi afatika.",

        courseLabel: "MENYA IBYO TWIGISHA",
        courseTitle: "Hitamo Aho Ushaka Gutangirira",

        socialTitle: "Inama ku Mbuga Nkoranyambaga",
        socialText: "Iga uburyo bwo gukoresha imbuga nkoranyambaga, gukora content no kongera abakugana.",

        webTitle: "Gukora Imbuga za Internet",
        webText: "Iga HTML, CSS na JavaScript, ukore imbuga za internet z'umwuga.",

        appsTitle: "Gukora Porogaramu za Telefoni",
        appsText: "Menya gukora porogaramu za Android na iOS n'ibikoresho bikoreshwa.",

        readMore: "Menya Birenzeho →",

        whyLabel: "KUKI GLOBAL CODEX 250",
        whyTitle: 'Iga Uyu Munsi. <span>Hanga Ejo Hazaza.</span>',
        whyText: "Intego yacu ni ugufasha abantu bo ku isi yose kumenya ikoranabuhanga mu buryo bworoshye.",
        aboutMore: "Menya Intego Yacu →",

        feature1Title: "Ubumenyi Mpuzamahanga",
        feature1Text: "Amasomo agenewe abantu bo ku isi hose.",

        feature2Title: "Kwiga mu Buryo Ngiro",
        feature2Text: "Ibisobanuro byoroshye n'ingero zifatika.",

        feature3Title: "Guhanga Ibishya",
        feature3Text: "Menya ibitekerezo bigufasha guhanga udushya.",

        ctaTitle: "Urugendo Rwawe mu Ikoranabuhanga Rutangiriye Hano.",
        ctaText: "Iga ubumenyi bushya. Menya amahirwe mashya.",
        contactButton: "Twandikire →",

        footerText: "Dufasha isi kubona ubumenyi bw'ikoranabuhanga."
    },

    sw: {
        announcement: "Karibu GLOBAL CODEX 250 — Kituo chako cha kujifunza teknolojia.",
        home: "Nyumbani",
        social: "Mitandao ya Kijamii",
        web: "Utengenezaji wa Tovuti",
        apps: "Programu za Simu",
        about: "Kuhusu",
        contact: "Wasiliana",

        tag: "MUSTAKABALI NI WA KIDIJITALI",
        heroTitle: 'Gundua Teknolojia. <span>Jenga Mustakabali Wako.</span>',
        heroDescription: "Jifunze mikakati ya mitandao ya kijamii, utengenezaji wa tovuti na programu za simu.",
        start: "Anza Kujifunza →",
        explore: "Chunguza Mada",

        introLabel: "KARIBU KWENYE ULIMWENGU WETU",
        introTitle: "Maarifa Yanayokusogeza Mbele.",
        introText: "Tunafanya maarifa ya kidijitali kupatikana kupitia mafunzo rahisi na ya vitendo.",

        courseLabel: "CHUNGUZA MAARIFA YETU",
        courseTitle: "Chagua Eneo Lako la Kujifunza",

        socialTitle: "Vidokezo vya Mitandao ya Kijamii",
        socialText: "Jifunze mikakati ya mitandao, kutengeneza maudhui na kukuza hadhira yako.",

        webTitle: "Utengenezaji wa Tovuti",
        webText: "Jifunze HTML, CSS na JavaScript na utengeneze tovuti za kitaalamu.",

        appsTitle: "Utengenezaji wa Programu za Simu",
        appsText: "Gundua utengenezaji wa programu za Android na iOS.",

        readMore: "Jifunze Zaidi →",

        whyLabel: "KWA NINI GLOBAL CODEX 250",
        whyTitle: 'Jifunze Leo. <span>Buni Kesho.</span>',
        whyText: "Dhamira yetu ni kufanya elimu ya teknolojia iwe rahisi na kupatikana kwa watu duniani kote.",
        aboutMore: "Gundua Dhamira Yetu →",

        feature1Title: "Maarifa ya Kimataifa",
        feature1Text: "Rasilimali za elimu kwa wanafunzi duniani kote.",

        feature2Title: "Mafunzo ya Vitendo",
        feature2Text: "Maelezo rahisi na mifano yenye manufaa.",

        feature3Title: "Ubunifu wa Kidijitali",
        feature3Text: "Gundua mawazo yanayochochea ubunifu.",

        ctaTitle: "Safari Yako ya Kidijitali Inaanza Hapa.",
        ctaText: "Jifunze ujuzi mpya. Gundua fursa mpya.",
        contactButton: "Wasiliana Nasi →",

        footerText: "Tunaiwezesha dunia kupitia maarifa ya kidijitali."
    },

    fr: {
        announcement: "Bienvenue sur GLOBAL CODEX 250 — Votre centre d'apprentissage numérique.",
        home: "Accueil",
        social: "Réseaux sociaux",
        web: "Développement web",
        apps: "Applications mobiles",
        about: "À propos",
        contact: "Contact",

        tag: "L'AVENIR EST NUMÉRIQUE",
        heroTitle: 'Découvrez la technologie. <span>Construisez votre avenir.</span>',
        heroDescription: "Découvrez les stratégies des réseaux sociaux, le développement web et la création d'applications mobiles.",
        start: "Commencer à apprendre →",
        explore: "Explorer les thèmes",

        introLabel: "BIENVENUE DANS NOTRE UNIVERS",
        introTitle: "Des connaissances pour avancer.",
        introText: "Nous rendons les connaissances numériques accessibles grâce à des ressources pratiques et faciles à comprendre.",

        courseLabel: "EXPLOREZ NOS CONNAISSANCES",
        courseTitle: "Choisissez votre parcours",

        socialTitle: "Conseils pour les réseaux sociaux",
        socialText: "Apprenez les stratégies sociales, la création de contenu et le développement de votre audience.",

        webTitle: "Développement web",
        webText: "Apprenez HTML, CSS et JavaScript pour créer des sites web professionnels.",

        appsTitle: "Développement d'applications mobiles",
        appsText: "Découvrez le développement des applications Android et iOS.",

        readMore: "En savoir plus →",

        whyLabel: "POURQUOI GLOBAL CODEX 250",
        whyTitle: "Apprenez aujourd'hui. <span>Innovez demain.</span>",
        whyText: "Notre mission est de rendre l'éducation technologique simple et accessible aux personnes du monde entier.",
        aboutMore: "Découvrez notre mission →",

        feature1Title: "Savoir mondial",
        feature1Text: "Des ressources éducatives pour les apprenants du monde entier.",

        feature2Title: "Apprentissage pratique",
        feature2Text: "Des explications simples et des exemples utiles.",

        feature3Title: "Innovation numérique",
        feature3Text: "Explorez des idées qui inspirent la créativité.",

        ctaTitle: "Votre aventure numérique commence ici.",
        ctaText: "Apprenez de nouvelles compétences. Découvrez de nouvelles possibilités.",
        contactButton: "Contactez-nous →",

        footerText: "Nous donnons au monde les moyens d'apprendre grâce au savoir numérique."
    }

};


// LANGUAGE SYSTEM

const languageSelect = document.getElementById("languageSelect");

function changeLanguage(language) {

    const dictionary = translations[language];

    if (!dictionary) return;

    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.getAttribute("data-i18n");

        if (dictionary[key]) {
            element.innerHTML = dictionary[key];
        }

    });

    localStorage.setItem("gc250-language", language);
}


// LOAD SAVED LANGUAGE

const savedLanguage =
    localStorage.getItem("gc250-language") || "en";

if (languageSelect) {

    languageSelect.value = savedLanguage;

    changeLanguage(savedLanguage);

    languageSelect.addEventListener("change", function() {

        changeLanguage(this.value);

    });

}


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function() {

        navMenu.classList.toggle("show");

        const open = navMenu.classList.contains("show");

        menuToggle.setAttribute("aria-expanded", open);

    });

    navMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


// AUTOMATIC COPYRIGHT YEAR

const year = document.getElementById("year");

if (year) {

    year.textContent = new Date().getFullYear();

}

// AUTHENTICATION CHECK

async function checkUserAccess() {
    const {
        data: { session },
        error
    } = await supabase.auth.getSession();

    if (error) {
        console.error("Authentication error:", error);
        window.location.replace("login.html");
        return;
    }

    if (!session) {
        window.location.replace("register.html");
    }
}

checkUserAccess();

