function getSignedInUser() {
    const savedUser = sessionStorage.getItem("loggedInUser") || localStorage.getItem("loggedInUser");
    if (!savedUser) return null;
    try {
        return JSON.parse(savedUser);
    } catch (error) {
        console.error("Could not read the signed-in account.", error);
        return null;
    }
}

function initializeDashboard(user) {
    const adminName = document.querySelector("#adminName");
    adminName.textContent = `${user.firstName} ${user.lastName}`.trim() || user.username;

    const postsList = document.querySelector("#postsList");
    const emptyPosts = document.querySelector("#emptyPosts");
    let posts = [];
    try {
        const storedPosts = JSON.parse(localStorage.getItem("posts") || "[]");
        posts = Array.isArray(storedPosts) ? storedPosts : [];
    } catch (error) {
        console.error("Could not read saved posts.", error);
    }

    function renderPosts() {
        const publishedCount = posts.filter(post => post.status === "Published").length;
        const draftCount = posts.filter(post => post.status === "Draft").length;
        const categoryCount = new Set(posts.map(post => post.category).filter(Boolean)).size;

        document.querySelector("#totalPosts").textContent = posts.length;
        document.querySelector("#publishedPosts").textContent = publishedCount;
        document.querySelector("#draftPosts").textContent = draftCount;
        document.querySelector("#totalCategories").textContent = categoryCount;
        emptyPosts.hidden = posts.length > 0;
        postsList.replaceChildren();

        posts.forEach(post => {
            const row = document.createElement("div");
            row.className = "post-row";
            [post.title, post.category, post.date, post.status].forEach(value => {
                const cell = document.createElement("span");
                cell.textContent = value || "";
                row.append(cell);
            });
            const actions = document.createElement("span");
            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.dataset.postId = post.id;
            deleteButton.textContent = "Delete";
            actions.append(deleteButton);
            row.append(actions);
            postsList.append(row);
        });
    }

    postsList.addEventListener("click", event => {
        const button = event.target.closest("button[data-post-id]");
        if (!button || !window.confirm("Delete this post?")) return;
        posts = posts.filter(post => String(post.id) !== button.dataset.postId);
        localStorage.setItem("posts", JSON.stringify(posts));
        renderPosts();
    });

    document.querySelector("#logoutLink").addEventListener("click", event => {
        event.preventDefault();
        localStorage.removeItem("loggedInUser");
        sessionStorage.removeItem("loggedInUser");
        window.location.href = "./landingpage.html";
    });

    renderPosts();
}

const signedInUser = getSignedInUser();
if (!signedInUser) {
    window.location.replace("./login.html?next=dashboard");
} else {
    initializeDashboard(signedInUser);
}
