/* ===============================
   Browse Hotel - Cart Management
   =============================== */

function addToCart(hotelId) {
  const hotels = JSON.parse(localStorage.getItem("browsehotel_hotels")) || [];
  const hotel = hotels.find(h => h.id === hotelId);

  if (!hotel) {
    alert("Hotel not found!");
    return;
  }

  const cart = JSON.parse(localStorage.getItem("browsehotel_cart")) || [];
  cart.push(hotel);
  localStorage.setItem("browsehotel_cart", JSON.stringify(cart));

  alert(`${hotel.name} added to cart.`);
  updateCartCount();
}

function removeFromCart(hotelId) {
  let cart = JSON.parse(localStorage.getItem("browsehotel_cart")) || [];
  cart = cart.filter(h => h.id !== hotelId);
  localStorage.setItem("browsehotel_cart", JSON.stringify(cart));
  updateCartDisplay();
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("browsehotel_cart")) || [];
  const countEl = document.getElementById("cart-count");
  if (countEl) countEl.textContent = cart.length;
}

function updateCartDisplay() {
  const cart = JSON.parse(localStorage.getItem("browsehotel_cart")) || [];
  const list = document.getElementById("cart-list");
  list.innerHTML = "";

  if (cart.length === 0) {
    list.innerHTML = "<p>Your cart is empty.</p>";
    return;
  }

  cart.forEach(hotel => {
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <h4>${hotel.name}</h4>
      <p>${hotel.location}</p>
      <button onclick="removeFromCart(${hotel.id})">Remove</button>
    `;
    list.appendChild(div);
  });
}

document.addEventListener("DOMContentLoaded", updateCartCount);
