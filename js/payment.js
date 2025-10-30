/* ===========================================
   Browse Hotel - Payment Flow Logic
   =========================================== */

document.addEventListener("DOMContentLoaded", () => {
  const booking = JSON.parse(localStorage.getItem("browsehotel_tempBooking"));
  if (!booking) {
    alert("No booking data found.");
    window.location.href = "/booking.html";
    return;
  }

  displayPaymentSummary(booking);
});

function displayPaymentSummary(booking) {
  document.getElementById("payHotelName").textContent = booking.hotel.name;
  document.getElementById("payAmount").textContent = "₹" + booking.totalAmount.toLocaleString();
}

function confirmPayment() {
  const cardNum = document.getElementById("cardNumber").value.trim();
  const name = document.getElementById("cardName").value.trim();

  if (!cardNum || !name) {
    alert("Please fill in card details.");
    return;
  }

  const txnId = "TXN" + Math.floor(Math.random() * 1000000);
  const booking = JSON.parse(localStorage.getItem("browsehotel_tempBooking"));

  const txns = JSON.parse(localStorage.getItem("browsehotel_transactions")) || [];
  txns.push({
    txnId,
    user: booking.customer.email,
    amount: booking.totalAmount,
    date: new Date().toLocaleDateString(),
    status: "Success",
  });
  localStorage.setItem("browsehotel_transactions", JSON.stringify(txns));

  const bookings = JSON.parse(localStorage.getItem("browsehotel_bookings")) || [];
  bookings.push({ ...booking, status: "Confirmed", id: Date.now() });
  localStorage.setItem("browsehotel_bookings", JSON.stringify(bookings));

  localStorage.removeItem("browsehotel_tempBooking");
  alert("Payment successful! Booking confirmed.");
  window.location.href = "/invoice.html?txn=" + txnId;
}
