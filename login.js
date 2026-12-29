
import { supabase } from "./supabase-client.js";

const form = document.getElementById("loginForm");
const message = document.getElementById("loginMessage");
const button = document.getElementById("loginButton");

function showLoginMessage(text, type = "error") {
  message.textContent = text;
  message.className = `login-message ${type}`;
  message.style.display = "block";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const remember = document.getElementById("remember").checked;

  if (!email || !password) {
    showLoginMessage("Enter your email and password.");
    return;
  }

  button.disabled = true;
  button.textContent = "Signing in...";

  try {
    localStorage.setItem("codexRemember", String(remember));

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) throw error;

    if (!data.session) {
      throw new Error("Login could not be completed.");
    }

    showLoginMessage("Login successful!", "success");
    window.location.replace("profile.html");

  } catch (error) {
    showLoginMessage(error.message || "Login failed.");
    button.disabled = false;
    button.textContent = "Sign In";
  }
});
