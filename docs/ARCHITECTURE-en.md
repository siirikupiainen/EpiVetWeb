# EpiVetWeb Architecture Plan

This document defines the structure, naming conventions, and coding principles used in the EpiVetWeb project.

The goal is to keep the project clear, modular, and maintainable even as the project grows.

---

## 1. General Coding Principles

- Variables and functions: camelCase
- Types and interfaces: PascalCase
- CSS classes: kebab-case
- Use const and let
- Do not use var
- Prefer arrow functions
- Use named exports
- Avoid the any type
- One function should have one clear responsibility
- File names should describe their responsibility
- Avoid very large files with hundreds or thousands of lines
- Reusable functionality should be separated into components or modules
- Comments should explain why something is done, not obvious code
- Git commits should be small and descriptive

---

## 2. Frontend Structure

The Customer side is organized as follows:

Customer/
│
├── HTML/
│   ├── Homepage/
│   │   └── index.html
│   ├── Services/
│   │   └── services.html
│   ├── Staff/
│   │   └── staff.html
│   └── Contact/
│       └── contact.html
│
├── CSS/
│   ├── base.css
│   ├── layout.css
│   │
│   ├── components/
│   │   ├── header.css
│   │   ├── footer.css
│   │   ├── button.css
│   │   ├── card.css
│   │   └── weather.css
│   │
│   └── pages/
│       ├── homepage.css
│       ├── services.css
│       ├── staff.css
│       └── contact.css
│
└── TypeScript/
    ├── main.ts
    │
    ├── components/
    │   ├── header.ts
    │   ├── footer.ts
    │   └── weather/
    │       ├── weatherApi.ts
    │       ├── weatherMessages.ts
    │       ├── weatherTypes.ts
    │       └── weatherUI.ts
    │
    └── utils/

---

## 3. Responsibility of HTML Pages

HTML files mainly contain page-specific structure and placeholders for shared components.

Example:

<div id="siteHeader"></div>

<main>
    Page-specific content
</main>

<div id="siteFooter"></div>

The header and footer are not copied manually into every HTML file.

---

## 4. Shared Frontend Components

TypeScript renders reusable components into the DOM.

Shared components can include:

- Header
- Navigation
- Footer
- Buttons
- Weather widget
- Service card
- Staff card
- Modal
- Form field
- Error message

Components are stored in the TypeScript/components folder.

---

## 5. Responsibilities of TypeScript Components

### header.ts

Renders the shared site header and navigation.

### footer.ts

Renders the shared footer.

### main.ts

Acts as the entry point for page functionality.

main.ts should not contain all application logic. It should initialize the required components and modules.

### weatherApi.ts

Responsible only for retrieving weather data from the external API.

### weatherMessages.ts

Contains the logic for creating messages based on weather data.

Example:

Good weather:
"Perfect weather to take your dog for a long walk!"

### weatherTypes.ts

Contains TypeScript types and interfaces related to the weather feature.

### weatherUI.ts

Responsible for the weather widget DOM elements and displaying the data to the user.

---

## 6. CSS Structure

### base.css

Contains global Customer-side styles such as:

- CSS variables
- colors
- fonts
- body styles
- resets
- general text styles

### layout.css

Contains general site layout rules.

### CSS/components/

Contains styles for individual reusable components.

### CSS/pages/

Contains styles that are specific to one page.

---

## 7. Backend Structure

The backend is organized in a modular way:

backend/
│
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
│   │   └── visit/
│   │
│   ├── middleware/
│   ├── errors/
│   ├── database/
│   └── utils/
│
├── prisma7.config.ts
├── package.json
└── tsconfig.json

---

## 8. Backend Responsibilities

### Routes

Define API endpoints.

Examples:

GET /patients

POST /patients

### Controller

Receives the HTTP request and returns the HTTP response.

### Service

Contains the main business logic of the application.

### Validator

Validates incoming data before it is processed.

Zod may later be used for validation.

### Types

Contains TypeScript types related to the module.

### Database

Contains shared database and Prisma Client logic.

---

## 9. Prisma Conventions

Prisma uses a PostgreSQL database.

Prisma model names use:

PascalCase

Examples:

Owner
Patient
Appointment
Visit

Fields use:

camelCase

Examples:

firstName
lastName
ownerId
patientId
createdAt

Avoid unclear abbreviations.

Do not use:

fn
ln
patId
ownr

Use:

firstName
lastName
patientId
ownerId

---

## 10. Relationship Between Frontend and Backend

The frontend never accesses PostgreSQL directly.

Structure:

Frontend
↓
API
↓
Backend
↓
Prisma
↓
PostgreSQL

The frontend requests data from the backend API.

The backend processes the request and uses Prisma to communicate with the database.

---

## 11. External APIs

External APIs are handled through separate API modules.

Example for the weather feature:

weatherApi.ts
↓
Open-Meteo API
↓
weatherUI.ts

API responses are treated as untrusted external data.

User-provided or API-provided content should primarily be added to the DOM using textContent.

---

## 12. Security

Do not store the following in the frontend:

- passwords
- API secrets
- database passwords
- real patient data for testing purposes

The .env file is not committed to GitHub.

Only fictional test data is used during development.

Real patient data is only used after the following are properly implemented:

- authentication
- authorization
- validation
- audit logging
- backups
- HTTPS
- production environment

---

## 13. Decision Rule for New Files

Before adding a new feature, define its responsibility.

Is it specific to one page?

→ pages

Is it a reusable UI element?

→ components

Does it retrieve external data?

→ api / service

Is it a TypeScript type?

→ types

Is it a shared utility function?

→ utils

Does it handle database operations?

→ backend / service / database

---

## 14. Goal

EpiVetWeb should be:

- clear
- modular
- strongly typed
- maintainable
- easy to extend
- built with security in mind
- consistent across frontend and backend

The new version should preserve the visual style and color palette of the old EpiVetWeb version, while rebuilding the technical structure in a cleaner and more modular way.