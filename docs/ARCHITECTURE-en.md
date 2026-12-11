# EpiVetWeb – Architecture Plan

This document defines the structure, naming conventions, coding principles, and architectural decisions used in the EpiVetWeb project.

EpiVetWeb is being developed for a real veterinary clinic, so the goal is not only to create a functional user interface, but also a long-term, secure, and maintainable system.

The system consists of three main parts:

- Customer website
- Admin management system
- backend and database

The goal is to keep the project:

- clear
- modular
- strongly typed
- maintainable
- easy to test
- easy to extend
- secure
- consistent across the Customer, Admin, and backend parts

---

# 1. General Coding Principles

- Variables and functions use `camelCase`.
- Types and interfaces use `PascalCase`.
- CSS classes use `kebab-case`.
- Use `const` whenever a value does not need to be reassigned.
- Use `let` only for values that change.
- Do not use `var`.
- Prefer arrow functions.
- Use named exports.
- Avoid the `any` type unless there is a justified reason.
- One function should have one clear responsibility.
- File names should describe their responsibility.
- Avoid unnecessarily large files.
- Reusable functionality should be separated into components or modules.
- Prefer `textContent` over `innerHTML`.
- Comments should describe responsibilities or explain why something is done.
- Git commits should be small and descriptive.
- Real customer or patient information must not be used as development test data.
- Frontend code must not contain production passwords, API secrets, or database credentials.
- The frontend must never connect directly to the database.
- Authorization must always be enforced by the backend.

---

# 2. Main Project Architecture

EpiVetWeb is divided into three main parts:

```text
EpiVetWeb/
├── Customer/
├── Admin/
└── backend/
```

## Customer

The public-facing website for customers.

Customer is responsible for:

- presenting the clinic
- services and pricing
- staff information
- customer instructions
- contact information
- appointment requests
- prescription requests

## Admin

The clinic staff interface.

Admin will eventually be responsible for:

- appointment management
- customer records
- animal patient records
- visit records
- prescription requests
- medication information
- supporting clinic staff workflows

## backend

The server-side application.

The backend is responsible for:

- API endpoints
- authentication
- authorization
- validation
- business logic
- database communication
- logging
- error handling
- secure data processing

---

# 3. Customer Frontend Structure

The Customer application is organized approximately as follows:

```text
Customer/
├── CSS/
│   ├── base.css
│   ├── layout.css
│   │
│   ├── components/
│   │   ├── button.css
│   │   ├── footer.css
│   │   ├── header.css
│   │   ├── quick-info.css
│   │   ├── service-list.css
│   │   ├── staff-cards.css
│   │   └── weather.css
│   │
│   └── pages/
│       ├── about/
│       ├── booking/
│       ├── contact/
│       ├── homepage/
│       ├── instructions/
│       ├── prescription/
│       ├── services/
│       └── staff/
│
├── HTML/
│   ├── About/
│   │   └── about.html
│   ├── Booking/
│   │   └── booking.html
│   ├── Contact/
│   │   └── contact.html
│   ├── Homepage/
│   │   └── index.html
│   ├── Instructions/
│   │   └── instructions.html
│   ├── Prescription/
│   │   └── prescription.html
│   ├── Services/
│   │   └── services.html
│   └── Staff/
│       └── staff.html
│
├── JavaScript/
│
├── TypeScript/
│   ├── components/
│   │   ├── about/
│   │   ├── booking/
│   │   ├── contact/
│   │   ├── homepage/
│   │   ├── instructions/
│   │   ├── prescription/
│   │   ├── services/
│   │   ├── staff/
│   │   ├── footer.ts
│   │   ├── header.ts
│   │   ├── quickInfo.ts
│   │   ├── serviceList.ts
│   │   └── staffCards.ts
│   │
│   ├── utils/
│   │   └── openingHours.ts
│   │
│   ├── weather/
│   │   ├── weather.ts
│   │   ├── weatherApi.ts
│   │   ├── weatherMessages.ts
│   │   └── weatherUI.ts
│   │
│   └── main.ts
│
├── package.json
└── tsconfig.json
```

