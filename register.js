
import { supabase } from "./supabase-client.js";

const form = document.getElementById("registerForm");
const message = document.getElementById("formMessage");
const button = form.querySelector('[type="submit"]');

function showMessage(text, type = "error") {
  message.textContent = text;
  message.className = `form-message ${type}`;
  message.style.display = "block";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  try {
    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const country = document.getElementById("country").value.trim();
    const birthDate = document.getElementById("birthDate").value;
    const gender = document.getElementById("gender").value;
    const language = document.getElementById("language").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const terms = document.getElementById("terms").checked;

    if (!firstName || !lastName || !username || !email || !country || !birthDate) {
      throw new Error("Please complete all required fields.");
    }

    if (password.length < 8) {
      throw new Error("Password must contain at least 8 characters.");
    }

    if (password !== confirmPassword) {
      throw new Error("Passwords do not match.");
    }

    if (!terms) {
      throw new Error("Please accept the Terms and Privacy Policy.");
    }

    button.disabled = true;
    button.textContent = "Creating account...";
    message.style.display = "none";

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: `${firstName} ${lastName}`,
          username,
          country,
          birth_date: birthDate,
          gender,
          language
        },
        emailRedirectTo: window.location.origin + "/login.html"
      }
    });

    if (error) throw error;

    if (data.session) {
      showMessage("Account created successfully!", "success");
      window.location.replace("profile.html");
    } else {
      showMessage(
        "Account created! Please confirm your email, then log in to access your profile.",
        "success"
      );
    }

  } catch (error) {
    showMessage(error.message || "Registration failed.");
  } finally {
    button.disabled = false;
    button.textContent = "Create Account";
  }
});
