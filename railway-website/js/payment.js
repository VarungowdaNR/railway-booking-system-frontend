// payment.js – Simulated payment gateway logic

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("paymentForm");
  const status = document.getElementById("paymentStatus");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.style.color = "black";
    status.textContent = "Processing payment, please wait...";
    setTimeout(() => {
      localStorage.removeItem("bookingSuccess");

      status.style.color = "green";
      status.textContent = "Payment successful! Redirecting to Home page...";

      setTimeout(() => {
        window.location.href = "index.html";
      }, 2000);
    }, 2000);
  });
});
