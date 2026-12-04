const WHATSAPP_PRIMARY = "918303008309";
const WHATSAPP_SECONDARY = "919214173288";

function openWhatsApp(number, message) {
  const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

document.querySelectorAll(".whatsapp-service, .whatsapp-main, .whatsapp-alt, .floating-whatsapp").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const number = link.dataset.number || WHATSAPP_PRIMARY;
    const message = link.dataset.message || "Hello Suraj ji, I want to enquire about your repairing services.";
    openWhatsApp(number, message);
  });
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 450);
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
