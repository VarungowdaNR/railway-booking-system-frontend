// schedule.js – handles train schedule lookup and display

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("trainNumberInput");
  const viewButton = document.getElementById("viewScheduleBtn");
  const resultBox = document.getElementById("scheduleResult");
  const tableBody = document.querySelector("#scheduleTable tbody");
  const trainNameSpan = document.getElementById("trainName");

  let schedules = {};

  // Fetch schedule data from JSON
  fetch("data/train-schedules.json")
    .then(res => {
      if (!res.ok) throw new Error("Failed to load schedule data.");
      return res.json();
    })
    .then(data => {
      schedules = data;
    })
    .catch(err => {
      alert("Unable to load train schedules. Please try again later.");
      console.error(err);
    });
  viewButton.addEventListener("click", () => {
    const trainNumber = input.value.trim();
    tableBody.innerHTML = ""; // Clear old data

    if (!trainNumber || !schedules[trainNumber]) {
      resultBox.style.display = "none";
      alert("Train not found. Try 12345 or 22691.");
      return;
    }

    const train = schedules[trainNumber];
    trainNameSpan.textContent = `${train.name} (${trainNumber})`;

    train.schedule.forEach(stop => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${stop.station}</td>
        <td>${stop.arrival}</td>
        <td>${stop.departure}</td>
        <td>${stop.stop}</td>
      `;
      tableBody.appendChild(row);
    });

    resultBox.style.display = "block";
  });
});
