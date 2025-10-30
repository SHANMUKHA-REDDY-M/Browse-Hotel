# BrowseHotel — api/

This folder contains JSON mock endpoints used by the frontend during development.

Available files (serve statically from `/api/*`):
- /api/hotels.json
- /api/users.json
- /api/bookings.json
- /api/transactions.json
- /api/reviews.json

## Quick use (frontend)
Fetch hotels:
```js
fetch('/api/hotels.json').then(r=>r.json()).then(data=>console.log(data));
```

Filter example:
```js
fetch('/api/hotels.json')
  .then(r=>r.json())
  .then(hotels => hotels.filter(h => h.location.includes('Goa')));
```

To serve them locally during development: place `api/` folder at your project root and use a static server (e.g. `npx http-server .` or a small Express route).
