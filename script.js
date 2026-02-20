function toggleMenu() {
  const navLinks = document.getElementById("navLinks");
  const menuBtn = document.getElementById("menuBtn");

  navLinks.classList.toggle("show");

  if (navLinks.classList.contains("show")) {
    menuBtn.innerHTML = "✖"; // X icon
  } else {
    menuBtn.innerHTML = "☰"; // Menu icon
  }
}
