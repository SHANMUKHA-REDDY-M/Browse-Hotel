/* ===============================
   Browse Hotel - Authentication
   =============================== */

function registerUser(formId) {
  const form = document.getElementById(formId);
  const users = JSON.parse(localStorage.getItem("browsehotel_users")) || [];

  form.addEventListener("submit", e => {
    e.preventDefault();
    const email = form.email.value.trim();
    const password = form.password.value.trim();
    const role = form.role.value; // customer or owner

    if (users.find(u => u.email === email)) {
      alert("Email already registered!");
      return;
    }

    users.push({ email, password, role });
    localStorage.setItem("browsehotel_users", JSON.stringify(users));
    alert("Registration successful!");
    form.reset();
  });
}

function loginUser(formId) {
  const form = document.getElementById(formId);
  form.addEventListener("submit", e => {
    e.preventDefault();
    const email = form.email.value.trim();
    const password = form.password.value.trim();

    const users = JSON.parse(localStorage.getItem("browsehotel_users")) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      alert("Invalid email or password!");
      return;
    }

    localStorage.setItem("browsehotel_loggedUser", JSON.stringify(user));
    alert(`Welcome ${user.role === "owner" ? "Hotel Owner" : "Guest"}!`);
    window.location.href = user.role === "owner" ? "/owner/dashboard.html" : "/index.html";
  });
}

function logoutUser() {
  localStorage.removeItem("browsehotel_loggedUser");
  alert("Logged out successfully!");
  window.location.href = "/index.html";
}
