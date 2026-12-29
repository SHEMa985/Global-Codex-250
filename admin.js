
import { supabase } from "./supabase-client.js";

// GLOBAL MESSAGE
const message = document.createElement("p");
message.id = "adminMessage";
document.querySelector(".main-content").prepend(message);

function showMessage(text, success = false) {
  message.textContent = text;
  message.style.color = success ? "green" : "red";
}

// ARTICLE MESSAGE
function showArticleMessage(text, success = false) {
  const box = document.getElementById("articleMessage");
  box.textContent = text;
  box.style.color = success ? "green" : "red";
}

// ADMIN AUTHENTICATION
let currentAdmin = null;

async function startAdmin() {
  const { data, error } = await supabase.auth.getUser();

  if (error || !data.user) {
    window.location.replace("login.html");
    return;
  }

  currentAdmin = data.user;

  const { data: role, error: roleError } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", currentAdmin.id)
    .maybeSingle();

  if (roleError || role?.role !== "admin") {
    alert("Access denied. Admin only.");
    window.location.replace("index.html");
    return;
  }

  await loadDashboard();
}

// DASHBOARD
async function loadDashboard() {
  const tables = ["videos", "ads", "articles", "user_roles"];
  const ids = ["videoCount", "adCount", "articleCount", "userCount"];

  for (let i = 0; i < tables.length; i++) {
    const { count, error } = await supabase
      .from(tables[i])
      .select("*", { count: "exact", head: true });

    document.getElementById(ids[i]).textContent =
      error ? "—" : count;
  }

  await loadVideos();
  await loadAds();
  await loadArticles();
  await loadSocialLinks();
}

// SAVE NORMAL ITEMS
async function saveItem(table, item) {
  const { error } = await supabase.from(table).insert(item);

  if (error) {
    showMessage(error.message);
    return false;
  }

  showMessage("Published successfully!", true);
  await loadDashboard();
  return true;
}

// VIDEOS
document.getElementById("videoForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const item = {
    title: document.getElementById("videoTitle").value.trim(),
    video_url: document.getElementById("videoUrl").value.trim(),
    thumbnail_url: document.getElementById("videoThumbnail").value.trim() || null,
    category: document.getElementById("videoCategory").value,
    published: true
  };

  if (await saveItem("videos", item)) e.target.reset();
});

// ADVERTISEMENTS
document.getElementById("adForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const item = {
    title: document.getElementById("adTitle").value.trim(),
    image_url: document.getElementById("adImage").value.trim(),
    destination_url: document.getElementById("adUrl").value.trim(),
    position: document.getElementById("adPosition").value,
    active: true
  };

  if (await saveItem("ads", item)) e.target.reset();
});

// ARTICLES: IMAGE UPLOAD + DATABASE
document.getElementById("articleForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.getElementById("articleTitle").value.trim();
  const content = document.getElementById("articleContent").value.trim();
  const category = document.getElementById("articleCategory").value;
  const imageFile = document.getElementById("articleImage").files[0];
  const videoUrl = document.getElementById("articleVideoUrl").value.trim();

  if (!imageFile) {
    showArticleMessage("Please select an article image.");
    return;
  }

  if (!imageFile.type.startsWith("image/")) {
    showArticleMessage("Please select a valid image file.");
    return;
  }

  if (imageFile.size > 5 * 1024 * 1024) {
    showArticleMessage("Image must not exceed 5 MB.");
    return;
  }

  showArticleMessage("Uploading article image...");

  const fileExtension = imageFile.name.split(".").pop().toLowerCase();
  const fileName = `${crypto.randomUUID()}.${fileExtension}`;
  const filePath = `${fileName}`;

  try {
    // UPLOAD IMAGE
    const { error: uploadError } = await supabase.storage
      .from("article-images")
      .upload(filePath, imageFile, {
        cacheControl: "3600",
        upsert: false,
        contentType: imageFile.type
      });

    if (uploadError) {
      throw uploadError;
    }

    // GET PUBLIC IMAGE URL
    const { data: imageData } = supabase.storage
      .from("article-images")
      .getPublicUrl(filePath);

    const imageUrl = imageData.publicUrl;

    // SAVE ARTICLE
    const article = {
      title: title,
      content: content,
      category: category,
      image_url: imageUrl,
      video_url: videoUrl || null,
      published: true
    };

    const { error: databaseError } = await supabase
      .from("articles")
      .insert(article);

    if (databaseError) {
      await supabase.storage
        .from("article-images")
        .remove([filePath]);

      throw databaseError;
    }

    showArticleMessage("Article published successfully!", true);

    e.target.reset();

    await loadDashboard();

  } catch (error) {
    console.error("Article error:", error);
    showArticleMessage(error.message || "Could not publish article.");
  }
});

// SOCIAL LINKS
document.getElementById("socialForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const item = {
    platform: document.getElementById("socialPlatform").value,
    url: document.getElementById("socialUrl").value.trim(),
    active: true
  };

  if (await saveItem("social_links", item)) e.target.reset();
});

// LOAD VIDEOS
async function loadVideos() {
  const { data, error } = await supabase
    .from("videos")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return showMessage(error.message);

  const list = document.getElementById("videoList");
  list.innerHTML = "";

  data.forEach(item => {
    const div = document.createElement("div");
    div.textContent = `${item.title} — ${item.category}`;
    list.appendChild(div);
  });
}

// LOAD ADS
async function loadAds() {
  const { data, error } = await supabase
    .from("ads")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return showMessage(error.message);

  const list = document.getElementById("adList");
  list.innerHTML = "";

  data.forEach(item => {
    const div = document.createElement("div");
    div.textContent = `${item.title} — ${item.position}`;
    list.appendChild(div);
  });
}

// LOAD ARTICLES
async function loadArticles() {
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return showArticleMessage(error.message);

  const list = document.getElementById("articleList");
  list.innerHTML = "";

  data.forEach(item => {
    const div = document.createElement("div");

    const heading = document.createElement("h3");
    heading.textContent = item.title;

    const category = document.createElement("p");
    category.textContent = item.category;

    div.appendChild(heading);

    if (item.image_url) {
      const image = document.createElement("img");
      image.src = item.image_url;
      image.alt = item.title;
      image.style.maxWidth = "180px";
      image.style.height = "auto";
      div.appendChild(image);
    }

    div.appendChild(category);

    list.appendChild(div);
  });
}

// LOAD SOCIAL LINKS
async function loadSocialLinks() {
  const { data, error } = await supabase
    .from("social_links")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return showMessage(error.message);

  const list = document.getElementById("socialList");
  list.innerHTML = "";

  data.forEach(item => {
    const div = document.createElement("div");
    div.textContent = `${item.platform} — ${item.url}`;
    list.appendChild(div);
  });
}

// LOGOUT
document.getElementById("logoutBtn").addEventListener("click", async () => {
  await supabase.auth.signOut();
  window.location.replace("login.html");
});

// START
startAdmin();
