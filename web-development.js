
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
    heroTitle: "Build the Future with Web Development",
    heroText: "Learn how websites are created using HTML, CSS and JavaScript. Start from the basics and develop practical digital skills.",
    startLearning: "Start Learning",
    introTitle: "What is Web Development?",
    introText: "Web development is the process of creating websites and web applications that people use on the internet.",
    coursesTitle: "Explore Web Technologies",
    coursesText: "Understand the three essential building blocks of the web.",
    htmlText: "Learn how to structure webpages using headings, paragraphs, images and links.",
    cssText: "Learn how to style websites with colors, layouts, fonts and responsive designs.",
    jsText: "Learn how to make websites interactive with buttons, menus and dynamic features.",
    learnMore: "Learn more →",
    projectsTitle: "Projects You Can Build",
    project1Title: "Personal Website",
    project1Text: "Create a simple website introducing yourself and your interests.",
    project2Title: "Business Website",
    project2Text: "Build a website with information about a business or service.",
    project3Title: "Portfolio Website",
    project3Text: "Showcase your skills and projects in a professional portfolio.",
    project4Title: "Interactive Website",
    project4Text: "Use JavaScript to create interactive website features.",
    learningTitle: "Become a Web Creator",
    learningText: "Start with the basics, practise regularly and build your own digital projects.",
    contactButton: "Contact Us",
    ctaTitle: "Your Journey into Coding Starts Today",
    ctaText: "Learn new skills and turn your ideas into digital projects.",
    homeButton: "Back to Home",
    footerText: "Learn today. Build tomorrow."
  },

  rw: {
    heroTitle: "Wubake Ejo Hazaza Binyuze mu Gukora Websites",
    heroText: "Iga uko websites zikorwa hakoreshejwe HTML, CSS na JavaScript. Tangirira ku by'ibanze.",
    startLearning: "Tangira Kwiga",
    introTitle: "Gukora Websites ni iki?",
    introText: "Ni uburyo bwo gukora imbuga za internet n'ibindi bikoresho abantu bakoresha kuri internet.",
    coursesTitle: "Menya Ikoranabuhanga rya Websites",
    coursesText: "Sobanukirwa ibice bitatu by'ingenzi byubaka website.",
    htmlText: "Iga gutunganya page ukoresheje imitwe, inyandiko, amafoto na links.",
    cssText: "Iga guha website amabara, imiterere n'uburyo ikora kuri telefoni.",
    jsText: "Iga gutuma website ikora ibikorwa nk'ama buttons na menus.",
    learnMore: "Menya byinshi →",
    projectsTitle: "Imishinga Ushobora Gukora",
    project1Title: "Website Yihariye",
    project1Text: "Kora website ivuga ibikuranga n'ibyo ukunda.",
    project2Title: "Website y'Ubucuruzi",
    project2Text: "Kora website igaragaza ibikorwa cyangwa serivisi z'ubucuruzi.",
    project3Title: "Website y'Imirimo wakoze",
    project3Text: "Erekana ubumenyi bwawe n'imishinga wakoze.",
    project4Title: "Website Ikora ibikorwa",
    project4Text: "Koresha JavaScript kugira ngo website ikore ibikorwa bitandukanye.",
    learningTitle: "Ba Umuntu Ukora Websites",
    learningText: "Tangirira ku by'ibanze, witoze buri gihe kandi ukore imishinga yawe.",
    contactButton: "Twandikire",
    ctaTitle: "Urugendo rwawe rwo kwiga Coding Rutangiye Uyu Munsi",
    ctaText: "Wige ubumenyi bushya uhindure ibitekerezo byawe imishinga ya digital.",
    homeButton: "Subira Ahabanza",
    footerText: "Iga uyu munsi. Wubake ejo hazaza."
  },

  sw: {
    heroTitle: "Jenga Mustakabali Kupitia Utengenezaji wa Tovuti",
    heroText: "Jifunze jinsi tovuti zinavyotengenezwa kwa HTML, CSS na JavaScript.",
    startLearning: "Anza Kujifunza",
    introTitle: "Utengenezaji wa Tovuti ni nini?",
    introText: "Ni mchakato wa kuunda tovuti na programu zinazotumiwa kwenye mtandao.",
    coursesTitle: "Gundua Teknolojia za Tovuti",
    coursesText: "Elewa vipengele vitatu muhimu vya tovuti.",
    htmlText: "Jifunze kupanga kurasa kwa kutumia vichwa, maandishi, picha na viungo.",
    cssText: "Jifunze kuongeza rangi, mpangilio na muundo mzuri wa tovuti.",
    jsText: "Jifunze kufanya tovuti ziwe na vitufe na vipengele shirikishi.",
    learnMore: "Jifunze zaidi →",
    projectsTitle: "Miradi Unayoweza Kujenga",
    project1Title: "Tovuti Binafsi",
    project1Text: "Unda tovuti inayokutambulisha na mambo unayopenda.",
    project2Title: "Tovuti ya Biashara",
    project2Text: "Unda tovuti inayoeleza biashara au huduma.",
    project3Title: "Tovuti ya Kazi Zako",
    project3Text: "Onyesha ujuzi na miradi yako.",
    project4Title: "Tovuti Shirikishi",
    project4Text: "Tumia JavaScript kuongeza vipengele shirikishi.",
    learningTitle: "Kuwa Mbunifu wa Tovuti",
    learningText: "Anza na misingi, fanya mazoezi na jenga miradi yako.",
    contactButton: "Wasiliana Nasi",
    ctaTitle: "Safari Yako ya Coding Inaanza Leo",
    ctaText: "Jifunze ujuzi mpya na geuza mawazo yako kuwa miradi ya kidijitali.",
    homeButton: "Rudi Mwanzo",
    footerText: "Jifunze leo. Jenga kesho."
  },

  fr: {
    heroTitle: "Construisez l'avenir avec le développement web",
    heroText: "Apprenez à créer des sites web avec HTML, CSS et JavaScript.",
    startLearning: "Commencer à apprendre",
    introTitle: "Qu'est-ce que le développement web ?",
    introText: "Le développement web consiste à créer des sites et applications utilisés sur Internet.",
    coursesTitle: "Explorez les technologies web",
    coursesText: "Découvrez les trois éléments essentiels du web.",
    htmlText: "Apprenez à structurer les pages avec des titres, textes, images et liens.",
    cssText: "Apprenez à styliser les sites avec des couleurs et des mises en page.",
    jsText: "Apprenez à rendre les sites interactifs avec JavaScript.",
    learnMore: "En savoir plus →",
    projectsTitle: "Projets que vous pouvez créer",
    project1Title: "Site personnel",
    project1Text: "Créez un site pour vous présenter et parler de vos intérêts.",
    project2Title: "Site d'entreprise",
    project2Text: "Créez un site présentant une entreprise ou un service.",
    project3Title: "Portfolio",
    project3Text: "Présentez vos compétences et vos projets.",
    project4Title: "Site interactif",
    project4Text: "Utilisez JavaScript pour ajouter des fonctions interactives.",
    learningTitle: "Devenez créateur de sites web",
    learningText: "Commencez par les bases et pratiquez régulièrement.",
    contactButton: "Contactez-nous",
    ctaTitle: "Votre parcours en programmation commence aujourd'hui",
    ctaText: "Apprenez de nouvelles compétences et réalisez vos idées numériques.",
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


