function login() {
  const username = document.getElementById("username").value;
  const role = document.getElementById("role").value;
  if (username === "") {
    alert("Username wajib diisi!");
    return;
  }
  sessionStorage.setItem("login", "true");
  sessionStorage.setItem("username", username);
  sessionStorage.setItem("role", role);
  if (role === "admin") {
    window.location.href = "admin/dashboard.html";
  } else {
    window.location.href = "konsumen/dashboard.html";
  }
}
function checkAuth(role) {
  if (
    sessionStorage.getItem("login") !== "true" ||
    sessionStorage.getItem("role") !== role
  ) {
    alert("Akses ditolak!");
    window.location.href = "../login.html";
  }
}
function logout() {
  sessionStorage.clear();
  window.location.href = "../login.html";
}