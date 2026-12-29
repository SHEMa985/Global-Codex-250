
import { supabase } from "./supabase-client.js";

const translations = {
  en: {
    title: "Contact Us",
    hero: "Have a question, suggestion or feedback? We'd love to hear from you.",
    infoTitle: "Get in Touch",
    infoText: "You can contact the GLOBAL CODEX 250 team through the details below.",
    formTitle: "Send Us a Message",
    name: "Your Name",
    email: "Your Email",
    subject: "Subject",
    message: "Your Message",
    send: "Send Message",
    success: "Your message has been sent successfully!",
    error: "Unable to send your message."
  },
  rw: {
    title: "Twandikire",
    hero: "Ufite ikibazo cyangwa igitekerezo? Twifuza kukumva.",
    infoTitle: "Tuvugishe",
    infoText: "Ushobora kuvugisha ikipe ya GLOBAL CODEX 250 ukoresheje amakuru akurikira.",
    formTitle: "Dutumire ubutumwa",
    name: "Amazina yawe",
    email: "Email yawe",
    subject: "Umutwe w'ubutumwa",
    message: "Ubutumwa bwawe",
    send: "Ohereza ubutumwa",
    success: "Ubutumwa bwawe bwoherejwe neza!",
    error: "Ubutumwa ntibwoherejwe."
  },
  sw: {
    title: "Wasiliana Nasi",
    hero: "Una swali au wazo? Tungependa kusikia kutoka kwako.",
    infoTitle: "Wasiliana Nasi",
    infoText: "Unaweza kuwasiliana na timu ya GLOBAL CODEX 250 kupitia taarifa zilizo hapa chini.",
    formTitle: "Tutumie Ujumbe",
    name: "Jina Lako",
    email: "Barua Pepe Yako",
    subject: "Mada",
    message: "Ujumbe Wako",
    send: "Tuma Ujumbe",
    success: "Ujumbe wako umetumwa kikamilifu!",
    error: "Ujumbe haukutumwa."
  },
  fr: {
    title: "Contactez-nous",
    hero: "Vous avez une question ou une suggestion ? Nous aimerions vous lire.",
    infoTitle: "Nous contacter",
    infoText: "Vous pouvez contacter l'équipe GLOBAL CODEX 250 grâce aux informations ci-dessous.",
    formTitle: "Envoyez-nous un message",
    name: "Votre nom",
    email: "Votre adresse e-mail",
    subject: "Sujet",
    message: "Votre message",
    send: "Envoyer le message",
    success: "Votre message a été envoyé avec succès !",
    error: "Impossible d'envoyer votre message."
  }
};

const languageSelect = document.getElementById("language");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const sendButton = document.getElementById("sendButton");

function changeLanguage(lang) {
  const t = translations[lang] || translations.en;

  document.getElementById("pageTitle").textContent = t.title;
  document.getElementById("heroText").textContent = t.hero;
  document.getElementById("infoTitle").textContent = t.infoTitle;
  document.getElementById("infoText").textContent = t.infoText;
  document.getElementById("formTitle").textContent = t.formTitle;
  document.getElementById("nameLabel").textContent = t.name;
  document.getElementById("emailLabel").textContent = t.email;
  document.getElementById("subjectLabel").textContent = t.subject;
  document.getElementById("messageLabel").textContent = t.message;
  sendButton.textContent = t.send;

  document.documentElement.lang = lang;
  localStorage.setItem("codexLanguage", lang);
}

languageSelect.addEventListener("change", function () {
  changeLanguage(this.value);
});

const savedLanguage = localStorage.getItem("codexLanguage") || "en";
languageSelect.value = savedLanguage;
changeLanguage(savedLanguage);

document.getElementById("menuToggle").addEventListener("click", function () {
  document.getElementById("navMenu").classList.toggle("show");
});

document.getElementById("year").textContent = new Date().getFullYear();

// SEND MESSAGE
contactForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const lang = languageSelect.value;
  const t = translations[lang] || translations.en;

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  formStatus.textContent = "";

  if (!name || !email || !subject || !message) {
    formStatus.textContent = t.error + " Please complete all fields.";
    return;
  }

  sendButton.disabled = true;
  sendButton.textContent = "Sending...";

  try {
    const { data, error } = await supabase
      .from("contact_messages")
      .insert({
        name: name,
        email: email,
        subject: subject,
        message: message
      });

    if (error) {
      throw error;
    }

    formStatus.textContent = t.success;
    contactForm.reset();

  } catch (error) {
    console.error("Contact form error:", error);

    formStatus.textContent =
      t.error + " Details: " + (error.message || "Unknown error");

  } finally {
    sendButton.disabled = false;
    sendButton.textContent = t.send;
  }
});
