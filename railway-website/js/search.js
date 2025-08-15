// app.js – Combined Train Search + Contact Modal + Chat Box
document.addEventListener("DOMContentLoaded", () => {

  /*** TRAIN SEARCH ***/
  const form = document.getElementById("searchForm");
  const resultsSection = document.getElementById("results");
  const resultsBody = document.querySelector("#trainResults tbody");

  let trains = [];

  // Load train data
  fetch("data/trains.json")
    .then(response => {
      if (!response.ok) throw new Error("Failed to load train data.");
      return response.json();
    })
    .then(data => {
      trains = data;
    })
    .catch(err => {
      console.error(err);
      alert("Could not load train data. Please try again later.");
    });

  // Search form submission
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const fromInput = document.getElementById("fromStation").value.trim().toLowerCase();
      const toInput = document.getElementById("toStation").value.trim().toLowerCase();
      const dateInput = document.getElementById("travelDate").value;

      if (!fromInput || !toInput || !dateInput) {
        alert("Please fill all search fields.");
        return;
      }

      localStorage.setItem("lastSearch", JSON.stringify({
        from: fromInput,
        to: toInput,
        date: dateInput
      }));

      const matchedTrains = trains.filter(train =>
        train.from.toLowerCase() === fromInput &&
        train.to.toLowerCase() === toInput
      );

      // Clear old results
      resultsBody.innerHTML = "";

      if (matchedTrains.length === 0) {
        resultsBody.innerHTML = `
          <tr>
            <td colspan="5" style="text-align:center; color: red;">
              No trains found for the selected route.
            </td>
          </tr>`;
      } else {
        matchedTrains.forEach(train => {
          const row = document.createElement("tr");
          row.innerHTML = `
            <td>${train.number}</td>
            <td>${train.name}</td>
            <td>${train.departure}</td>
            <td>${train.arrival}</td>
            <td>${train.classes.join(", ")}</td>
          `;
          resultsBody.appendChild(row);
        });
      }

      resultsSection.style.display = "block";
    });
  }

  /*** CONTACT MODAL ***/
  const contactBtn = document.getElementById('contactBtn');
  const contactModal = document.getElementById('contactModal');
  const contactClose = document.getElementById('contactClose');
  const contactForm = document.getElementById('contactForm');

  if(contactBtn && contactModal && contactClose && contactForm){
    contactBtn.onclick = () => contactModal.style.display = 'block';
    contactClose.onclick = () => contactModal.style.display = 'none';
    window.onclick = (e) => { if(e.target == contactModal) contactModal.style.display = 'none'; }

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Message sent successfully!');
      contactModal.style.display = 'none';
      contactForm.reset();
    });
  }

  /*** CHAT BOX ***/
  const chatBtn = document.getElementById('chatBtn');
  const chatBox = document.getElementById('chatBox');
  const chatClose = document.getElementById('chatClose');
  const chatInput = document.getElementById('chatInput');
  const chatBody = document.getElementById('chatBody');

  if(chatBtn && chatBox && chatClose && chatInput && chatBody){
    chatBtn.onclick = () => chatBox.style.display = 'flex';
    chatClose.onclick = () => chatBox.style.display = 'none';

    chatInput.addEventListener('keypress', function(e){
      if(e.key === 'Enter' && chatInput.value.trim() !== ''){
        const userMsg = chatInput.value.trim();
        const userP = document.createElement('p');
        userP.textContent = "You: " + userMsg;
        userP.classList.add("chat-user");
        chatBody.appendChild(userP);

        chatInput.value = '';
        chatBody.scrollTop = chatBody.scrollHeight;

        // Bot Response
        const botP = document.createElement('p');
        botP.classList.add("chat-bot");
        botP.textContent = getBotResponse(userMsg);
        chatBody.appendChild(botP);
        chatBody.scrollTop = chatBody.scrollHeight;
      }
    });

    // Simple keyword-based bot
    function getBotResponse(msg){
      const text = msg.toLowerCase();
      if(text.includes("hello") || text.includes("hi")) return "Hello! How can I assist you with your train bookings today?";
      if(text.includes("train") && text.includes("availability")) return "Please enter your origin, destination, and date in the train search form to check availability.";
      if(text.includes("price") || text.includes("fare")) return "Ticket fares depend on train class and quota. Please select your options in the booking form.";
      if(text.includes("thank")) return "You're welcome! 😊";
      return "Sorry, I didn't understand that. Please try asking about train availability, fare, or booking.";
    }
  }

});
