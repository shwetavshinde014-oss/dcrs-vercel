// REGISTER
async function register() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const role = document.getElementById("role").value;

  const res = await fetch("/api/register", {
    method: "POST",
    body: JSON.stringify({ email, password, role })
  });

  const data = await res.json();

  localStorage.setItem("role", data.role);
  window.location.href = "/dashboard";
}

// LOGIN
async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch("/api/login", {
    method: "POST",
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  localStorage.setItem("role", data.role);
  window.location.href = "/dashboard";
}

// LOGOUT
function logout() {
  window.location.href = "/";
}

// DASHBOARD
if (document.getElementById("title")) {
  const role = localStorage.getItem("role");

  document.getElementById("title").innerText =
    role === "admin" ? "Admin Dashboard" : "Agency Dashboard";

  if (role === "admin") {
    document.getElementById("adminSection").style.display = "block";
  }

  loadTasks();
}

// ADD TASK
async function addTask() {
  const type = document.getElementById("type").value;
  const location = document.getElementById("location").value;

  await fetch("/api/tasks", {
    method: "POST",
    body: JSON.stringify({ type, location })
  });

  loadTasks();
}

// LOAD TASKS
async function loadTasks() {
  const res = await fetch("/api/tasks");
  const tasks = await res.json();

  document.getElementById("tasks").innerHTML = "";

  tasks.forEach(t => {
    document.getElementById("tasks").innerHTML += `
      <div>
        ${t.type} - ${t.location} (${t.status})
      </div>
    `;
  });
}