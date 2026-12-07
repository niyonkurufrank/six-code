const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const modal = document.querySelector("#blogModal");
const toast = document.querySelector("#toast");

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 3200);
}

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const sections = [...document.querySelectorAll("main section[id]")];
if ("IntersectionObserver" in window && sections.length) {
  const observer = new IntersectionObserver(entries => {
    const visible = entries.find(entry => entry.isIntersecting);
    if (!visible) return;
    mainNav?.querySelectorAll("a").forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`);
    });
  }, { rootMargin: "-35% 0px -55%", threshold: 0 });
  sections.forEach(section => observer.observe(section));
}

function openModal() {
  modal?.classList.add("open");
  document.body.style.overflow = "hidden";
  modal?.querySelector("input")?.focus();
}

function closeModal() {
  modal?.classList.remove("open");
  document.body.style.overflow = "";
}

document.querySelector("#openBlogModal")?.addEventListener("click", openModal);
document.querySelector("#closeBlogModal")?.addEventListener("click", closeModal);
document.querySelector("#cancelBlogModal")?.addEventListener("click", closeModal);
modal?.addEventListener("click", event => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});

function escapeHTML(value) {
  const element = document.createElement("span");
  element.textContent = value;
  return element.innerHTML;
}

function getSavedBlogs() {
  try {
    return JSON.parse(localStorage.getItem("blogs")) || [];
  } catch {
    return [];
  }
}

function renderSavedBlogs() {
  const grid = document.querySelector("#blogGrid");
  if (!grid) return;
  getSavedBlogs().forEach(blog => {
    const card = document.createElement("article");
    card.className = "blog-card";
    const cover = blog.image
      ? `<img src="${escapeHTML(blog.image)}" alt="" style="width:100%;height:180px;object-fit:cover">`
      : `<div class="blog-cover cover-two"><i class="fa-solid fa-newspaper"></i></div>`;
    card.innerHTML = `${cover}<div class="blog-body"><div class="blog-tags"><span>${escapeHTML(blog.category)}</span></div><h3>${escapeHTML(blog.title)}</h3><p>${escapeHTML(blog.description)}</p><div class="blog-meta"><time>${escapeHTML(blog.date)}</time><a href="./blogs.html">Read article <i class="fa-solid fa-arrow-right"></i></a></div></div>`;
    grid.appendChild(card);
  });
}

document.querySelector("#blogForm")?.addEventListener("submit", event => {
  event.preventDefault();
  const title = document.querySelector("#blogTitle").value.trim();
  const category = document.querySelector("#blogCategory").value;
  const description = document.querySelector("#blogDescription").value.trim();
  const image = document.querySelector("#blogImage").value.trim();
  if (!title || !category || !description) return;
  const blogs = getSavedBlogs();
  blogs.unshift({ id: Date.now(), title, category, description, image, date: new Date().toLocaleDateString() });
  localStorage.setItem("blogs", JSON.stringify(blogs));
  event.target.reset();
  closeModal();
  renderSavedBlogs();
  showToast("Blog added successfully");
});

document.querySelector("#subscribeForm")?.addEventListener("submit", event => {
  event.preventDefault();
  showToast("Thank you for subscribing!");
  event.target.reset();
});

document.querySelector("#contactForm")?.addEventListener("submit", event => {
  event.preventDefault();
  showToast("Message ready — I’ll get back to you soon.");
  event.target.reset();
});

document.querySelector("#year") && (document.querySelector("#year").textContent = new Date().getFullYear());
renderSavedBlogs();
