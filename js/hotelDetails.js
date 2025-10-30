/* ===========================================
   Browse Hotel - Hotel Details Page Logic
   =========================================== */

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const hotelId = Number(params.get("id"));
  if (!hotelId) {
    document.getElementById("hotelInfo").innerHTML = "<p>Invalid hotel ID.</p>";
    return;
  }

  renderHotelDetails(hotelId);
});

function renderHotelDetails(hotelId) {
  const hotels = JSON.parse(localStorage.getItem("browsehotel_hotels")) || [];
  const hotel = hotels.find(h => h.id === hotelId);
  if (!hotel) return;

  const container = document.getElementById("hotelInfo");
  container.innerHTML = `
    <div class="hotel-gallery">
      <img src="${hotel.image}" alt="${hotel.name}" class="main-image">
    </div>
    <div class="hotel-info">
      <h2>${hotel.name}</h2>
      <p>${hotel.location}</p>
      <p>⭐ ${hotel.rating}/5</p>
      <p>₹${hotel.price} per night</p>
      <button onclick="openBookingForm(${hotel.id})">Book Now</button>
    </div>
  `;

  loadHotelReviews(hotelId);
}

function openBookingForm(hotelId) {
  window.location.href = `/booking.html?id=${hotelId}`;
}

function loadHotelReviews(hotelId) {
  const reviews = JSON.parse(localStorage.getItem("browsehotel_reviews")) || [];
  const hotelReviews = reviews.filter(r => r.hotelId === hotelId);
  const list = document.getElementById("reviewList");

  if (hotelReviews.length === 0) {
    list.innerHTML = "<p>No reviews yet.</p>";
    return;
  }

  list.innerHTML = "";
  hotelReviews.forEach(r => {
    const div = document.createElement("div");
    div.className = "review-item";
    div.innerHTML = `
      <h4>${r.user}</h4>
      <p>⭐ ${r.rating}/5</p>
      <p>${r.comment}</p>
    `;
    list.appendChild(div);
  });
}
