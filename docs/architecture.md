# 🧩 Architecture Overview

## System Flow
```
Frontend (HTML, CSS, JS)
   ↓
Backend (Node.js Express)
   ↓
Database (SQLite / JSON / XML)
```

## Components
- **Frontend:** Pages in `/pages` and JS logic in `/js`
- **Backend:** Controllers, Models, Routes, and Utils under `/backend`
- **Assets:** Images, icons, and banners
- **Data:** XML + JSON configuration files
- **Invoices:** HTML template + generated PDFs

## User Roles
- **Customer:** Book rooms, view invoices, leave reviews
- **Owner:** Manage hotels, rooms, and view revenue
- **Admin:** Monitor platform stats, handle disputes, manage users

## Data Flow
1. User submits booking → Stored in `/data/bookings.xml`
2. Payment simulated → Recorded in `/data/transactions.xml`
3. Invoice generated → `/invoices/generated/invoice_xxxx.pdf`
