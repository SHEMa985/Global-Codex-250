
import { supabase } from "./supabase-client.js";



const profileForm = document.getElementById("profileForm");
const passwordForm = document.getElementById("passwordForm");
const logoutBtn = document.getElementById("logoutBtn");
const statusMessage = document.getElementById("statusMessage");

function showMessage(message, type = "success") {
  statusMessage.textContent = message;
  statusMessage.className = `status show ${type}`;
}

function setFormDisabled(disabled) {
  profileForm.querySelector("button").disabled = disabled;
  passwordForm.querySelector("button").disabled = disabled;
}

async function loadProfile() {
  const { data: sessionData, error: sessionError } =
    await supabase.auth.getSession();

  if (sessionError || !sessionData.session) {
    window.location.replace("login.html");
    return;
  }

  const user = sessionData.session.user;

  document.getElementById("emailAddress").textContent =
    user.email || "Not available";

  document.getElementById("accountId").textContent =
    user.id;

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("full_name, username, country, language")
    .eq("id", user.id)
    .maybeSingle();

  if (error) {
    showMessage("Could not load profile: " + error.message, "error");
    return;
  }

  if (profile) {
    document.getElementById("fullName").value =
      profile.full_name || "";

    document.getElementById("username").value =
      profile.username || "";

    document.getElementById("country").value =
      profile.country || "";

    document.getElementById("language").value =
      profile.language || "en";

    updateAvatar(profile.full_name || user.email || "U");
  } else {
    const metadata = user.user_metadata || {};

    document.getElementById("fullName").value =
      metadata.full_name || "";

    document.getElementById("username").value =
      metadata.username || "";

    document.getElementById("country").value =
      metadata.country || "";

    document.getElementById("language").value =
      metadata.language || "en";

    updateAvatar(metadata.full_name || user.email || "U");
  }
}

function updateAvatar(name) {
  const firstLetter = String(name).trim().charAt(0) || "U";
  document.getElementById("avatar").textContent =
    firstLetter.toUpperCase();
}

profileForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const fullName =
    document.getElementById("fullName").value.trim();

  const username =
    document.getElementById("username").value.trim();

  const country =
    document.getElementById("country").value.trim();

  const language =
    document.getElementById("language").value;

  if (!fullName || !username) {
    showMessage("Please enter your name and username.", "error");
    return;
  }

  setFormDisabled(true);

  try {
    const { data: sessionData } =
      await supabase.auth.getSession();

    const user = sessionData.session?.user;

    if (!user) {
      window.location.replace("login.html");
      return;
    }

    const { error } = await supabase
      .from("profiles")
      .upsert({
        id: user.id,
        full_name: fullName,
        username,
        country,
        language
      }, {
        onConflict: "id"
      });

    if (error) throw error;

    updateAvatar(fullName);
    showMessage("Profile updated successfully!");
  } catch (error) {
    showMessage(error.message || "Could not update profile.", "error");
  } finally {
    setFormDisabled(false);
  }
});

passwordForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const newPassword =
    document.getElementById("newPassword").value;

  const confirmPassword =
    document.getElementById("confirmPassword").value;

  if (newPassword.length < 8) {
    showMessage("Password must be at least 8 characters.", "error");
    return;
  }

  if (newPassword !== confirmPassword) {
    showMessage("Passwords do not match.", "error");
    return;
  }

  const button = passwordForm.querySelector("button");
  button.disabled = true;

  try {
    const { error } = await supabase.auth.updateUser({
      password: newPassword
    });

    if (error) throw error;

    passwordForm.reset();
    showMessage("Password updated successfully!");
  } catch (error) {
    showMessage(error.message || "Could not update password.", "error");
  } finally {
    button.disabled = false;
  }
});

logoutBtn.addEventListener("click", async () => {
  logoutBtn.disabled = true;

  const { error } = await supabase.auth.signOut();

  if (error) {
    showMessage("Logout failed: " + error.message, "error");
    logoutBtn.disabled = false;
    return;
  }

  window.location.replace("login.html");
});

loadProfile();