Compiled JavaScript follows the TypeScript module structure inside the `JavaScript` directory.

---

# 4. Admin Frontend Structure

Admin follows the same architectural principles as Customer.

The previous EpiVetWeb Admin version is used as a visual reference, but the technical implementation is being rebuilt with a modular structure.

Current structure:

```text
Admin/
├── HTML/
│   ├── Login/
│   │   └── login.html
│   ├── Dashboard/
│   │   └── dashboard.html
│   ├── Appointments/
│   │   └── appointments.html
│   └── Customers/
│       └── customers.html
│
├── CSS/
│   ├── base.css
│   ├── layout.css
│   │
│   ├── components/
│   │   ├── button.css
│   │   └── form.css
│   │
│   └── pages/
│       ├── login/
│       │   └── login.css
│       ├── dashboard/
│       │   └── dashboard.css
│       ├── appointments/
│       │   └── appointments.css
│       └── customers/
│           └── customers.css
│
├── JavaScript/
│
├── TypeScript/
│   ├── components/
│   │   ├── login/
│   │   │   └── loginForm.ts
│   │   │
│   │   ├── dashboard/
│   │   │   └── dashboard.ts
│   │   │
│   │   ├── appointments/
│   │   │   ├── appointments.ts
│   │   │   ├── appointmentsData.ts
│   │   │   ├── appointmentsUtils.ts
│   │   │   ├── appointmentsCalendar.ts
│   │   │   └── appointmentsModal.ts
│   │   │
│   │   ├── customers/
│   │   │   ├── customers.ts
│   │   │   ├── customersData.ts
│   │   │   ├── customersList.ts
│   │   │   └── customersModal.ts
│   │   │
│   │   ├── sidebar.ts
│   │   └── topbar.ts
│   │
│   └── main.ts
│
├── package.json
└── tsconfig.json
```

This structure will later be extended with modules such as:

```text
components/
├── owner/
├── patient/
├── visit/
└── prescriptions/
```

---

# 5. Responsibility of HTML Pages

HTML files are kept as lightweight as possible.

Their main responsibilities are:

- defining the document structure
- loading CSS files
- containing required root elements
- loading `main.js`

Customer example:

```html
<div id="siteHeader"></div>

<main id="pageId"></main>

<div id="siteFooter"></div>

<script
    type="module"
    src="../../JavaScript/main.js"
></script>
```

Admin example:

```html
<div id="adminSidebar"></div>

<div class="admin-main">

    <div id="adminTopbar"></div>

    <main id="pageId"></main>

</div>

<script
    type="module"
    src="../../JavaScript/main.js"
></script>
```

Shared structures are not copied manually into every HTML file.

---

# 6. Shared Frontend Components

Reusable functionality is separated into shared components.

Customer examples:

- Header
- Navigation
- Footer
- Quick information cards
- Service lists
- Staff cards
- Weather component
- CTA sections

Admin examples:

- Sidebar
- Topbar
- Buttons
- Form styles
- Modal structures
- Future table and notification components

A shared component should be as independent as possible from an individual page.

---

# 7. Page-Specific Components

Major pages are divided into smaller modules when they contain multiple responsibilities.

Customer Booking:

```text
booking/
├── bookingHero.ts
├── bookingIntro.ts
├── bookingForm.ts
└── bookingSidebar.ts
```

Customer Prescription:

```text
prescription/
├── prescriptionHero.ts
├── prescriptionIntro.ts
├── prescriptionForm.ts
├── prescriptionSidebar.ts
└── prescriptionCta.ts
```

Admin Appointments:

```text
appointments/
├── appointments.ts
├── appointmentsData.ts
├── appointmentsUtils.ts
├── appointmentsCalendar.ts
└── appointmentsModal.ts
```

Admin Customers:

```text
customers/
├── customers.ts
├── customersData.ts
├── customersList.ts
└── customersModal.ts
```

Files should not be split only to increase the number of files.

Every module should have a clear responsibility.

---

# 8. main.ts

