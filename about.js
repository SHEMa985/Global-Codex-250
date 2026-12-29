
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const languageSelect = document.getElementById("language");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("show");
  });
});

document.getElementById("year").textContent =
  new Date().getFullYear();

const translations = {
  en: {
    heroTitle: "Knowledge Without Borders",
    heroText: "Discover our purpose, our vision and our commitment to making digital knowledge accessible to everyone.",
    discoverButton: "Discover Our Story",
    aboutTitle: "What is GLOBAL CODEX 250?",
    aboutText: "GLOBAL CODEX 250 is an educational digital platform designed to introduce learners to technology, digital creativity and practical online skills.",
    aboutText2: "Our goal is to make useful digital knowledge easier to discover through accessible educational content.",
    purposeTitle: "Our Mission and Vision",
    missionTitle: "Our Mission",
    missionText: "To make digital education and practical technology knowledge accessible to learners from different backgrounds.",
    visionTitle: "Our Vision",
    visionText: "To become a trusted international learning platform that encourages creativity, knowledge and digital growth.",
    valuesTitle: "Our Core Values",
    value1Title: "Knowledge",
    value1Text: "We believe learning creates opportunities.",
    value2Title: "Innovation",
    value2Text: "We encourage creativity and new ideas.",
    value3Title: "Accessibility",
    value3Text: "We aim to make digital knowledge easier to access.",
    value4Title: "Responsibility",
    value4Text: "We promote safe and responsible technology use.",
    commitmentTitle: "Empowering People Through Digital Knowledge",
    commitmentText: "We believe everyone should have an opportunity to explore technology, develop skills and turn ideas into meaningful projects.",
    contactButton: "Get in Touch",
    footerText: "Learn today. Build tomorrow."
  },

  rw: {
    heroTitle: "Ubumenyi Butagira Imipaka",
    heroText: "Menya intego zacu, icyerekezo cyacu n'uburyo dushaka kugeza ubumenyi bw'ikoranabuhanga kuri buri wese.",
    discoverButton: "Menya Amateka Yacu",
    aboutTitle: "GLOBAL CODEX 250 ni iki?",
    aboutText: "GLOBAL CODEX 250 ni urubuga rw'uburezi hifashishijwe ikoranabuhanga rugamije gufasha abantu kumenya ikoranabuhanga, guhanga udushya no kunguka ubumenyi bwo kuri internet.",
    aboutText2: "Intego yacu ni ugufasha abantu kubona ubumenyi bw'ingirakamaro binyuze mu masomo yoroshye kubasha kubona.",
    purposeTitle: "Intego n'Icyerekezo Byacu",
    missionTitle: "Intego Yacu",
    missionText: "Gufasha abantu b'ingeri zitandukanye kubona uburezi n'ubumenyi ngiro mu ikoranabuhanga.",
    visionTitle: "Icyerekezo Cyacu",
    visionText: "Kuba urubuga mpuzamahanga rwizewe mu kwigisha, guteza imbere guhanga udushya n'ubumenyi.",
    valuesTitle: "Indangagaciro Zacu",
    value1Title: "Ubumenyi",
    value1Text: "Twizera ko kwiga bifungura amahirwe.",
    value2Title: "Guhanga Udushya",
    value2Text: "Dushyigikira guhanga ibitekerezo bishya.",
    value3Title: "Kugerwaho na Buri Wese",
    value3Text: "Dushaka ko ubumenyi bw'ikoranabuhanga bugerwaho na benshi.",
    value4Title: "Ushinzwe Ibyo Akora",
    value4Text: "Dushishikariza gukoresha ikoranabuhanga mu buryo butekanye kandi bwiza.",
    commitmentTitle: "Gufasha Abantu Binyuze mu Ubumenyi bw'Ikoranabuhanga",
    commitmentText: "Twizera ko buri wese akwiye kubona amahirwe yo kumenya ikoranabuhanga, kunguka ubumenyi no guhindura ibitekerezo imishinga ifite akamaro.",
    contactButton: "Tuvugishe",
    footerText: "Iga uyu munsi. Wubake ejo hazaza."
  },

  sw: {
    heroTitle: "Maarifa Yasiyo na Mipaka",
    heroText: "Gundua madhumuni, maono na dhamira yetu ya kufanya maarifa ya kidijitali yafikiwe na kila mtu.",
    discoverButton: "Gundua Historia Yetu",
    aboutTitle: "GLOBAL CODEX 250 ni nini?",
    aboutText: "GLOBAL CODEX 250 ni jukwaa la elimu ya kidijitali linalowasaidia wanafunzi kujifunza teknolojia na ujuzi wa mtandaoni.",
    aboutText2: "Lengo letu ni kurahisisha upatikanaji wa maarifa muhimu ya kidijitali.",
    purposeTitle: "Dhamira na Maono Yetu",
    missionTitle: "Dhamira Yetu",
    missionText: "Kufanya elimu ya kidijitali na maarifa ya teknolojia yapatikane kwa watu wa asili mbalimbali.",
    visionTitle: "Maono Yetu",
    visionText: "Kuwa jukwaa la kimataifa linaloaminika kwa ajili ya kujifunza na ubunifu.",
    valuesTitle: "Maadili Yetu",
    value1Title: "Maarifa",
    value1Text: "Tunaamini kujifunza kunaleta fursa.",
    value2Title: "Ubunifu",
    value2Text: "Tunatia moyo ubunifu na mawazo mapya.",
    value3Title: "Upatikanaji",
    value3Text: "Tunalenga kurahisisha upatikanaji wa maarifa ya kidijitali.",
    value4Title: "Uwajibikaji",
    value4Text: "Tunasisitiza matumizi salama na yenye uwajibikaji ya teknolojia.",
    commitmentTitle: "Kuwezesha Watu Kupitia Maarifa ya Kidijitali",
    commitmentText: "Tunaamini kila mtu anapaswa kupata nafasi ya kujifunza teknolojia na kubadilisha mawazo kuwa miradi yenye manufaa.",
    contactButton: "Wasiliana Nasi",
    footerText: "Jifunze leo. Jenga kesho."
  },

  fr: {
    heroTitle: "Le savoir sans frontières",
    heroText: "Découvrez notre objectif, notre vision et notre engagement à rendre les connaissances numériques accessibles à tous.",
    discoverButton: "Découvrez notre histoire",
    aboutTitle: "Qu'est-ce que GLOBAL CODEX 250 ?",
    aboutText: "GLOBAL CODEX 250 est une plateforme éducative numérique qui aide les apprenants à découvrir la technologie, la créativité numérique et les compétences pratiques.",
    aboutText2: "Notre objectif est de faciliter l'accès aux connaissances numériques utiles grâce à des contenus éducatifs accessibles.",
    purposeTitle: "Notre mission et notre vision",
    missionTitle: "Notre mission",
    missionText: "Rendre l'éducation numérique et les connaissances technologiques accessibles aux apprenants de différents horizons.",
    visionTitle: "Notre vision",
    visionText: "Devenir une plateforme internationale d'apprentissage reconnue qui encourage la créativité et le développement numérique.",
    valuesTitle: "Nos valeurs fondamentales",
    value1Title: "Connaissance",
    value1Text: "Nous croyons que l'apprentissage crée des opportunités.",
    value2Title: "Innovation",
    value2Text: "Nous encourageons la créativité et les nouvelles idées.",
    value3Title: "Accessibilité",
    value3Text: "Nous souhaitons faciliter l'accès aux connaissances numériques.",
    value4Title: "Responsabilité",
    value4Text: "Nous encourageons une utilisation sûre et responsable de la technologie.",
    commitmentTitle: "Donner du pouvoir grâce aux connaissances numériques",
    commitmentText: "Nous croyons que chacun devrait avoir la possibilité de découvrir la technologie, de développer ses compétences et de transformer ses idées en projets utiles.",
    contactButton: "Contactez-nous",
    footerText: "Apprenez aujourd'hui. Construisez demain."
  }
};

function changeLanguage(language) {
  const selected = translations[language] || translations.en;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.getAttribute("data-i18n");

    if (selected[key]) {
      element.textContent = selected[key];
    }
  });

  document.documentElement.lang = language;
  localStorage.setItem("codexLanguage", language);
}

const savedLanguage = localStorage.getItem("codexLanguage") || "en";

languageSelect.value = savedLanguage;
changeLanguage(savedLanguage);

languageSelect.addEventListener("change", event => {
  changeLanguage(event.target.value);
});


