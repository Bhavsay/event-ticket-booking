# CLOUDE Prompts – Event Ticket Booking System
## Development Approach and Implementation Workflow

### Prompt 1: Project Analysis and Development Planning

I have an assessment to build a full-stack Event Ticket Booking System. First, carefully analyze the complete project requirements and identify all the necessary modules, database models, backend services, APIs, frontend pages, and functionalities.

Before writing any code, create a prioritized development roadmap. Divide the project into small, independent tasks and arrange them in the correct implementation order. I want to complete one module at a time instead of developing everything simultaneously. Do not skip any assessment requirement.

### Prompt 2: Database Models Prioritization

Analyze all the database entities required for my Event Ticket Booking System. Identify and prioritize models such as User, Event, and Booking based on their dependencies and relationships.

For each model, explain its fields, data types, validations, constraints, and relationships. Recommend which model should be implemented first and why. I want to complete and test each model individually before moving to the next one.

### Prompt 3: Implementing Database Models One by One

Let's implement the database models according to the priority order. Start with only the first model. Create its Mongoose schema with appropriate field validations, required properties, default values, unique constraints, and timestamps where necessary.

Do not implement all models at once. First complete the current model, review its implementation, and verify that it works correctly. Only after completing it should we proceed to the next model.

### Prompt 4: Backend Architecture and Setup

Set up the backend architecture using Node.js, Express.js, and MongoDB. Organize the project into separate folders for models, routes, services, middleware, and tests.

Follow separation of concerns, SOLID principles, and clean code practices. Implement the database connection and application configuration first. Avoid unnecessary dependencies and keep the structure scalable.

### Prompt 5: Backend API Development in Small Steps

Develop the backend APIs one module at a time. Follow the planned implementation priority and complete authentication, event management, event search, ticket booking, and cancellation separately.

For every module, first understand its requirements, identify dependencies, implement the service logic, create routes, add validation, and handle errors. Do not modify unrelated modules unless required.

### Prompt 6: Test-Driven Development (TDD)

Follow the RED-GREEN-REFACTOR approach while developing each backend module. First write failing Jest and Supertest test cases, then implement the minimum code required to pass them, and finally refactor the implementation.

Complete the tests for the current module before moving to the next module. Make sure existing tests continue passing after every change.

### Prompt 7: Module-by-Module Debugging

Whenever I encounter an error, analyze the actual error message and inspect the related model, route, service, middleware, and test files. Identify the root cause before suggesting a fix.

Avoid making unnecessary changes to unrelated files. Fix one issue at a time, rerun the relevant tests, and verify that the existing functionality is not broken.

### Prompt 8: Frontend Development with Prioritized Components

Before developing the React frontend, analyze all required pages and reusable components. Prioritize them based on dependencies, such as authentication, application layout, events dashboard, search and filtering, booking interface, My Bookings, and admin dashboard.

Develop one page or component at a time using React.js and Tailwind CSS. Complete its functionality and verify its API integration before moving to the next component.

### Prompt 9: Incremental Integration and Quality Verification

After completing each frontend and backend module, verify the integration between them. Check API endpoints, request and response formats, authentication tokens, authorization, database operations, loading states, and error handling.

Run the relevant tests after every integration step. Avoid integrating multiple unfinished modules simultaneously because it can introduce unnecessary conflicts and make debugging difficult.

### Prompt 10: Final Assessment Review and Recommendations

Review the complete Event Ticket Booking System against every requirement in the assessment document. Verify database models, backend APIs, frontend pages, authentication, admin authorization, event search, ticket booking, cancellation, and automated tests.

Check for security issues, edge cases, duplicate code, inconsistent API responses, and possible race conditions. Recommend improvements based on clean code, SOLID principles, maintainability, and production readiness. Prepare a final checklist and README documentation before submission.