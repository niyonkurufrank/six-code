const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value;

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const foundUser = users.find(user =>
    user.username === username &&
    user.password === password
  );

  if (foundUser) {

    localStorage.setItem("loggedInUser", JSON.stringify(foundUser));

    if (document.getElementById("remember").checked) {
      localStorage.setItem("rememberMe", "true");
    }

    alert("Welcome " + foundUser.firstName + "!");

    window.location.href = "dashboard.html";

  } else {
    document.getElementById("loginMessage").textContent =
      "Incorrect username or password!";
  }
});