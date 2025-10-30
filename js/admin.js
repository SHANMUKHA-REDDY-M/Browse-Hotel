/* ===========================================
   Browse Hotel - Admin Panel Management
   =========================================== */

document.addEventListener("DOMContentLoaded", () => {
  loadAdminStats();
  loadUsers();
  loadTransactions();
});

// Load overall statistics
function loadAdminStats() {
  const hotels = JSON.parse(localStorage.getItem("browsehotel_hotels")) || [];
  const users = JSON.parse(localStorage.getItem("browsehotel_users")) || [];
  const bookings = JSON.parse(localStorage.getItem("browsehotel_bookings")) || [];

  document.getElementById("totalHotels").textContent = hotels.length;
  document.getElementById("totalUsers").textContent = users.length;
  document.getElementById("totalBookings").textContent = bookings.length;
  document.getElementById("totalRevenue").textContent =
    "₹" + bookings.reduce((sum, b) => sum + (b.room.pricePerNight || 0), 0).toLocaleString();
}

// Manage users
function loadUsers() {
  const users = JSON.parse(localStorage.getItem("browsehotel_users")) || [];
  const userTable = document.getElementById("userTable");
  if (!userTable) return;

  userTable.innerHTML = "";
  users.forEach((user, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${user.email}</td>
      <td>${user.role}</td>
      <td>
        <button onclick="toggleUser('${user.email}')">
          ${user.blocked ? "Unblock" : "Block"}
        </button>
      </td>
    `;
    userTable.appendChild(row);
  });
}

function toggleUser(email) {
  const users = JSON.parse(localStorage.getItem("browsehotel_users")) || [];
  const idx = users.findIndex(u => u.email === email);
  if (idx === -1) return;

  users[idx].blocked = !users[idx].blocked;
  localStorage.setItem("browsehotel_users", JSON.stringify(users));
  alert(`${email} ${users[idx].blocked ? "blocked" : "unblocked"} successfully.`);
  loadUsers();
}

// Manage transactions
function loadTransactions() {
  const txns = JSON.parse(localStorage.getItem("browsehotel_transactions")) || [];
  const list = document.getElementById("transactionsList");
  if (!list) return;

  list.innerHTML = "";
  txns.forEach(txn => {
    const div = document.createElement("div");
    div.className = "transaction-item";
    div.innerHTML = `
      <h4>${txn.txnId}</h4>
      <p>User: ${txn.user}</p>
      <p>Amount: ₹${txn.amount}</p>
      <p>Status: ${txn.status}</p>
    `;
    list.appendChild(div);
  });
}
