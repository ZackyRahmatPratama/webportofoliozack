// ===== Pengambilan elemen =====
const root = document.documentElement;
const navbar = document.getElementById("navbar");
const menu = document.getElementById("menu");
const themeToggle = document.getElementById("themeToggle");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section");

root.classList.add("js");

// ===== 1. Mode gelap / terang =====
function setTheme(theme) {
  root.setAttribute("data-bs-theme", theme);
  themeToggle.innerHTML = theme === "dark" ? '<i class="bi bi-sun"></i>' : '<i class="bi bi-moon-stars"></i>';
  try { localStorage.setItem("theme", theme); } catch (e) {}
}

let savedTheme = "dark";
try { savedTheme = localStorage.getItem("theme") || "dark"; } catch (e) {}
setTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  setTheme(root.getAttribute("data-bs-theme") === "dark" ? "light" : "dark");
});

// ===== 2. Navbar: latar saat scroll & menu aktif =====
function onScroll() {
  navbar.classList.toggle("scrolled", window.scrollY > 30);

  let current = "home";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 150) current = section.id;
  });
  // Jika sudah di paling bawah, aktifkan menu Kontak
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) current = "contact";

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ===== 3. Menu mobile =====
menu.addEventListener("show.bs.collapse", () => navbar.classList.add("menu-open"));
menu.addEventListener("hidden.bs.collapse", () => navbar.classList.remove("menu-open"));

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});

// ===== 4. Efek mengetik =====
// GANTI daftar peran sesuai keinginanmu
const roles = ["Web Developer", "Mahasiswa", "UI Design Enthusiast"];
const typing = document.getElementById("typing");
let roleIndex = 0;
let charIndex = roles[0].length;
let deleting = true;

function type() {
  const word = roles[roleIndex];
  charIndex += deleting ? -1 : 1;
  typing.textContent = word.slice(0, charIndex);

  let delay = deleting ? 50 : 100;

  if (!deleting && charIndex === word.length) {
    deleting = true;
    delay = 1600;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 300;
  }
  setTimeout(type, delay);
}
setTimeout(type, 1600);

// ===== 5. Animasi muncul & progress bar =====
function showElement(el) {
  el.classList.add("show");
  el.querySelectorAll("[data-level]").forEach((bar) => {
    bar.style.width = bar.dataset.level + "%";
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      showElement(entry.target);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ===== 6. Filter proyek =====
const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((b) => b.classList.remove("active"));
    button.classList.add("active");

    const category = button.dataset.filter;
    projects.forEach((project) => {
      const match = category === "all" || project.dataset.category === category;
      project.classList.toggle("hide", !match);
      if (match) showElement(project);
    });
  });
});

// ===== 7. Form kontak (membuka aplikasi email) =====
const form = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  form.classList.add("was-validated");

  if (!form.checkValidity()) {
    formStatus.textContent = "Lengkapi data terlebih dahulu.";
    return;
  }

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const subject = encodeURIComponent("Pesan dari " + name);
  const body = encodeURIComponent(message + "\n\nDari: " + name + " (" + email + ")");
  window.location.href = `mailto:${form.dataset.email}?subject=${subject}&body=${body}`;

  formStatus.textContent = "Membuka aplikasi email kamu...";
  form.reset();
  form.classList.remove("was-validated");
});

// ===== 8. Foto & tahun footer =====
const photo = document.querySelector(".profile-photo");
function hidePhoto() { photo.style.display = "none"; }
photo.addEventListener("error", hidePhoto);
if (photo.complete && photo.naturalWidth === 0) hidePhoto();

document.getElementById("year").textContent = new Date().getFullYear();