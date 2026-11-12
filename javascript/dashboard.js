
const postsList = document.querySelector("#postsList");
const emptyPosts = document.querySelector("#emptyPosts");

const posts = JSON.parse(localStorage.getItem("posts")) || [];

function displayPosts() {

    if (posts.length === 0) {
        emptyPosts.style.display = "block";
        return;
    }

    emptyPosts.style.display = "none";

    postsList.innerHTML = posts.map(post => `
        <div class="table-heading">
            <span>${post.title}</span>
            <span>${post.category}</span>
            <span>${post.date}</span>
            <span>${post.status}</span>
            <span>
                <button onclick="deletePost(${post.id})">
                    Delete
                </button>
            </span>
        </div>
    `).join("");

    document.querySelector("#totalPosts").textContent = posts.length;

    document.querySelector("#publishedPosts").textContent =
        posts.filter(post => post.status === "Published").length;

    document.querySelector("#draftPosts").textContent =
        posts.filter(post => post.status === "Draft").length;
}

function deletePost(id) {
    if (!confirm("Are you sure you want to delete this post?")) return;

    const updatedPosts = posts.filter(post => post.id !== id);

    localStorage.setItem("posts", JSON.stringify(updatedPosts));

    location.reload();
}

displayPosts();
