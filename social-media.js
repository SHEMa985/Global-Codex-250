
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
    eyebrow: "LEARN • CREATE • GROW",
    heroTitle: "Master the World of Social Media",
    heroText: "Discover how social media works, create engaging content and build useful digital skills.",
    explore: "Explore Lessons",
    introTitle: "What is Social Media?",
    introText: "Social media platforms help people communicate, share ideas, learn and connect with communities around the world.",
    coursesTitle: "Explore Social Platforms",
    coursesText: "Learn the basics of popular social media platforms.",
    instagramText: "Learn about posts, stories, reels and responsible account growth.",
    tiktokText: "Understand short videos, creative ideas and audience engagement.",
    facebookText: "Discover pages, groups, communities and online communication.",
    youtubeText: "Explore video publishing, channels and educational content.",
    learnMore: "Learn more →",
    guidesTitle: "Important Skills to Learn",
    guide1Title: "Content Creation",
    guide1Text: "Learn to plan and create useful, original digital content.",
    guide2Title: "Digital Communication",
    guide2Text: "Communicate clearly and respectfully with online communities.",
    guide3Title: "Online Safety",
    guide3Text: "Protect your privacy, passwords and personal information.",
    guide4Title: "Digital Creativity",
    guide4Text: "Develop creative ideas using digital tools.",
    ctaTitle: "Your Digital Learning Journey Starts Here",
    ctaText: "Keep learning, stay creative and use technology responsibly.",
    homeButton: "Back to Home",
    footerText: "Learn today. Build tomorrow."
  },

  rw: {
    eyebrow: "IGA • HANGA • TERA IMBERE",
    heroTitle: "Menya Isi y’Imbuga Nkoranyambaga",
    heroText: "Menya uko imbuga nkoranyambaga zikora, uko wakora ibikubiyemo kandi ukunguka ubumenyi bw’ikoranabuhanga.",
    explore: "Reba Amasomo",
    introTitle: "Imbuga Nkoranyambaga ni iki?",
    introText: "Ni urubuga rufasha abantu kuvugana, gusangira ibitekerezo, kwiga no guhura n’abandi bo hirya no hino ku isi.",
    coursesTitle: "Menya Imbuga Zitandukanye",
    coursesText: "Iga iby'ibanze ku mbuga nkoranyambaga zizwi.",
    instagramText: "Menya posts, stories, reels no gukoresha konti neza.",
    tiktokText: "Sobanukirwa amashusho magufi n'ibitekerezo bishya.",
    facebookText: "Menya pages, groups n'itumanaho ryo kuri internet.",
    youtubeText: "Menya gushyira amashusho kuri YouTube n'amasomo yayo.",
    learnMore: "Menya byinshi →",
    guidesTitle: "Ubumenyi bw'ingenzi wakwiga",
    guide1Title: "Gukora ibikubiyemo",
    guide1Text: "Iga gutegura no gukora ibintu by'umwimerere bifite akamaro.",
    guide2Title: "Itumanaho ryo kuri internet",
    guide2Text: "Vugana n'abandi mu buryo bwiza kandi bwubaha buri wese.",
    guide3Title: "Umutekano kuri internet",
    guide3Text: "Rinda amakuru yawe bwite n'amagambo y'ibanga.",
    guide4Title: "Guhanga udushya",
    guide4Text: "Tegura ibitekerezo bishya ukoresheje ibikoresho by'ikoranabuhanga.",
    ctaTitle: "Urugendo rwawe rwo kwiga ikoranabuhanga rutangiriye hano",
    ctaText: "Komeza kwiga, uhange udushya kandi ukoreshe ikoranabuhanga neza.",
    homeButton: "Subira Ahabanza",
    footerText: "Iga uyu munsi. Wubake ejo hazaza."
  },

  sw: {
    eyebrow: "JIFUNZE • BUNI • ENDELEA",
    heroTitle: "Jifunze Ulimwengu wa Mitandao ya Kijamii",
    heroText: "Jifunze jinsi mitandao ya kijamii inavyofanya kazi na jinsi ya kuunda maudhui bora.",
    explore: "Angalia Masomo",
    introTitle: "Mitandao ya Kijamii ni nini?",
    introText: "Mitandao ya kijamii huwasaidia watu kuwasiliana, kushiriki mawazo na kujifunza.",
    coursesTitle: "Gundua Mitandao ya Kijamii",
    coursesText: "Jifunze misingi ya majukwaa maarufu ya kijamii.",
    instagramText: "Jifunze kuhusu machapisho, hadithi na reels.",
    tiktokText: "Elewa video fupi na ubunifu wa maudhui.",
    facebookText: "Gundua kurasa, vikundi na mawasiliano mtandaoni.",
    youtubeText: "Jifunze kuhusu video, chaneli na maudhui ya elimu.",
    learnMore: "Jifunze zaidi →",
    guidesTitle: "Ujuzi Muhimu wa Kujifunza",
    guide1Title: "Uundaji wa Maudhui",
    guide1Text: "Jifunze kupanga na kuunda maudhui ya kipekee.",
    guide2Title: "Mawasiliano ya Kidijitali",
    guide2Text: "Wasiliana kwa heshima na jamii za mtandaoni.",
    guide3Title: "Usalama Mtandaoni",
    guide3Text: "Linda faragha na taarifa zako binafsi.",
    guide4Title: "Ubunifu wa Kidijitali",
    guide4Text: "Tengeneza mawazo mapya kwa kutumia teknolojia.",
    ctaTitle: "Safari Yako ya Kujifunza inaanza Hapa",
    ctaText: "Endelea kujifunza na kutumia teknolojia kwa uwajibikaji.",
    homeButton: "Rudi Mwanzo",
    footerText: "Jifunze leo. Jenga kesho."
  },

  fr: {
    eyebrow: "APPRENDRE • CRÉER • ÉVOLUER",
    heroTitle: "Maîtrisez le Monde des Réseaux Sociaux",
    heroText: "Découvrez les réseaux sociaux, créez du contenu intéressant et développez vos compétences numériques.",
    explore: "Voir les leçons",
    introTitle: "Qu'est-ce que les réseaux sociaux ?",
    introText: "Les réseaux sociaux permettent aux personnes de communiquer, partager des idées et apprendre.",
    coursesTitle: "Explorez les plateformes sociales",
    coursesText: "Apprenez les bases des plateformes populaires.",
    instagramText: "Découvrez les publications, stories et reels.",
    tiktokText: "Comprenez les vidéos courtes et la créativité.",
    facebookText: "Découvrez les pages, groupes et communautés.",
    youtubeText: "Explorez les vidéos, chaînes et contenus éducatifs.",
    learnMore: "En savoir plus →",
    guidesTitle: "Compétences importantes à apprendre",
    guide1Title: "Création de contenu",
    guide1Text: "Apprenez à créer du contenu original et utile.",
    guide2Title: "Communication numérique",
    guide2Text: "Communiquez clairement et avec respect.",
    guide3Title: "Sécurité en ligne",
    guide3Text: "Protégez votre vie privée et vos informations.",
    guide4Title: "Créativité numérique",
    guide4Text: "Développez des idées créatives avec les outils numériques.",
    ctaTitle: "Votre apprentissage numérique commence ici",
    ctaText: "Continuez à apprendre et utilisez la technologie de manière responsable.",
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


