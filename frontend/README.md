# Event Ticket Booking System
A full-stack app to search, book and cancel event tickets, with admin event management.

**Stack:** React, Tailwind, Node.js, Express, MongoDB, JWT, Jest, Supertest

## Run locally
Requires Node.js and MongoDB Community Server.

Backend:
```
cd backend
npm install
# copy .env.example to .env and set JWT_SECRET
node src/server.js
```
Frontend (second terminal):
```
cd frontend
npm install
npm run dev
```
To add sample events and make a registered user an admin, run in `backend`:
`node scripts/seed.js your@email.com`, then log in again.

## Tests
`cd backend` then `npm test`. Results: [test-report.txt](test-report.txt)

## Design decisions
- Seats are checked and reduced in one database operation to prevent overselling.
- Bookings store the total price paid at booking time.
- Registration cannot assign the admin role.

## Known limitations
- An admin can delete an event that has bookings; those show as unavailable.
- The frontend has no automated tests.

## Screenshots
![Login](docs/screenshots/login.png)
![Events](docs/screenshots/events.png)
![My Bookings](docs/screenshots/bookings.png)
![Admin](docs/screenshots/admin.png)

## My AI Usage
- **Claude:** planned the modules, wrote some of the backend and frontend code and tests, and helped debug.
- **ChatGPT:** explained the assessment documents and suggested a stack and plan.
- **My part:** set up the project, added the code, ran the tests and app, and committed the work.

**Reflection:** (write 3–4 sentences yourself: what helped, what went wrong, what you learned)