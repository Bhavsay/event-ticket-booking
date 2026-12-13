# ChatGPT Prompts – Event Ticket Booking System

## Prompt 1: Project Architecture and Folder Structure

I am building a full-stack Event Ticket Booking System as part of a Software Craftsperson Apprenticeship assessment. Help me design a clean and maintainable project architecture using Node.js, Express.js, MongoDB, React.js, and Tailwind CSS. Follow SOLID principles, separation of concerns, and industry-standard folder structures. Explain the responsibilities of each folder and file.

## Prompt 2: Backend Authentication and Authorization

Help me implement secure user authentication and authorization for my Event Ticket Booking System using Node.js, Express.js, MongoDB, bcrypt, and JWT. Implement user registration, login, password hashing, token verification, and role-based access control for regular users and administrators. Follow clean coding practices and include meaningful error handling.

## Prompt 3: Event Management API

Help me develop RESTful APIs for event management using Express.js and MongoDB. The system should support creating, updating, deleting, and retrieving events. Each event should contain an event code, name, venue, category, date and time, ticket price, and available seats. Ensure that only authenticated administrators can perform event management operations. Include input validation and appropriate HTTP status codes.

## Prompt 4: Test-Driven Development (TDD)

Help me follow Test-Driven Development (TDD) for my Event Ticket Booking System using Jest and Supertest. Start by writing meaningful failing tests for the required functionality, then guide me through implementing the minimum code needed to pass those tests. Finally, suggest refactoring improvements while keeping all tests passing. Explain the RED-GREEN-REFACTOR workflow.

## Prompt 5: Event Search and Filtering

Help me implement an event search and filtering feature in my backend. Users should be able to search events by name, venue, and category, and filter them using date ranges and minimum or maximum ticket prices. Use MongoDB queries efficiently, validate query parameters, handle invalid inputs, and return only upcoming events in a consistent response format.

## Prompt 6: Ticket Booking Functionality

Help me implement a reliable ticket booking feature using Node.js, Express.js, and MongoDB. Users should be able to book multiple tickets for an event. Validate that the requested ticket quantity is a positive integer and does not exceed available seats. Prevent bookings for past events or sold-out events. Store the user, event, ticket quantity, total price, booking date, and booking status. Consider concurrency issues to prevent overbooking.

## Prompt 7: Booking Cancellation

Help me implement booking cancellation functionality. A user should only be able to cancel their own booking before the associated event starts. Once cancelled, the booking status should be updated and the corresponding seats should be restored to the event. Prevent duplicate cancellations and ensure that seat availability remains consistent. Include appropriate validation and automated tests.

## Prompt 8: React Frontend Development

Help me build a responsive React.js frontend for my Event Ticket Booking System using Tailwind CSS. Include registration, login, an events dashboard, event search and filtering, ticket quantity selection, booking functionality, and a My Bookings page with cancellation support. Create reusable components, use React Router for navigation, connect the frontend to the backend REST APIs, and handle loading states and errors.

## Prompt 9: Admin Dashboard and API Integration

Help me develop an administrator dashboard for the Event Ticket Booking System. Administrators should be able to create, edit, delete, and manage events, including adding more seats. Integrate the dashboard with the existing backend APIs. Protect administrator routes and actions using role-based authorization. Keep the UI responsive and maintain a clear separation between components and API services.

## Prompt 10: Code Review, Testing, and Final Documentation

Review my complete Event Ticket Booking System for code quality, security, maintainability, and assessment requirements. Identify potential bugs, duplicated code, violations of SOLID principles, missing validations, and edge cases. Suggest improvements without unnecessarily changing working functionality. Help me verify backend and frontend tests, document setup instructions, prepare a test report, and create clear project documentation in README.md.