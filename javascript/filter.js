const starterArticles = [
  {
    title: "Getting Started with HTML & CSS",
    category: "Web Development",
    description: "Start with semantic HTML and build a consistent, responsive layout with CSS."
  },
  {
    title: "JavaScript Tips for Beginners",
    category: "JavaScript",
    description: "Write small functions and clear code to make browser interactions easier to maintain."
  },
  {
    title: "Principles for Better Interfaces",
    category: "UI/UX Design",
    description: "Create inclusive, useful experiences through clear and purposeful design."
  }
];

const toolbar = document.querySelector("#filterToolbar");
const articleGrid = document.querySelector("#filteredArticles");
const filterCount = document.querySelector("#filterCount");
let activeCategory = "All";

function readSavedArticles() {
  try {
    const stored = JSON.parse(localStorage.getItem("blogs") || "[]");
    return Array.isArray(stored) ? stored : [];
  } catch (error) {
    console.error("Could not read saved blog posts.", error);
    return [];
  }
}

function createArticle(article) {
  const card = document.createElement("article");
  card.className = "article";
  card.dataset.category = article.category;

  const cover = document.createElement("div");
  cover.className = "article-cover";
  const icon = document.createElement("i");
  icon.className = "fa-solid fa-newspaper";
  cover.append(icon);

  const body = document.createElement("div");
  body.className = "article-body";
  const category = document.createElement("p");
  category.className = "eyebrow";
  category.textContent = article.category;
  const title = document.createElement("h2");
  title.textContent = article.title;
  const description = document.createElement("p");
  description.textContent = article.description;
  body.append(category, title, description);
  card.append(cover, body);
  return card;
}

function setCategory(category) {
  activeCategory = category;
  const cards = [...articleGrid.children];
  let visible = 0;
  cards.forEach(card => {
    const show = category === "All" || card.dataset.category === category;
    card.hidden = !show;
    if (show) visible += 1;
  });
  filterCount.textContent = `${visible} ${visible === 1 ? "article" : "articles"}`;
  toolbar.querySelectorAll("button").forEach(button => {
    const selected = button.dataset.category === category;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

function renderFilters() {
  const articles = [...starterArticles, ...readSavedArticles()];
  const categories = ["All", ...new Set(articles.map(article => article.category).filter(Boolean))];
  articleGrid.replaceChildren(...articles.map(createArticle));
  toolbar.replaceChildren(...categories.map(category => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-chip";
    button.dataset.category = category;
    button.textContent = category;
    button.addEventListener("click", () => setCategory(category));
    return button;
  }));
  setCategory(activeCategory);
}

document.querySelector("#year").textContent = new Date().getFullYear();
renderFilters();
