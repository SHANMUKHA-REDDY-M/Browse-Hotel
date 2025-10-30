/* ===============================
   Browse Hotel - Booking Handler
   =============================== */

function bookHotel(hotelId) {
  const user = JSON.parse(localStorage.getItem("browsehotel_loggedUser"));
  if (!user) {
    alert("Please log in to book a room.");
    window.location.href = "/login.html";
    return;
  }

  const hotels = JSON.parse(localStorage.getItem("browsehotel_hotels")) || [];
  const hotel = hotels.find(h => h.id === hotelId);

  if (!hotel) {
    alert("Hotel not found!");
    return;
  }

  const booking = {
    id: Date.now(),
    hotel: hotel,
    customer: user,
    checkIn: document.getElementById("checkIn").value,
    checkOut: document.getElementById("checkOut").value,
    guests: Number(document.getElementById("guests").value),
    room: {
      type: document.getElementById("roomType").value,
      pricePerNight: hotel.price
    },
    payment: {
      method: "Online",
      txnId: "TXN" + Math.floor(Math.random() * 100000)
    },
    date: new Date().toISOString()
  };

  const bookings = JSON.parse(localStorage.getItem("browsehotel_bookings")) || [];
  bookings.push(booking);
  localStorage.setItem("browsehotel_bookings", JSON.stringify(bookings));

  alert("Booking successful!");
  window.location.href = `/invoices/invoice-template.html?id=${booking.id}`;
}
