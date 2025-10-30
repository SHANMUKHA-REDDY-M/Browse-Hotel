/* ===========================================
   Browse Hotel - Hotels Listing Page Logic
   =========================================== */

document.addEventListener("DOMContentLoaded", () => {
  loadHotels();
});

function loadHotels() {
  const hotels = JSON.parse(localStorage.getItem("browsehotel_hotels")) || [];

  if (hotels.length === 0) {
    document.getElementById("hotelList").innerHTML = "<p>No hotels available.</p>";
    return;
  }

  renderHotelList(hotels);
}

function renderHotelList(hotels) {
  const list = document.getElementById("hotelList");
  list.innerHTML = "";

  hotels.forEach(hotel => {
    const div = document.createElement("div");
    div.className = "hotel-card";
    div.innerHTML = `
      <img src="${hotel.image}" alt="${hotel.name}">
      <h3>${hotel.name}</h3>
      <p>${hotel.location}</p>
      <p>₹${hotel.price}/night</p>
      <button onclick="viewHotel(${hotel.id})">View Details</button>
    `;
    list.appendChild(div);
  });
}

function viewHotel(hotelId) {
  window.location.href = `/hotel-details.html?id=${hotelId}`;
}
