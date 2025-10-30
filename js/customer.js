/* ===========================================
   Browse Hotel - Customer Dashboard Logic
   =========================================== */

document.addEventListener("DOMContentLoaded", () => {
  displayUserInfo();
  loadCustomerBookings();
});

function displayUserInfo() {
  const user = JSON.parse(localStorage.getItem("browsehotel_loggedUser"));
  if (!user) {
    alert("Please log in to continue.");
    window.location.href = "/login.html";
    return;
  }

  document.getElementById("custEmail").textContent = user.email;
  document.getElementById("custRole").textContent = user.role;
}

function loadCustomerBookings() {
  const user = JSON.parse(localStorage.getItem("browsehotel_loggedUser"));
  const bookings = JSON.parse(localStorage.getItem("browsehotel_bookings")) || [];
  const list = document.getElementById("bookingList");
  if (!list) return;

  const userBookings = bookings.filter(b => b.customer.email === user.email);
  if (userBookings.length === 0) {
    list.innerHTML = "<p>No bookings yet.</p>";
    return;
  }

  list.innerHTML = "";
  userBookings.forEach(b => {
    const div = document.createElement("div");
    div.className = "booking-item";
    div.innerHTML = `
      <h3>${b.hotel.name}</h3>
      <p>${b.hotel.location}</p>
      <p>Check-in: ${b.checkIn}</p>
      <p>Check-out: ${b.checkOut}</p>
      <p>₹${b.room.pricePerNight}/night</p>
      <button onclick="cancelBooking(${b.id})">Cancel</button>
    `;
    list.appendChild(div);
  });
}

function cancelBooking(id) {
  let bookings = JSON.parse(localStorage.getItem("browsehotel_bookings")) || [];
  bookings = bookings.filter(b => b.id !== id);
  localStorage.setItem("browsehotel_bookings", JSON.stringify(bookings));
  alert("Booking canceled successfully!");
  loadCustomerBookings();
}
