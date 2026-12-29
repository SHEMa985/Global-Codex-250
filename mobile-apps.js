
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
    heroTitle: "Create the Next Generation of Mobile Apps",
    heroText: "Discover how mobile applications are designed, developed and used to solve everyday problems.",
    startLearning: "Start Learning",
    introTitle: "What is Mobile App Development?",
    introText: "Mobile app development is the process of creating applications that run on smartphones and tablets.",
    coursesTitle: "Discover Mobile App Development",
    coursesText: "Learn about the technologies and skills behind mobile applications.",
    androidText: "Discover how applications are created for Android smartphones and tablets.",
    iosText: "Understand how applications are developed for Apple's mobile devices.",
    designText: "Learn how to design attractive, accessible and easy-to-use applications.",
    testingText: "Learn how to test applications and identify problems before release.",
    learnMore: "Learn more →",
    skillsTitle: "Important Skills to Learn",
    skill1Title: "Programming",
    skill1Text: "Understand programming concepts and how app features are built.",
    skill2Title: "User Interface Design",
    skill2Text: "Learn how to create clear and attractive application screens.",
    skill3Title: "Database Basics",
    skill3Text: "Understand how applications store and organize information.",
    skill4Title: "App Security",
    skill4Text: "Learn the importance of protecting application data and user privacy.",
    learningTitle: "Imagine. Design. Build.",
    learningText: "Every great application begins with an idea. Learn the skills needed to turn your ideas into useful digital products.",
    contactButton: "Contact Us",
    ctaTitle: "Your Mobile App Journey Starts Here",
    ctaText: "Keep learning, practise your skills and create something meaningful.",
    homeButton: "Back to Home",
    footerText: "Learn today. Build tomorrow."
  },

  rw: {
    heroTitle: "Hanga Applications Zizakurikiraho",
    heroText: "Menya uko applications za telefoni zitekerezwa, zikorwa kandi zigafasha gukemura ibibazo bya buri munsi.",
    startLearning: "Tangira Kwiga",
    introTitle: "Gukora Applications ni iki?",
    introText: "Ni uburyo bwo gukora porogaramu zikoresha kuri smartphones na tablets.",
    coursesTitle: "Menya Gukora Applications",
    coursesText: "Iga ikoranabuhanga n'ubumenyi bukoreshwa mu gukora applications.",
    androidText: "Menya uko applications zikorerwa telefoni na tablets bikoresha Android.",
    iosText: "Sobanukirwa uko applications zikorerwa ibikoresho bya Apple.",
    designText: "Iga gukora applications nziza kandi zoroshye gukoresha.",
    testingText: "Iga kugerageza applications no gushaka ibibazo mbere yo kuzitangiza.",
    learnMore: "Menya byinshi →",
    skillsTitle: "Ubumenyi bw'ingenzi wakwiga",
    skill1Title: "Programming",
    skill1Text: "Sobanukirwa programming n'uko ibice bya application bikorwa.",
    skill2Title: "Igishushanyo cya Application",
    skill2Text: "Iga gukora screens zisobanutse kandi nziza.",
    skill3Title: "Ubumenyi ku Bubiko bw'Amakuru",
    skill3Text: "Menya uko applications zibika kandi zigatunganya amakuru.",
    skill4Title: "Umutekano wa Application",
    skill4Text: "Iga kurinda amakuru ya application n'ibanga ry'abayikoresha.",
    learningTitle: "Tekereza. Shushanya. Kora.",
    learningText: "Application nziza itangirira ku gitekerezo. Wige ubumenyi bwo guhindura ibitekerezo byawe ibikoresho bifite akamaro.",
    contactButton: "Twandikire",
    ctaTitle: "Urugendo Rwo Gukora Applications Rutangiriye Hano",
    ctaText: "Komeza kwiga, witoze kandi uhange ikintu gifite akamaro.",
    homeButton: "Subira Ahabanza",
    footerText: "Iga uyu munsi. Wubake ejo hazaza."
  },

  sw: {
    heroTitle: "Unda Kizazi Kipya cha Programu za Simu",
    heroText: "Gundua jinsi programu za simu zinavyoundwa na kusaidia kutatua matatizo ya kila siku.",
    startLearning: "Anza Kujifunza",
    introTitle: "Utengenezaji wa Programu za Simu ni nini?",
    introText: "Ni mchakato wa kuunda programu zinazotumika kwenye simu na kompyuta kibao.",
    coursesTitle: "Gundua Utengenezaji wa Programu",
    coursesText: "Jifunze teknolojia na ujuzi unaotumika kuunda programu za simu.",
    androidText: "Gundua jinsi programu za Android zinavyoundwa.",
    iosText: "Elewa jinsi programu za vifaa vya Apple zinavyotengenezwa.",
    designText: "Jifunze kubuni programu nzuri na rahisi kutumia.",
    testingText: "Jifunze kujaribu programu na kutambua matatizo kabla ya kuzitoa.",
    learnMore: "Jifunze zaidi →",
    skillsTitle: "Ujuzi Muhimu wa Kujifunza",
    skill1Title: "Upangaji wa Programu",
    skill1Text: "Elewa misingi ya programming na jinsi vipengele vya programu vinavyoundwa.",
    skill2Title: "Muundo wa Kiolesura",
    skill2Text: "Jifunze kuunda skrini nzuri na rahisi kutumia.",
    skill3Title: "Misingi ya Hifadhidata",
    skill3Text: "Elewa jinsi programu zinavyohifadhi taarifa.",
    skill4Title: "Usalama wa Programu",
    skill4Text: "Jifunze kulinda taarifa na faragha ya watumiaji.",
    learningTitle: "Fikiria. Buni. Jenga.",
    learningText: "Kila programu nzuri huanza na wazo. Jifunze kubadilisha mawazo yako kuwa bidhaa za kidijitali.",
    contactButton: "Wasiliana Nasi",
    ctaTitle: "Safari Yako ya Kutengeneza Programu Inaanza Hapa",
    ctaText: "Endelea kujifunza na kuunda vitu vyenye manufaa.",
    homeButton: "Rudi Mwanzo",
    footerText: "Jifunze leo. Jenga kesho."
  },

  fr: {
    heroTitle: "Créez la nouvelle génération d'applications mobiles",
    heroText: "Découvrez comment les applications mobiles sont conçues et développées pour résoudre des problèmes quotidiens.",
    startLearning: "Commencer à apprendre",
    introTitle: "Qu'est-ce que le développement mobile ?",
    introText: "C'est le processus de création d'applications pour smartphones et tablettes.",
    coursesTitle: "Découvrez le développement mobile",
    coursesText: "Apprenez les technologies et compétences utilisées dans les applications mobiles.",
    androidText: "Découvrez comment créer des applications pour Android.",
    iosText: "Comprenez le développement d'applications pour les appareils Apple.",
    designText: "Apprenez à concevoir des applications accessibles et faciles à utiliser.",
    testingText: "Apprenez à tester les applications et à détecter les problèmes.",
    learnMore: "En savoir plus →",
    skillsTitle: "Compétences importantes à apprendre",
    skill1Title: "Programmation",
    skill1Text: "Comprenez les bases de la programmation et des applications.",
    skill2Title: "Conception d'interface",
    skill2Text: "Apprenez à créer des écrans clairs et attrayants.",
    skill3Title: "Bases de données",
    skill3Text: "Comprenez comment les applications stockent les informations.",
    skill4Title: "Sécurité des applications",
    skill4Text: "Apprenez à protéger les données et la vie privée des utilisateurs.",
    learningTitle: "Imaginez. Concevez. Construisez.",
    learningText: "Chaque grande application commence par une idée. Apprenez à transformer vos idées en produits numériques utiles.",
    contactButton: "Contactez-nous",
    ctaTitle: "Votre parcours dans les applications mobiles commence ici",
    ctaText: "Continuez à apprendre et à créer des projets utiles.",
    homeButton: "Retour à l'accueil",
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


