
import { supabase } from "./supabase-client.js";

// PAGE ELEMENTS
const container = document.getElementById("articlesContainer");
const message = document.getElementById("articlesMessage");
const searchInput = document.getElementById("articleSearch");
const searchMessage = document.getElementById("searchMessage");

let articles = [];

// ESCAPE HTML
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

// VALIDATE URL
function safeURL(value) {
  if (!value) return "";

  try {
    const url = new URL(value);

    if (url.protocol === "https:" || url.protocol === "http:") {
      return url.href;
    }

    return "";
  } catch {
    return "";
  }
}

// FORMAT DATE
function formatDate(date) {
  if (!date) return "";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "";

  return parsedDate.toLocaleDateString();
}

// LOAD ARTICLES
async function loadArticles() {
  container.innerHTML = '<p class="loading">Loading articles...</p>';
  message.textContent = "";

  try {
    const { data, error } = await supabase
      .from("articles")
      .select("id, title, content, category, image_url, video_url, published, created_at")
      .eq("published", true)
      .order("created_at", { ascending: false });

    if (error) throw error;

    articles = data || [];

    if (articles.length === 0) {
      container.innerHTML = "";
      message.textContent = "No articles available yet.";
      return;
    }

    renderArticles(articles);

  } catch (error) {
    console.error("Articles loading error:", error);
    container.innerHTML = "";
    message.textContent =
      "Unable to load articles: " + (error.message || "Please try again.");
  }
}

// RENDER ARTICLES
function renderArticles(list) {
  container.innerHTML = "";

  if (list.length === 0) {
    container.innerHTML = "<p>No matching articles found.</p>";
    return;
  }

  list.forEach(article => {
    const card = document.createElement("article");
    card.className = "article-card";

    const image = safeURL(article.image_url);
    const preview = String(article.content || "").slice(0, 150);
    const date = formatDate(article.created_at);

    card.innerHTML = `
      ${
        image
          ? `<img
              src="${escapeHTML(image)}"
              alt="${escapeHTML(article.title)}"
              class="article-image"
              loading="lazy"
            >`
          : ""
      }

      <div class="article-content">

        <span class="article-category">
          ${escapeHTML(article.category || "General")}
        </span>

        <h3>${escapeHTML(article.title)}</h3>

        <p>${escapeHTML(preview)}${String(article.content || "").length > 150 ? "..." : ""}</p>

        <small class="article-date">${escapeHTML(date)}</small>

        <button
          type="button"
          class="read-article-btn"
          data-id="${escapeHTML(article.id)}"
        >
          Read More
        </button>

      </div>
    `;

    container.appendChild(card);
  });
}

// SEARCH ARTICLES
if (searchInput) {
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();

    if (searchMessage) {
      searchMessage.textContent = "";
    }

    const filteredArticles = articles.filter(article => {
      const title = String(article.title || "").toLowerCase();
      const category = String(article.category || "").toLowerCase();

      return title.includes(query) || category.includes(query);
    });

    renderArticles(filteredArticles);

    if (query && searchMessage) {
      searchMessage.textContent =
        filteredArticles.length === 0
          ? "No matching articles found."
          : `Found ${filteredArticles.length} article(s).`;
    }
  });
}

// READ MORE / SHOW LESS
container.addEventListener("click", event => {
  const button = event.target.closest(".read-article-btn");

  if (!button) return;

  const id = button.dataset.id;

  const article = articles.find(
    item => String(item.id) === String(id)
  );

  if (!article) return;

  const card = button.closest(".article-card");
  const existing = card.querySelector(".expanded-article");

  if (existing) {
    existing.remove();
    button.textContent = "Read More";
    return;
  }

  const expanded = document.createElement("div");
  expanded.className = "expanded-article";

  const video = safeURL(article.video_url);

  expanded.innerHTML = `
    <div class="full-article-content">
      ${escapeHTML(article.content || "")}
    </div>

    ${
      video
        ? `<div class="article-video">
            <a
              href="${escapeHTML(video)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              Watch Related Video
            </a>
          </div>`
        : ""
    }
  `;

  button.before(expanded);
  button.textContent = "Show Less";
});

// START
loadArticles();
