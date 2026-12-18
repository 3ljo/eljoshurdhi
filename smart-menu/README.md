# Smart Menu, a restaurant menu with an AI waiter

A demo for restaurants: guests talk to the menu in their own language, get dishes
that fit what they eat, order, and book a table. `/salla` shows what the restaurant
sees. The restaurant is made up, and orders and bookings stay in the visitor's browser.

- `shared/menu.js`: the dishes, prices and allergens. Everything reads from here.
- `shared/booking.js`: opening hours and free tables (simulated).
- `api/waiter.js`: the AI waiter (Gemini), on the server. Code, not the AI, has the
  last word on allergies: it drops any dish that conflicts with what the guest avoids.

Run it: put `GEMINI_API_KEY=...` in `.env.local`, then `npm install` and `npm run dev`
(http://localhost:5180). Test: `npm test`. Never commit the key.
Photo credits: `public/credits.html`.
