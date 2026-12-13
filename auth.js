// Front-end demo only. Connect these forms to your backend for real authentication.
document.querySelectorAll(".show-password").forEach(button => {
  button.addEventListener("click", () => {
    const field = document.getElementById(button.dataset.target);
    field.type = field.type === "password" ? "text" : "password";
  });
});

const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("signupEmail").value.trim().toLowerCase();
    const password = document.getElementById("signupPassword").value;
    const confirm = document.getElementById("confirmPassword").value;
    const message = document.getElementById("signupMessage");

    message.classList.remove("success");
    if (password.length < 6) {
      message.textContent = "Password must contain at least 6 characters.";
      return;
    }
    if (password !== confirm) {
      message.textContent = "Passwords do not match.";
      return;
    }

    const users = JSON.parse(localStorage.getItem("partyFinderUsers") || "[]");
    if (users.some(user => user.email === email)) {
      message.textContent = "This email is already registered. Please log in.";
      return;
    }

    users.push({ name, email, password });
    localStorage.setItem("partyFinderUsers", JSON.stringify(users));
    message.classList.add("success");
    message.textContent = "Account created! You can now log in.";
    setTimeout(() => window.location.href = "login.html", 900);
  });
}

const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", event => {
    event.preventDefault();
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const message = document.getElementById("loginMessage");
    message.classList.remove("success");

    const users = JSON.parse(localStorage.getItem("partyFinderUsers") || "[]");
    const user = users.find(item => item.email === email && item.password === password);

    if (!user) {
      message.textContent = "Email or password is incorrect.";
      return;
    }

    localStorage.setItem("partyFinderCurrentUser", JSON.stringify({
      name: user.name,
      email: user.email
    }));
    message.classList.add("success");
    message.textContent = "Login successful!";
    setTimeout(() => window.location.href = "events.html", 700);
  });
}
