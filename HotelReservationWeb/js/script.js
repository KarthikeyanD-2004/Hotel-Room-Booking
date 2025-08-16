const API_URL = "http://localhost:3000/api";
const tbody = document.querySelector("#roomTable tbody");
const floorTitle = document.getElementById("floorTitle");

let currentFloor = 1;
let selectedRoomId = null;
let selectedRoomNumber = null;
let selectedRoomPrice = 0;

// Load rooms by floor
async function loadFloor(floor) {
  currentFloor = floor;
  floorTitle.textContent = `Rooms on Floor ${floor}`;
  tbody.innerHTML = "<tr><td colspan='4'>Loading...</td></tr>";

  try {
    const res = await fetch(`${API_URL}/rooms?floor=${floor}`);
    const rooms = await res.json();
    renderRooms(rooms);
  } catch (err) {
    tbody.innerHTML = "<tr><td colspan='4'>Error loading rooms.</td></tr>";
  }
}

function renderRooms(rooms) {
  tbody.innerHTML = "";
  rooms.forEach(room => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${room.room_number}</td>
      <td>${room.type}</td>
      <td>₹${room.price}</td>
      <td class="${room.status === 'available' ? 'available' : 'booked'}">
        ${room.status === "available" ? `<button>Book</button>` : "Booked"}
      </td>
    `;

    // Add click event if available
    if (room.status === "available") {
      row.querySelector("button").addEventListener("click", () => openBookingModal(room));
    }
    tbody.appendChild(row);
  });
}

// ---------------- Booking Modal Logic ----------------
const bookingModal = document.getElementById("bookingModal");
const closeModal = document.getElementById("closeModal");
const bookingForm = document.getElementById("bookingForm");

function openBookingModal(room) {
  selectedRoomId = room.id;
  selectedRoomNumber = room.room_number;
  selectedRoomPrice = room.price;

  document.getElementById("modalTitle").textContent = "Book Room " + room.room_number;
  bookingModal.style.display = "block";
}

// Close booking modal
closeModal.onclick = () => {
  bookingModal.style.display = "none";
};

// ---------------- Payment Modal Logic ----------------
const paymentModal = document.getElementById("paymentModal");
const closePaymentModal = document.getElementById("closePaymentModal");
const paymentText = document.getElementById("paymentText");
const confirmPaymentBtn = document.getElementById("confirmPayment");

// When booking form submitted → show payment modal instead of booking immediately
bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (!name || !phone) {
    alert("Name and phone are required.");
    return;
  }

  bookingModal.style.display = "none"; // hide booking modal

  // Show payment modal with room price
  paymentText.textContent = `You are about to pay ₹${selectedRoomPrice} for Room ${selectedRoomNumber}.`;
  paymentModal.style.display = "block";
});

// Close payment modal
closePaymentModal.onclick = () => {
  paymentModal.style.display = "none";
};

// Confirm payment → actually book the room
confirmPaymentBtn.onclick = async () => {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("email").value.trim();

  try {
    const res = await fetch(`${API_URL}/book/${selectedRoomId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone, email })
    });
    const data = await res.json();
    alert("✅ Payment successful!\n" + data.message);

    paymentModal.style.display = "none"; // hide modal
    bookingForm.reset(); // clear fields
    loadFloor(currentFloor); // refresh room list
  } catch (err) {
    alert("Payment failed. Please try again.");
  }
};

// ---------------- Global Click Outside ----------------
window.onclick = (event) => {
  if (event.target === bookingModal) bookingModal.style.display = "none";
  if (event.target === paymentModal) paymentModal.style.display = "none";
};


