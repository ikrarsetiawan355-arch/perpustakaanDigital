// ============================
// Toggle Navbar (Hamburger Menu)
// ============================
const navbarNav = document.querySelector(".navbar-nav");
const hamburger = document.querySelector("#hamburger-menu");

hamburger.onclick = () => {
  navbarNav.classList.toggle("active");
};

// Klik di luar navbar untuk menutup menu
document.addEventListener("click", function (e) {
  if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
});

// ============================
// Data akun awal
// ============================
const users = [
  { username: "admin", password: "12345", role: "Admin" },
  { username: "petugas", password: "petugas123", role: "Petugas" },
  { username: "peminjam", password: "peminjam123", role: "Peminjam" },
];

// ============================
// Search Buku
// ============================
const searchInput = document.getElementById("searchInput");
const bookCards = document.querySelectorAll(".book-card");

searchInput.addEventListener("keyup", function () {
  const filter = searchInput.value.toLowerCase();
  bookCards.forEach((card) => {
    const title = card.querySelector("h3").textContent.toLowerCase();
    card.style.display = title.includes(filter) ? "block" : "none";
  });
});

// ============================
// Filter Kategori Buku
// ============================
const categoryButtons = document.querySelectorAll(".category-filter button");

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.getAttribute("data-category");

    bookCards.forEach((card) => {
      card.style.display =
        category === "all" || card.getAttribute("data-category") === category
          ? "block"
          : "none";
    });
  });
});

// ============================
// Login
// ============================
document.querySelector(".login-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (user) {
    alert(`Login berhasil sebagai ${user.role}!`);
    window.location.href = "#koleksi";
  } else {
    alert("Username atau password salah!");
  }
});

// ============================
// Register
// ============================
document
  .querySelector(".register-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    const newUser = document.getElementById("new-username").value;
    const newPass = document.getElementById("new-password").value;

    const exists = users.find((u) => u.username === newUser);
    if (exists) {
      alert("Username sudah terdaftar!");
    } else {
      users.push({ username: newUser, password: newPass, role: "Peminjam" });
      alert("Registrasi berhasil! Silakan login dengan akun baru.");
      document.querySelector(".register-form").reset();
    }
  });
