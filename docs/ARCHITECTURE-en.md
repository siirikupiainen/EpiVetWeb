# EpiVetWeb Architecture Plan

This document defines the structure, naming conventions, coding principles, and architectural decisions used in the EpiVetWeb project.

The goal is to keep the project clear, modular, strongly typed, maintainable, and easy to extend as the application grows from a frontend website into a complete veterinary clinic system.

---

## 1. General Coding Principles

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
- Real customer or patient information must not be used as frontend test data.

---

## 2. Project Structure

The project is divided into three main areas:

```text
EpiVetWeb/
├── Admin/
├── backend/
└── Customer/
```

### Customer

The public-facing website used by EpiVet customers.

### Admin

The future administration interface for clinic staff.

### backend

The future server-side application responsible for the API, business logic, authentication, validation, and database communication.

The current working frontend is located mainly inside `Customer`.

---

## 3. Customer Frontend Structure

The Customer application is currently organized approximately as follows:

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
├── images/
├── package.json
└── tsconfig.json
```

The compiled JavaScript mirrors the TypeScript module structure inside the `JavaScript` directory.

---

## 4. Responsibility of HTML Pages

HTML files mainly provide the page shell and references to the required CSS and JavaScript files.

A typical page contains:

```html
<div id="siteHeader"></div>

<main id="pageId"></main>

<div id="siteFooter"></div>

<script
    type="module"
    src="../../JavaScript/main.js"
></script>
```

Page content is mainly created by TypeScript components.

The shared header and footer are not manually duplicated in every HTML file.

---

## 5. Shared Frontend Components

Reusable frontend functionality is separated into TypeScript components.

Examples include:

- Header
- Navigation
- Footer
- Quick information cards
- Service lists
- Staff cards
- Weather widget
- Form sections
- Contact information
- CTA sections

Shared components are stored under:

`TypeScript/components/`

Page-specific components are grouped into their own folders.

Examples:

`TypeScript/components/booking/`

`TypeScript/components/prescription/`

`TypeScript/components/services/`

---

## 6. Page Components

Each major page is divided into smaller components instead of being built in one large file.

For example, the Booking page contains:

```text
booking/
├── bookingHero.ts
├── bookingIntro.ts
├── bookingForm.ts
└── bookingSidebar.ts
```

The Prescription page contains:

```text
prescription/
├── prescriptionHero.ts
├── prescriptionIntro.ts
├── prescriptionForm.ts
├── prescriptionSidebar.ts
└── prescriptionCta.ts
```

The purpose of this structure is to keep files focused and easier to maintain.

---

## 7. main.ts

`main.ts` is the main frontend entry point.

Its responsibility is to:

- render shared components
- detect which page is currently open
- initialize the components required by that page

It should not contain all application logic.

Example concept:

```text
main.ts
   ↓
renderHeader()
   ↓
renderCurrentPage()
   ↓
