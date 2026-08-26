const form = document.getElementById("loginForm");
const error = document.getElementById("error");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim().toLowerCase();
  const password = document.getElementById("password").value;

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const user = users.find(
    u => u.email.toLowerCase() === email && u.password === password
  );

  if (!user) {
    error.textContent = "Invalid email or password";
    return;
  }

  // save session
  localStorage.setItem("currentUser", user.email);

  // optional: clear error
  error.textContent = "";

  // redirect
  window.location.href = "../home page/home.html";
});