/* ===============================
   Browse Hotel - Search & Filter
   =============================== */

function searchHotels() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const hotels = JSON.parse(localStorage.getItem("browsehotel_hotels")) || [];

  const results = hotels.filter(h =>
    h.name.toLowerCase().includes(query) ||
    h.location.toLowerCase().includes(query)
  );

  renderHotels(results);
}

function renderHotels(hotels) {
  const list = document.getElementById("hotelList");
  list.innerHTML = "";

  if (hotels.length === 0) {
    list.innerHTML = "<p>No hotels found.</p>";
    return;
  }

  hotels.forEach(hotel => {
    const div = document.createElement("div");
    div.className = "hotel-card";
    div.innerHTML = `
      <img src="${hotel.image}" alt="${hotel.name}">
      <h3>${hotel.name}</h3>
      <p>${hotel.location}</p>
      <p>₹${hotel.price}/night</p>
      <button onclick="addToCart(${hotel.id})">Add to Cart</button>
    `;
    list.appendChild(div);
  });
}
