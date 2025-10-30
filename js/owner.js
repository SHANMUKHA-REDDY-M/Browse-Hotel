/* ===========================================
   Browse Hotel - Owner Dashboard Logic
   =========================================== */

document.addEventListener("DOMContentLoaded", () => {
  displayOwnerInfo();
  loadOwnerHotels();
  loadOwnerBookings();
});

function displayOwnerInfo() {
  const owner = JSON.parse(localStorage.getItem("browsehotel_loggedUser"));
  if (!owner || owner.role !== "owner") {
    alert("Access denied. Owner login required.");
    window.location.href = "/login.html";
    return;
  }
  document.getElementById("ownerEmail").textContent = owner.email;
}

function loadOwnerHotels() {
  const owner = JSON.parse(localStorage.getItem("browsehotel_loggedUser"));
  const hotels = JSON.parse(localStorage.getItem("browsehotel_hotels")) || [];
  const list = document.getElementById("ownerHotelList");
  if (!list) return;

  const myHotels = hotels.filter(h => h.ownerEmail === owner.email);
  list.innerHTML = myHotels.length
    ? ""
    : "<p>No hotels added yet. Use the Add Hotel button to list your property.</p>";

  myHotels.forEach(h => {
    const div = document.createElement("div");
    div.className = "hotel-card";
    div.innerHTML = `
      <img src="${h.image}" alt="${h.name}">
      <h3>${h.name}</h3>
      <p>${h.location}</p>
      <p>₹${h.price}/night</p>
      <button onclick="editHotel(${h.id})">Edit</button>
      <button onclick="deleteHotel(${h.id})">Delete</button>
    `;
    list.appendChild(div);
  });
}

function addHotel() {
  const hotels = JSON.parse(localStorage.getItem("browsehotel_hotels")) || [];
  const name = document.getElementById("hotelName").value.trim();
  const location = document.getElementById("hotelLocation").value.trim();
  const price = parseFloat(document.getElementById("hotelPrice").value);
  const image = document.getElementById("hotelImage").value.trim() || "../assets/placeholders/img_placeholder.png";

  const owner = JSON.parse(localStorage.getItem("browsehotel_loggedUser"));
  const id = Date.now();

  hotels.push({ id, name, location, price, image, ownerEmail: owner.email });
  localStorage.setItem("browsehotel_hotels", JSON.stringify(hotels));

  alert("Hotel added successfully!");
  loadOwnerHotels();
}

function editHotel(id) {
  const hotels = JSON.parse(localStorage.getItem("browsehotel_hotels")) || [];
  const h = hotels.find(h => h.id === id);
  if (!h) return alert("Hotel not found!");

  document.getElementById("hotelName").value = h.name;
  document.getElementById("hotelLocation").value = h.location;
  document.getElementById("hotelPrice").value = h.price;
  document.getElementById("hotelImage").value = h.image;

  deleteHotel(id); // remove old, will add updated
}

function deleteHotel(id) {
  let hotels = JSON.parse(localStorage.getItem("browsehotel_hotels")) || [];
  hotels = hotels.filter(h => h.id !== id);
  localStorage.setItem("browsehotel_hotels", JSON.stringify(hotels));
  alert("Hotel deleted.");
  loadOwnerHotels();
}

function loadOwnerBookings() {
  const owner = JSON.parse(localStorage.getItem("browsehotel_loggedUser"));
  const bookings = JSON.parse(localStorage.getItem("browsehotel_bookings")) || [];
  const hotels = JSON.parse(localStorage.getItem("browsehotel_hotels")) || [];
  const list = document.getElementById("ownerBookings");
  if (!list) return;

  const ownerHotels = hotels.filter(h => h.ownerEmail === owner.email).map(h => h.id);
  const ownerBookings = bookings.filter(b => ownerHotels.includes(b.hotel.id));

  if (ownerBookings.length === 0) {
    list.innerHTML = "<p>No bookings yet for your hotels.</p>";
    return;
  }

  list.innerHTML = "";
  ownerBookings.forEach(b => {
    const div = document.createElement("div");
    div.className = "booking-card";
    div.innerHTML = `
      <h4>${b.hotel.name}</h4>
      <p>Customer: ${b.customer.email}</p>
      <p>${b.checkIn} → ${b.checkOut}</p>
      <p>Status: ${b.status}</p>
    `;
    list.appendChild(div);
  });
}
