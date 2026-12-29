
import { supabase } from "supabase-client.js";

const form = document.getElementById("forgotForm");
const message = document.getElementById("message");
const sendBtn = document.getElementById("sendBtn");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();

  sendBtn.disabled = true;
  sendBtn.textContent = "Sending...";
  message.textContent = "";

  try {
    const { error } = await supabase.auth.resetPasswordForEmail(
      email,
      {
        redirectTo: window.location.origin + "reset-password.html"
      }
    );

    if (error) throw error;

    message.style.color = "green";
    message.textContent =
      "If an account exists with this email, a password reset link has been sent. Check your inbox.";

    form.reset();

  } catch (error) {
    message.style.color = "red";
    message.textContent = error.message;
  } finally {
    sendBtn.disabled = false;
    sendBtn.textContent = "Send Reset Link";
  }
});