renderFooter()
```

Each page renderer first checks whether the corresponding page element exists.

This allows the same compiled `main.js` file to be used on multiple HTML pages.

---

## 8. DOM Manipulation

The frontend uses the DOM API to construct interface elements dynamically.

Common methods include:

- `document.createElement()`
- `document.getElementById()`
- `document.querySelector()`
- `append()`
- `appendChild()`
- `textContent`
- `addEventListener()`

User-provided or API-provided content should primarily be inserted using `textContent`.

`innerHTML` should be avoided unless there is a clear and safe reason to use it.

---

## 9. CSS Structure

### base.css

Contains global Customer-side styles such as:

- CSS variables
- color palette
- typography
- body styles
- resets
- general element styles

### layout.css

Contains shared layout rules such as:

- containers
- sections
- general spacing
- site-wide layout behavior

### CSS/components/

Contains styles for reusable components.

Examples:

- header
- footer
- buttons
- quick information cards
- service lists
- staff cards
- weather widget

### CSS/pages/

Contains page-specific styles.

Page styles are divided into smaller files where appropriate.

Example:

```text
CSS/pages/booking/
├── booking-hero.css
├── booking-intro.css
├── booking-form.css
└── booking-sidebar.css
```

---

## 10. TypeScript Conventions

The project uses TypeScript with `strict` mode enabled.

Important configuration principles include:

```text
target: ES2020
module: ES2020
moduleResolution: bundler
strict: true
```

Interfaces and type definitions are used when data has a defined structure.

Examples include:

- service data
- staff profiles
- booking requests
- prescription requests
- weather API responses

The frontend avoids `any` whenever possible.

---

## 11. Forms

The Booking and Prescription pages currently contain frontend forms.

Forms use semantic elements such as:

- `form`
- `fieldset`
- `legend`
- `label`
- `input`
- `select`
- `textarea`
- `button`

Browser validation is used where appropriate through attributes such as:

- `required`
- `type="email"`
- `type="tel"`

TypeScript also checks form validity before processing.

---

## 12. Booking Data Flow

The current Booking page creates a structured booking request object in the frontend.

The future production flow is planned as:

```text
bookingForm.ts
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
EpiVet Admin
```

The current frontend demo does not send real booking information to a production database.

Booking data is not stored in `localStorage`.

---

## 13. Prescription Request Data Flow

The Prescription page follows the same architecture.

Planned flow:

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
EpiVet Admin
```

Real patient information is not currently sent from the frontend.

---

## 14. External API Architecture

External APIs should be isolated from UI logic where possible.

The current Open-Meteo implementation is divided into four modules:

```text
weather/
├── weather.ts
├── weatherApi.ts
├── weatherMessages.ts
└── weatherUI.ts
```

### weatherApi.ts

Responsible for:

- creating the Open-Meteo request
- calling `fetch()`
- checking the HTTP response
- converting the response to typed data
- throwing errors when the request fails

### weatherMessages.ts

Responsible for:

- converting Open-Meteo weather codes into readable descriptions
- selecting weather symbols
- creating weather-related outdoor activity messages

### weatherUI.ts

Responsible for:

- creating weather DOM elements
- displaying temperature
- displaying weather descriptions
- displaying wind and apparent temperature
- showing loading and error states

### weather.ts

Coordinates the weather feature.

It:

- calls the API module
- waits for the response using `async / await`
- updates the UI
- handles errors with `try / catch`

The general structure is:

```text
main.ts
   ↓
weather.ts
   ↓
weatherApi.ts
   ↓
Open-Meteo API
   ↓
weatherUI.ts
```

---

## 15. Error Handling

The application should remain usable when something fails.

Examples currently include:

- form validation
- missing DOM elements
- failed weather API requests
- invalid HTTP responses
- missing API data

API errors are caught using `try / catch`.

The user receives a readable error message instead of the application crashing.

Unexpected technical details can be logged using `console.error()` during development.

---

## 16. Opening Hours Utility

Opening-hours logic is separated into:

`TypeScript/utils/openingHours.ts`

The utility determines the current ISO week and whether the clinic is open according to the even/odd week schedule.

This logic is kept outside the homepage component because it represents reusable application logic rather than visual layout.

Holiday and exceptional opening hours are not yet handled.

---

## 17. Planned Backend Structure

The backend is not yet a completed production component.

The planned structure is modular:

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
│   │   ├── owner/
│   │   │   ├── ownerRoutes.ts
│   │   │   ├── ownerController.ts
│   │   │   ├── ownerService.ts
│   │   │   ├── ownerValidator.ts
│   │   │   └── ownerTypes.ts
│   │   │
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

The exact structure may change as backend development progresses.

---

## 18. Planned Backend Responsibilities

### Routes

Define API endpoints.

Examples:

```text
GET /patients
POST /patients
POST /bookings
POST /prescriptions
```

### Controller

Receives HTTP requests and returns HTTP responses.

Controllers should not contain large amounts of business logic.