Customer and Admin have separate `main.ts` files.

`main.ts` acts as the application entry point.

Its responsibilities are:

- detecting the current page
- initializing the required components
- initializing shared layout components

It should not contain application business logic.

General principle:

```text
main.ts
   ↓
detect page
   ↓
render shared layout
   ↓
render page-specific component
```

For example, in Admin:

```text
main.ts
   ↓
renderSidebar()
   ↓
renderTopbar()
   ↓
renderAppointments()
```

---

# 9. DOM Manipulation

The frontend uses the DOM API to build interface elements dynamically.

Common methods include:

- `document.createElement()`
- `document.getElementById()`
- `document.querySelector()`
- `append()`
- `appendChild()`
- `replaceChildren()`
- `textContent`
- `addEventListener()`

User-provided or API-provided content is primarily inserted using `textContent`.

`innerHTML` is avoided especially when content may contain external or user-provided data.

---

# 10. CSS Structure

Customer and Admin follow the same principle:

```text
CSS/
├── base.css
├── layout.css
├── components/
└── pages/
```

## base.css

Contains:

- CSS variables
- color palette
- typography
- resets
- global styles

## layout.css

Contains:

- shared page structure
- containers
- sidebar
- top bar
- shared layout rules

## components/

Contains reusable UI styles.

## pages/

Contains styles specific to an individual page.

---

# 11. TypeScript Conventions

Customer and Admin use TypeScript `strict` mode.

Important settings:

```text
target: ES2020
module: ES2020
moduleResolution: bundler
strict: true
```

Interfaces and type definitions are used whenever data has a clear structure.

Examples:

- `Appointment`
- `AppointmentService`
- `AppointmentStatus`
- `Customer`
- `PetSummary`
- `BookingRequest`
- `PrescriptionRequest`
- `CurrentWeather`

The `any` type is avoided.

---

# 12. Temporary Frontend Test Data

Admin currently uses fictional TypeScript test data during development.

Examples:

```text
appointmentsData.ts
customersData.ts
```

The purpose of this data is to:

- enable UI development before the backend is ready
- test views and application logic
- help define the data structures required by the future API

Test data is not persistent.

Reloading the page restores the original data.

Test data will not be used in production.

---

# 13. Customer Appointment Data Flow

The current Customer Booking page creates a booking request object in the frontend.

Future production flow:

```text
Customer bookingForm.ts
        ↓
POST /api/bookings
        ↓
Backend API
        ↓
Validation
        ↓
Business logic
        ↓
Prisma
        ↓
PostgreSQL
        ↓
Admin appointment calendar
```

Customer never communicates directly with the database.

---

# 14. Admin Appointment Architecture

The Admin appointment feature is divided into five modules.

## appointmentsData.ts

Currently contains:

- `Appointment` interface
- service types
- status types
- test data

Later, the data will come from the backend.

## appointmentsUtils.ts

Contains:

- date handling
- ISO week number calculation
- opening hours logic
- calendar slot generation
- service and status labels

## appointmentsCalendar.ts

Responsible for:

- day view
- week view
- month view
- placing appointments into the calendar

Visible calendar rows use 30-minute intervals.

Actual appointment times may still be:

- 09:15
- 09:45
- 10:15

Multiple appointments may be displayed within the same time slot.

## appointmentsModal.ts

Responsible for:

- displaying appointment details
- creating a new appointment
- warning about appointments outside normal opening hours

## appointments.ts

Coordinates the entire appointment page.

---

# 15. Opening Hours Handling

Customer opening hours logic is located in:

```text
Customer/TypeScript/utils/openingHours.ts
```

The corresponding Admin calendar logic is located in:

```text
Admin/TypeScript/components/appointments/appointmentsUtils.ts
```

Current schedule:

Odd-numbered weeks:

- Monday
- Wednesday
- Friday

Even-numbered weeks:

- Monday
- Tuesday
- Wednesday
- Thursday

Normal opening hours:

```text
09:15–14:00
```

Public holidays and exceptional opening hours are not yet handled.

