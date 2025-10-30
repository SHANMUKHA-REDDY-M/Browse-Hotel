/* ===============================
   Browse Hotel - Invoice Generator
   =============================== */

// Helper function to format as currency (₹)
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR'
  }).format(amount);
}

// Generate and populate invoice from booking data
function generateInvoice(bookingId) {
  const bookings = JSON.parse(localStorage.getItem("browsehotel_bookings")) || [];
  const booking = bookings.find(b => b.id === bookingId);

  if (!booking) {
    alert("Booking not found!");
    return;
  }

  // Fill dynamic fields in the template
  document.getElementById("invoiceId").textContent = `INV${bookingId}`;
  document.getElementById("invoiceDate").textContent = new Date(booking.date).toLocaleDateString();
  document.getElementById("custName").textContent = booking.customer.name;
  document.getElementById("custEmail").textContent = booking.customer.email;
  document.getElementById("custPhone").textContent = booking.customer.phone;

  document.getElementById("hotelName").textContent = booking.hotel.name;
  document.getElementById("roomType").textContent = booking.room.type;
  document.getElementById("checkIn").textContent = booking.checkIn;
  document.getElementById("checkOut").textContent = booking.checkOut;
  document.getElementById("guestCount").textContent = booking.guests;

  const days =
    (new Date(booking.checkOut) - new Date(booking.checkIn)) /
    (1000 * 60 * 60 * 24);
  const base = booking.room.pricePerNight * days;
  const tax = base * 0.12;
  const service = base * 0.05;
  const total = base + tax + service;

  document.getElementById("roomCharge").textContent = base.toFixed(2);
  document.getElementById("taxAmount").textContent = tax.toFixed(2);
  document.getElementById("serviceCharge").textContent = service.toFixed(2);
  document.getElementById("totalAmount").textContent = total.toFixed(2);

  document.getElementById("paymentMethod").textContent = booking.payment.method;
  document.getElementById("txnId").textContent = booking.payment.txnId;

  console.log("Invoice generated successfully for booking:", bookingId);
}

// Print current invoice view
function printInvoice() {
  window.print();
}

// Mock booking generator for demo/testing
function mockBooking() {
  const booking = {
    id: Date.now(),
    date: new Date().toISOString(),
    customer: {
      name: "Rohit Sharma",
      email: "rohit@example.com",
      phone: "9876543210"
    },
    hotel: {
      name: "Grand Palace Hotel"
    },
    room: {
      type: "Deluxe",
      pricePerNight: 6500
    },
    checkIn: "2025-11-10",
    checkOut: "2025-11-13",
    guests: 2,
    payment: {
      method: "Credit Card",
      txnId: "TXN" + Math.floor(Math.random() * 10000)
    }
  };

  const bookings = JSON.parse(localStorage.getItem("browsehotel_bookings")) || [];
  bookings.push(booking);
  localStorage.setItem("browsehotel_bookings", JSON.stringify(bookings));

  alert("Mock booking created successfully!");
  generateInvoice(booking.id);
}

// Auto-generate if invoice template loaded with ?id=...
window.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  if (id) generateInvoice(Number(id));
});
