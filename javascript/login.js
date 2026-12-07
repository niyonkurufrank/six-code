const loginForm = document.querySelector("#loginForm");
const loginMessage = document.querySelector("#loginMessage");

function readUsers() {
  try {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    return Array.isArray(users) ? users : [];
  } catch (error) {
    console.error("Could not read registered accounts.", error);
    return [];
  }
}

if (new URLSearchParams(window.location.search).get("registered") === "1") {
  loginMessage.textContent = "Account created. Sign in to continue.";
  loginMessage.classList.add("success");
}

loginForm.addEventListener("submit", event => {
  event.preventDefault();
  loginMessage.textContent = "";
  loginMessage.classList.remove("success");

  const username = document.querySelector("#loginUsername").value.trim();
  const password = document.querySelector("#loginPassword").value;
  const user = readUsers().find(account =>
    account.username.toLowerCase() === username.toLowerCase() &&
    account.password === password
  );

  if (!user) {
    loginMessage.textContent = "Username or password is incorrect.";
    return;
  }

  const storage = document.querySelector("#remember").checked ? localStorage : sessionStorage;
  localStorage.removeItem("loggedInUser");
  sessionStorage.removeItem("loggedInUser");
  storage.setItem("loggedInUser", JSON.stringify({
    firstName: user.firstName,
    lastName: user.lastName,
    username: user.username
  }));
  window.location.href = "./dashboard.html";
});
