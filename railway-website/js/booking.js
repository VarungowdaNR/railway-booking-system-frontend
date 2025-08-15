// booking.js – Handles train ticket booking form

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("bookingForm");
  const status = document.getElementById("bookingStatus");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Capture form values
    const booking = {
      fullName: document.getElementById("fullName").value.trim(),
      trainNumber: document.getElementById("trainNumber").value.trim(),
      origin: document.getElementById("origin").value.trim(),
      destination: document.getElementById("destination").value.trim(),
      journeyDate: document.getElementById("journeyDate").value,
      travelClass: document.getElementById("class").value,
      quota: document.getElementById("quota").value,
      bookedAt: new Date().toISOString()
    };
    const existing = JSON.parse(localStorage.getItem("bookings") || "[]");
    existing.push(booking);
    localStorage.setItem("bookings", JSON.stringify(existing));

    // Set flag for success on homepage
    localStorage.setItem("bookingSuccess", "true");

    // Redirect to payment page
    window.location.href = "payment.html";
  });
});
