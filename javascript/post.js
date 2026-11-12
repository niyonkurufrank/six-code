
const postForm = document.querySelector("#postForm");

postForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const title = document.querySelector("#title").value;
  const category = document.querySelector("#category").value;
  const content = document.querySelector("#content").value;
  const status = document.querySelector("#status").value;

  let posts = JSON.parse(localStorage.getItem("posts")) || [];

  const newPost = {
    id: Date.now(),
    title: title,
    category: category,
    content: content,
    status: status,
    date: new Date().toLocaleDateString()
  };

  posts.push(newPost);

  localStorage.setItem("posts", JSON.stringify(posts));

  alert("Post saved successfully!");

  postForm.reset();
  window.location.href = "dashboard.html";
});