In the future, opening hours should be managed through backend or database data instead of being hard-coded in frontend logic.

---

# 16. Patient Record Frontend Architecture

The patient record system separates the customer/owner from the animal patient.

Current relationship:

```text
Customer / Owner
        ↓
Pet / Patient
```

Current frontend models:

```text
Customer
├── id
├── name
├── phone
├── email
├── address
└── pets[]
```

```text
PetSummary
├── id
├── name
└── species
```

The current structure is intended for frontend development.

The final database model will contain more detailed information.

Patient record modules:

## customersData.ts

Contains test customers and pets.

## customersList.ts

Responsible for:

- rendering the customer list
- search functionality
- customer selection

## customersModal.ts

Currently responsible for:

- adding a new customer
- adding the first pet

## customers.ts

Coordinates the entire patient record page.

---

# 17. Future Owner and Patient Record Structure

The next development stage separates the owner and animal patient into their own views.

Planned navigation:

```text
Patient Records
      ↓
Owner
      ↓
Animal Patient
      ↓
Patient Record
```

The owner profile may contain:

- name
- address
- phone number
- email
- animals owned
- appointments

The animal patient record may contain:

- name
- species
- breed
- sex
- date of birth
- identification / microchip
- weight
- owner
- visit history
- diagnoses
- examinations
- medications
- prescriptions
- attachments
- diagnostic imaging

Final fields will be defined before the database model is finalized.

---

# 18. Prescription Request Data Flow

The Customer Prescription page follows a similar architecture.

```text
prescriptionForm.ts
        ↓
POST /api/prescriptions
        ↓
Backend API
        ↓
Validation
        ↓
Business logic
        ↓
Prisma
        ↓
PostgreSQL
        ↓
Admin prescription requests
```

The frontend does not store prescription requests in `localStorage`.

---

# 19. External API Architecture

External APIs are separated from UI logic.

Current Open-Meteo implementation:

```text
weather/
├── weather.ts
├── weatherApi.ts
├── weatherMessages.ts
└── weatherUI.ts
```

## weatherApi.ts

Responsible for:

- creating the API request
- calling `fetch()`
- checking the HTTP response
- typing the returned data
- throwing errors

## weatherMessages.ts

Responsible for:

- interpreting weather codes
- weather descriptions
- symbols
- outdoor activity tips

## weatherUI.ts

Responsible for the user interface.

## weather.ts

Coordinates the API and UI.

---

# 20. Error Handling

The application should remain usable when errors occur.

Frontend error handling includes:

- invalid user input
- missing DOM elements
- failed API requests
- invalid HTTP responses
- missing API data
- invalid login credentials in the development version

Users should receive understandable error messages.

Technical errors can be logged during development using:

```ts
console.error()
```

Backend error handling will later be centralized in middleware.

---

# 21. Authentication

The current Admin login is only a frontend development version.

It is not considered production-ready authentication.

Production flow:

```text
Admin Login
    ↓
POST /api/auth/login
    ↓
Backend
    ↓
Credential validation
    ↓
Session / token
    ↓
Admin
```

Passwords must not be stored in frontend code.

Passwords will only be stored securely hashed in the backend.

Possible future user roles may include:

- veterinarian
- veterinary nurse / other staff
- administrator

The final role structure will be decided based on the client's requirements.

---

# 22. Planned Backend Structure

The backend is not yet production-ready.

Planned structure:

```text
backend/
├── prisma/
│   ├── schema.prisma
│   └── migrations/
│
├── src/
│   ├── server.ts
│   │
│   ├── modules/
│   │   ├── auth/
│   │   ├── owner/
│   │   ├── patient/
│   │   ├── appointment/
│   │   ├── prescription/
│   │   └── visit/
│   │
│   ├── middleware/
│   ├── errors/
│   ├── database/
│   └── utils/
│
├── package.json
└── tsconfig.json
```

The exact structure may change during development.

---

# 23. Backend Module Structure

A backend module may contain:

```text
patient/
├── patientRoutes.ts
├── patientController.ts
├── patientService.ts
├── patientValidator.ts
└── patientTypes.ts
```

