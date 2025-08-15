// main.js – Core Interactivity & Navigation
document.addEventListener("DOMContentLoaded", () => {
  const currentPage = location.pathname.split("/").pop();
  const navLinks = document.querySelectorAll("nav ul.nav-links a");

  navLinks.forEach(link => {
    const href = link.getAttribute("href");
    if (href === currentPage) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
});

const timestamp = document.getElementById("timestamp");
if (timestamp) {
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-IN');
  const timeStr = now.toLocaleTimeString('en-IN');
  timestamp.textContent = `${dateStr} [${timeStr} IST]`;
}

const internalLinks = document.querySelectorAll('a[href^="#"]');
internalLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetId = link.getAttribute('href').substring(1);
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

const bookingSuccess = localStorage.getItem("bookingSuccess");
if (bookingSuccess === "true" && window.location.pathname.endsWith("index.html")) {
  alert("✅ Your booking was successful!");
  localStorage.removeItem("bookingSuccess");
}
