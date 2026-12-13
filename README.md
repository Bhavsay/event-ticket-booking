# Event Ticket Booking System

A full-stack web application that allows users to discover events, search and filter listings, book tickets, view their bookings, and cancel eligible bookings. Administrators can create, update, and delete events and add seats.

## Project Overview

The application provides two types of access:

### User features
- Register and log in securely.
- View upcoming events.
- Search and filter events by name, venue, category, date range, and price range.
- Book one or more tickets when seats are available.
- View personal bookings.
- Cancel an eligible booking before the event starts.

### Admin features
- Add, update, and delete events.
- Add seats to existing events.
- Manage event information through admin-only functionality.

## Technology Stack

- **Frontend:** React, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** JSON Web Token (JWT)
- **Testing:** Jest, Supertest

## Business Rules

- Every event must have a unique event code.
- Ticket quantities must be whole numbers of at least one.
- A booking cannot exceed the event's available seat count.
- Events that have already started cannot be booked.
- Each booking stores the user, event, ticket quantity, total price at booking time, booking date, and status.
- Only the user who created a booking can cancel it.
- A booking can be cancelled only before the event starts and only once.
- Cancelled tickets are returned to the event's available seat count.
- Public registration cannot assign the administrator role.

## Project Structure

```text
event-ticket-booking/
├── backend/
│   ├── src/
│   ├── scripts/
│   └── package.json
├── frontend/
│   └── package.json
├── docs/
│   └── screenshots/
├── prompts/
├── test-report.txt
└── README.md
```

The exact contents of `backend/`, `frontend/`, and `docs/` may include additional files and folders.

## Prerequisites

Install the following before running the application:

- Node.js **22.12 or later**
- MongoDB Community Server
- Git
- npm (included with Node.js)

## Setup and Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/Bhavsay/event-ticket-booking.git
cd event-ticket-booking
```

### 2. Configure and start the backend

Open a terminal in the project root and run:

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and configure the environment variables:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/event-ticket-booking
JWT_SECRET=replace-with-a-long-random-secret
PORT=5000
```

Make sure MongoDB Community Server is running locally. Then start the backend:

```bash
node src/server.js
```

The API runs at:

```text
http://localhost:5000
```

### 3. Start the frontend

Open a **second terminal** from the project root:

```bash
cd frontend
npm install
npm run dev
```

Open the local frontend URL shown by Vite. The default URL is:

```text
http://localhost:5173
```

### 4. Create demo accounts and sample events

A new database has no accounts. With both servers running, open `http://localhost:5173`, click **Create an account** and register these two users (log out after each):

| Role | Name | Email | Password |
|---|---|---|---|
| Admin | Test Admin | `test@example.com` | `password123` |
| User | Test User | `user2@example.com` | `password12` |

Then run this from the `backend` directory to add sample events and make the first account an admin:

```bash
node scripts/seed.js test@example.com
```

Log in again as `test@example.com` to see the **Admin** page. These are demo credentials for local testing only.

## API Overview

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/events` | Logged-in user |
| GET | `/api/events/search` | Logged-in user |
| POST | `/api/events` | Admin |
| PUT | `/api/events/:id` | Admin |
| DELETE | `/api/events/:id` | Admin |
| POST | `/api/events/:id/add-seats` | Admin |
| POST | `/api/events/:id/book` | Logged-in user |
| GET | `/api/bookings/me` | Logged-in user |
| POST | `/api/bookings/:id/cancel` | Booking owner |

The event search supports `name`, `venue`, `category`, `from`, `to`, `minPrice`, and `maxPrice` parameters.

## Testing

Run the backend test suite from the `backend` directory:

```bash
cd backend
npm test
```

The tests use a temporary MongoDB instance, which may be downloaded on the first run. The application itself uses the persistent local MongoDB database configured in `.env`.

See [test-report.txt](test-report.txt) for the recorded test results.

Backend development followed a test-first approach: failing tests were committed before the corresponding implementation, and additional coverage tests were added after implementation.

## Screenshots

The following screenshots show the main application flows. Keep the image files at the paths shown below.

### Login and Registration

![Login and registration](frontend/public/login_Register.png)

### Events, Search, and Booking

![Events and booking](frontend/public/Event_Tickets.png)

### My Bookings

![My bookings](frontend/public/My_Bookings.png)

### Admin Dashboard

![Admin dashboard](frontend/public/Admin.png)

## Design Decisions

- **Preventing overselling:** Available seats are checked and reduced in one database operation.
- **Booking price history:** Each booking stores the total price paid at booking time, so later event-price changes do not alter an existing booking's recorded total.
- **Role security:** Public registration cannot assign the admin role.
- **Password security:** Passwords are stored as bcrypt hashes.

## Known Limitations

- An administrator can delete an event that already has bookings. Those bookings then display the event as unavailable.
- The frontend does not currently have automated tests.

## My AI Usage

### AI tools used

- **Claude:** Used as the main AI assistant during implementation.
- **ChatGPT:** Used to understand the assessment requirements and to discuss the technology stack and implementation plan.

### How I used AI tools

- I used Claude to break the project into manageable modules, including setup, authentication, event management, search, booking, and frontend development.
- Claude assisted with much of the initial backend code, frontend code, tests, and README documentation.
- I used AI assistance to investigate and debug issues involving Jest, the MongoDB driver, route ordering, and Git history.
- I used ChatGPT to understand the assessment document and discuss the project stack and plan.
- My own work included setting up the project and MongoDB, integrating the code into the project, running the test suite, trying the application flows, and committing the work.
- I reviewed the Git history and corrected commit messages where the AI co-author information had initially been missed.

### My reflection

I have completed two internships: one in Full Stack Web Development and another involving work on an online learning platform. These experiences gave me practical exposure to building real-world features, integrating APIs, working with frontend and backend components, and solving development issues. I have also worked on an AI-Integrated Hotel Booking System, which gave me additional experience with booking workflows and AI integration.

For this assessment, I treated the work as an opportunity to revise and strengthen my understanding of React, Tailwind CSS, Node.js, Express, MongoDB, REST API routes, and how frontend components connect with backend services and database operations. I enjoy working on project tasks, testing different scenarios, and adapting quickly when I encounter errors. I tried the relevant test cases, investigated issues, and used the test-first workflow to understand how business rules are verified.

AI assistance helped me work more efficiently, explore solutions, and understand errors, but it also reminded me that generated code must be checked rather than accepted blindly. I learned the importance of placing code in the correct files, keeping routes in the right order, validating business rules, reviewing AI-assisted changes, and running tests before committing. Going forward, I want to keep improving my ability to design, implement, and test solutions independently while using AI responsibly as a development aid.

### I believe a good developer doesn't just write code to make things work; they take ownership, question how things can be improved, and keep learning until they can build solutions that make a real difference.
