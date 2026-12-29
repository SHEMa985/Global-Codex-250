
import { supabase } from "./supabase-client.js";

const form = document.getElementById("resetForm");
const message = document.getElementById("message");
const resetBtn = document.getElementById("resetBtn");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const password = document.getElementById("newPassword").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  if (password !== confirmPassword) {
    message.style.color = "red";
    message.textContent = "Passwords do not match.";
    return;
  }

  resetBtn.disabled = true;
  resetBtn.textContent = "Updating...";

  try {
    const { data, error } = await supabase.auth.getSession();

    if (error) throw error;

    if (!data.session) {
      throw new Error("Reset link is invalid or expired. Request a new one.");
    }

    const { error: updateError } = await supabase.auth.updateUser({
      password: password
    });

    if (updateError) throw updateError;

    message.style.color = "green";
    message.textContent = "Password updated successfully! You can now log in.";

    form.reset();

    setTimeout(() => {
      window.location.replace("login.html");
    }, 2500);

  } catch (error) {
    message.style.color = "red";
    message.textContent = error.message;
  } finally {
    resetBtn.disabled = false;
    resetBtn.textContent = "Update Password";
  }
});


