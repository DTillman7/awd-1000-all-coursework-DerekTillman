const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", function(event) {
event.preventDefault();

const email = loginForm.elements["email"].value.trim();
const password = loginForm.elements["password"].value;

if (email === "" || password === "") {
  message.textContent = "You seem to have forgotten your username and password.";
  message.className = "mt-3 text-center text-danger";
}
else if (
  email === "admin@example.com" &&
  password === "password"
) {
   message.textContent = "Welcome back Admin!";
   message.className = "mt-3 text-center text-success";
  }
else {
  message.textContent = "That email and password doesn't seem to be right. Try again.";
  message.className = "mt-3 text-center text-danger";
  }
});