## Routes

Defines endpoints.

## Controller

Receives the HTTP request and returns the HTTP response.

## Service

Contains business logic.

## Validator

Validates incoming data.

## Types

Contains TypeScript types related to the module.

---

# 24. API Principles

The frontend communicates with the backend through an HTTP API.

Examples:

```text
GET /api/patients
GET /api/patients/:id

POST /api/patients
PATCH /api/patients/:id

GET /api/appointments
POST /api/bookings

GET /api/prescriptions
POST /api/prescriptions
```

Final endpoints will be defined during backend development.

The API should use:

- appropriate HTTP methods
- appropriate status codes
- a consistent error response structure
- server-side validation

---

# 25. Planned Data Model

Initial main relationship:

```text
Owner
 └── Patient
      ├── Appointment
      ├── Visit
      └── PrescriptionRequest
```

Possible additional models:

```text
User
Employee
Service
Medication
AuditLog
Attachment
```

The data model will not be finalized until EpiVet's real workflows have been reviewed.

---

# 26. Prisma Conventions

The database is planned to use PostgreSQL through Prisma.

Prisma model names use:

```text
PascalCase
```

Examples:

```text
Owner
Patient
Appointment
Visit
PrescriptionRequest
```

Fields use:

```text
camelCase
```

Examples:

```text
firstName
lastName
ownerId
patientId
createdAt
```

Unclear abbreviations should be avoided.

Do not use:

```text
fn
ln
patId
ownr
```

Use:

```text
firstName
lastName
patientId
ownerId
```

---

# 27. Relationship Between Frontend and Backend

The frontend must never access PostgreSQL directly.

Architecture:

```text
Customer / Admin
       ↓
      API
       ↓
    Backend
       ↓
     Prisma
       ↓
  PostgreSQL
```

The backend:

- authenticates the user when required
- checks authorization
- validates input
- applies business logic
- communicates with the database
- returns a response

---

# 28. Security Principles

Frontend code must not contain:

- production passwords
- API secrets
- database passwords
- authentication secrets
- real patient data used only for testing

`.env` files must not be committed to Git.

The production version should include at least:

- authentication
- authorization
- server-side validation
- secure password handling
- HTTPS
- secure session/token management
- restricted database permissions
- auditing where required
- backups
- recovery procedures
- secure production environment configuration

Hiding something in the frontend is not authorization.

All authorization must be enforced by the backend.

---

# 29. Customer, Owner, and Patient Data

Animal patient information and owner personal information must be separated in the data model.

For example:

```text
Owner
├── personal information
└── patients[]
```

```text
Patient
├── animal information
├── ownerId
└── medical history
```

During development:

- real owner information is not used
- real patient information is not used
- information is not stored in `localStorage`
- fictional test data is used

Production data will be processed through the backend.

---

# 30. Patient Record Architecture Principle

In production, data belonging to the patient register must be stored in a structured and traceable manner.

Patient record information must be connectable at minimum to:

- the correct animal patient
- the correct owner
- the date of the procedure
- the user who performed the procedure

Changes to patient information must be controlled.

The system should later support appropriate logging of:

- who handled the data
- what data was handled
- when the action occurred

The exact level of auditing will be defined before production use.

---

# 31. Data Retention

Retention rules will be defined for different types of stored information.

Patient records must not be permanently deleted through an ordinary frontend delete button without a separately defined rule.

The backend is responsible for retention and deletion logic.

The frontend does not make final decisions about permanent data deletion.

---

# 32. Backups

The production database must have regular backups.

The backup solution should define:

- backup frequency
- retention period
- backup protection
- restore testing
- recovery process

Having a backup is not sufficient by itself. Restoration must also be possible and tested.

---

# 33. Logging

The backend should include technical logging.

Logs should not contain unnecessary sensitive information.

Possible log entries include:

- errors
- authentication attempts
- server events
- API errors

Patient data audit logs may be separated from normal technical logs where appropriate.

---

# 34. Accessibility Principles

