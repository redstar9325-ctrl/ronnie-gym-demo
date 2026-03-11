// ===============================
// 🔥 Smooth Scroll Reveal (Professional)
// ===============================
document.addEventListener("DOMContentLoaded", function () {

  const reveals = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  }, { threshold: 0.1 });

  reveals.forEach(reveal => {
    observer.observe(reveal);
  });

  // ensure first sections show
  reveals.forEach(section => section.classList.add("active"));

});


// ===============================
// 🌊 Smooth Navbar Scroll
// ===============================
document.querySelectorAll("nav a").forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});


// ===============================
// 📧 Send via Email
// ===============================
function sendEmail() {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const message = document.getElementById("message").value;

  const subject = `New Order from ${name}`;
  const body =
    `Name: ${name}%0D%0A` +
    `Phone: ${phone}%0D%0A` +
    `Message: ${message}`;

  window.location.href =
    `mailto:yourgmail@gmail.com?subject=${subject}&body=${body}`;
}


// ===============================
// 📱 Send via WhatsApp
// ===============================
function sendWhatsApp() {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const message = document.getElementById("message").value;

  const text =
    `New Order:%0A` +
    `Name: ${name}%0A` +
    `Phone: ${phone}%0A` +
    `Message: ${message}`;

  window.open(
    `https://wa.me/919876543210?text=${text}`,
    "_blank"
  );
}


// ===============================
// 🍰 Expandable Menu (Smooth Dynamic Height)
// ===============================
function toggleCategory(element) {
  const category = element.parentElement;
  const items = category.querySelector(".menu-items");

  if (!items) return;

  if (category.classList.contains("active")) {
    items.style.maxHeight = null;
    category.classList.remove("active");
  } else {
    items.style.maxHeight = items.scrollHeight + "px";
    category.classList.add("active");
  }
}