### Service

Contains the main business logic.

Examples:

- creating bookings
- creating patients
- processing prescription requests
- updating appointments

### Validator

Validates incoming data before it reaches business logic.

A schema validation library such as Zod may be used.

### Types

Contains TypeScript types related to the module.

### Database

Contains shared database and Prisma Client functionality.

---

## 19. Prisma Conventions

The planned database uses PostgreSQL through Prisma.

Prisma model names use `PascalCase`.

Examples:

- `Owner`
- `Patient`
- `Appointment`
- `Visit`
- `PrescriptionRequest`

Fields use `camelCase`.

Examples:

- `firstName`
- `lastName`
- `ownerId`
- `patientId`
- `createdAt`

Avoid unclear abbreviations.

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

## 20. Relationship Between Frontend and Backend

The frontend must never access PostgreSQL directly.

The intended architecture is:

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

The frontend requests data from the backend API.

The backend:

- validates the request
- applies business logic
- communicates with the database
- returns an appropriate response

---

## 21. Security Principles

Do not store the following in frontend code:

- passwords
- API secrets
- database passwords
- authentication secrets
- real patient information used only for testing

Environment variables must not be committed to Git.

The `.env` file must be excluded through `.gitignore`.

Only fictional test data should be used during development.

Real customer and patient information should only be handled after the required security controls are implemented.

These include at minimum:

- authentication
- authorization
- input validation
- secure password handling
- HTTPS
- audit logging where required
- backups
- secure database configuration
- production environment configuration

---

## 22. Patient and Health Data

Veterinary patient and customer information must be treated as sensitive application data.

The current frontend demo does not store real patient information.

In particular:

- booking data is not stored in frontend `localStorage`
- prescription request data is not stored in frontend `localStorage`
- real patient data must not be hard-coded into frontend files
- production data must be processed through the backend

Frontend code should contain only the information required to display the user interface.

---

## 23. Accessibility Principles

The frontend should follow basic accessibility practices.

These include:

- semantic HTML
- logical heading hierarchy
- descriptive link text
- form labels
- `fieldset` and `legend` for grouped form controls
- meaningful image `alt` text
- keyboard-accessible interactive elements
- sufficient color contrast
- user-visible error messages

Accessibility should be considered when new components are added.

---

## 24. Responsive Design

The Customer interface should remain usable on:

- desktop screens
- tablets
- mobile devices

CSS Grid and Flexbox are used for layouts.

Media queries are used to adjust:

- columns
- spacing
- typography
- navigation
- forms
- cards
- weather information

Desktop layouts should not simply be scaled down for mobile. Components should adapt to smaller screens.

---

## 25. Decision Rule for New Files

Before adding a new file, define its responsibility.

### Is it specific to one page?

Place it under the relevant page or page component folder.

Example:

`components/booking/`

### Is it a reusable UI component?

Place it under:

`components/`

### Does it retrieve external data?

Use a dedicated API module.

Example:

`weatherApi.ts`

### Does it represent shared application logic?

Place it under:

`utils/`

### Is it backend business logic?

Place it inside the relevant backend service module.

### Does it communicate with the database?

Keep the database interaction in the backend.

---

## 26. Development Rule

New functionality should be implemented with the smallest reasonable responsibility per module.

Before writing a large file, consider whether it should be separated into:

- data
- API communication
- business logic
- UI rendering
- validation
- reusable utilities

However, files should not be split only for the sake of creating more files. A separate module should have a clear responsibility.

---

## 27. Goal

EpiVetWeb should be:

- clear
- modular
- strongly typed
- maintainable
- responsive
- accessible
- easy to extend
- secure by design
- consistent across frontend and backend

The current Customer frontend preserves the visual identity and color palette of the earlier EpiVetWeb versions while rebuilding the technical structure in a cleaner and more modular way.

The long-term goal is to connect the Customer website, Admin interface, backend API, and PostgreSQL database into one secure EpiVet system.