Customer and Admin interfaces should consider:

- semantic HTML
- logical heading hierarchy
- descriptive link text
- form labels
- `fieldset` and `legend`
- image `alt` text
- keyboard accessibility
- visible focus states
- sufficient color contrast
- user-facing error messages

Dynamic modals should use appropriate attributes such as:

```text
role="dialog"
aria-modal="true"
aria-labelledby
```

---

# 35. Responsive Design

Both Customer and Admin should work on:

- desktop screens
- tablets
- mobile devices

Layouts use:

- CSS Grid
- Flexbox
- media queries

Desktop layouts should not simply be scaled down for mobile.

Components should adapt to smaller spaces.

Large Admin views, such as the appointment calendar, may use controlled horizontal scrolling when necessary.

---

# 36. Decision Rule for New Files

Before creating a new file, define its responsibility.

## Page-specific UI?

Place it inside the relevant page component folder.

```text
components/appointments/
```

## Reusable UI?

Place it in shared components.

```text
components/
```

## External data retrieval?

Use a dedicated API/service module.

## Shared frontend logic?

Use:

```text
utils/
```

## Backend business logic?

Place it in the module's service.

## Database operation?

Keep it in the backend.

---

# 37. Development Rule

When implementing a new feature, first identify its responsibilities.

Where appropriate, divide the feature into:

- data
- types
- UI
- API communication
- validation
- business logic
- utility functions

The appointment feature already follows this principle:

```text
appointmentsData.ts
appointmentsUtils.ts
appointmentsCalendar.ts
appointmentsModal.ts
appointments.ts
```

The goal is not to maximize the number of files, but to keep responsibilities understandable.

---

# 38. Testing Principles

As the project grows, automated testing will be added especially to backend business logic.

Areas to be tested include:

- validation
- authentication
- authorization
- appointment logic
- patient data handling
- prescription requests
- database operations

Frontend testing should at minimum cover:

- forms
- navigation
- error states
- responsive behavior
- important user flows

---

# 39. Development and Production Environments

Development and production environments must remain separate.

Development environment:

- fictional test data
- local frontend
- local backend/database later
- no real customer information

Production environment:

- HTTPS
- production database
- authentication
- authorization
- backups
- logging
- environment variables
- secure server configuration

---

# 40. Git Principles

The repository must not contain:

- `.env`
- passwords
- database credentials
- API secrets
- real customer data
- real patient data
- `node_modules`

The version control policy for generated JavaScript files will be decided based on the final build and deployment solution.

Commit messages should describe the change.

Examples:

```text
Add Admin appointment calendar
Add customer search
Refactor appointment calendar modules
Fix Admin login validation
```

---

# 41. Documentation

The project maintains at least:

```text
README.md
README_EN.md
ARCHITECTURE-FI.md
ARCHITECTURE.md
```

README describes:

- what the project does
- current development status
- running instructions
- technologies
- important production considerations

ARCHITECTURE describes:

- technical structure
- responsibilities
- naming conventions
- data flows
- security principles
- planned backend structure

Documentation should be updated whenever the project structure changes.

---

# 42. Long-Term Target Architecture

Final EpiVetWeb target structure:

```text
Customer
   │
   │
   ▼
Backend API ◄──────── Admin
   │
   │
   ▼
Prisma
   │
   │
   ▼
PostgreSQL
```

Customer and Admin do not exchange data directly.

Both use the backend API.

The backend acts as the centralized:

- security layer
- validation layer
- business logic layer
- database layer

---

# 43. Goal

EpiVetWeb should be:

- clear
- modular
- strongly typed
- maintainable
- responsive
- accessible
- secure
- testable
- documented
- easy to extend
- suitable for production use
- consistent across Customer, Admin, and backend

The Customer frontend preserves the EpiVet visual identity.

Admin is being rebuilt using the previous EpiVetWeb Admin version as a visual reference, but with a new modular technical architecture.

The long-term goal is to combine the Customer website, Admin management system, backend API, and PostgreSQL database into one secure and practical EpiVet system.