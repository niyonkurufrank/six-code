const registerForm = document.querySelector("#registerForm");
const registerMessage = document.querySelector("#registerMessage");

function readUsers() {
  try {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    return Array.isArray(users) ? users : [];
  } catch (error) {
    console.error("Could not read registered accounts.", error);
    return [];
  }
}

registerForm.addEventListener("submit", event => {
  event.preventDefault();
  registerMessage.textContent = "";
  registerMessage.classList.remove("success");

  const firstName = document.querySelector("#firstName").value.trim();
  const lastName = document.querySelector("#lastName").value.trim();
  const username = document.querySelector("#registerUsername").value.trim();
  const password = document.querySelector("#registerPassword").value;
  const confirmPassword = document.querySelector("#confirmPassword").value;
  const users = readUsers();

  if (password.length < 8) {
    registerMessage.textContent = "Use a password with at least 8 characters.";
    return;
  }
  if (password !== confirmPassword) {
    registerMessage.textContent = "The passwords do not match.";
    return;
  }
  if (users.some(user => user.username.toLowerCase() === username.toLowerCase())) {
    registerMessage.textContent = "That username is already registered.";
    return;
  }

  users.push({ firstName, lastName, username, password });
  localStorage.setItem("users", JSON.stringify(users));
  window.location.href = "./login.html?registered=1";
});
