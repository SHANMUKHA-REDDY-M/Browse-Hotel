/* ===========================================
   Browse Hotel - Utility Functions
   =========================================== */

// Currency formatter
function formatCurrency(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

// Date difference (in nights)
function calcNights(checkIn, checkOut) {
  const inDate = new Date(checkIn);
  const outDate = new Date(checkOut);
  const diff = Math.abs(outDate - inDate);
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

// Validate email
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Generate random invoice ID
function generateInvoiceId() {
  return "INV" + Math.floor(Math.random() * 900000 + 100000);
}

// Format date
function formatDate(date) {
  const d = new Date(date);
  return `${d.getDate()}-${d.getMonth() + 1}-${d.getFullYear()}`;
}

// Save to Local Storage safely
function saveLS(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// Get from Local Storage safely
function loadLS(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

// Toast message
function showToast(msg, type = "info") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}
