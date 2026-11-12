const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");


registerForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const username = document.getElementById("registerUsername").value.trim();
  const password = document.getElementById("registerPassword").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const existingUser = users.find(user => user.username === username);

  if (existingUser) {
    document.getElementById("registerMessage").textContent =
      "Username already exists!";
    return;
  }

  const newUser = {
    firstName,
    lastName,
    username,
    password
  };

  users.push(newUser);

  localStorage.setItem("users", JSON.stringify(users));

  document.getElementById("registerMessage").style.color = "green";
  document.getElementById("registerMessage").textContent =
    "Account created successfully!";

  registerForm.reset();
});