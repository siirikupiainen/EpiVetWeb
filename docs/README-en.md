# EpiVetWeb

EpiVetWeb is a website, appointment booking, and clinic management system being developed for EpiVet Veterinary Clinic.

The goal of the project is to build one unified system where:

- customers can learn about the clinic's services and staff
- customers can send appointment and prescription requests
- clinic staff can manage appointments
- staff can use customer and patient records
- visit records and patient information can later be stored centrally
- the Customer and Admin interfaces use the same backend API and database

The first functional version of the Customer frontend was developed as the final project for the Introduction to Web Development course. The course project has been completed, but development of EpiVetWeb continues toward real production use.

---

# Project Overview

EpiVetWeb consists of three main parts:

```text
EpiVetWeb/
├── Customer/
├── Admin/
└── backend/
```

## Customer

The public-facing website for EpiVet customers.

## Admin

The clinic management system intended for EpiVet staff.

## backend

The future server-side application that connects the Customer and Admin interfaces to the database and is responsible for:

- authentication
- authorization
- API endpoints
- validation
- business logic
- database communication
- logging

---

# Customer – Current Features

The customer website currently includes:

- Home
- About
- Services & Pricing
- Staff
- Instructions
- Contact
- Booking
- Prescription Request

The website also includes:

- responsive user interface
- shared header and footer
- content dynamically created with TypeScript
- service and pricing information
- price list search functionality
- automatic opening hours display
- Google Maps embed
- appointment request form
- prescription request form
- form validation
- user-facing error and status messages
- Open-Meteo weather API

The Customer frontend is functional, but further visual refinement will be done later.

---

# Admin – Current Development Status

The Admin side is being rebuilt using the visual design of the previous EpiVetWeb Admin version as a reference.

The old version is used as a user interface reference, while the technical implementation is being rebuilt with a new modular TypeScript structure following the same principles as the Customer side.

Currently implemented:

## Login

- EpiVet Admin login view
- username and password fields
- error message for incorrect credentials
- temporary frontend demo login
- responsive layout

The current login is intended for development use only.

Real authentication will later be implemented in the backend.

## Dashboard

The dashboard includes:

- shared sidebar navigation
- top bar
- current user information
- current date
- quick action for creating a new visit record
- statistics cards
- appointment summary
- prescription request summary
- quick actions

The displayed information currently consists of test data or placeholder values.

## Appointments

The Admin appointment calendar currently includes:

- day view
- week view
- month view
- previous / next navigation
- Today button
- 30-minute calendar rows
- exact appointment times
- multiple appointments displayed within the same time period
- service-specific colors
- clinic opening hours
- alternating opening schedules for odd and even weeks
- highlighting of times outside normal opening hours
- appointment details displayed in a modal
- creation of new appointments
- warning for appointments outside normal opening hours

Current appointments are test data and are not stored persistently.

## Customer and Patient Records

Development of the patient record frontend has started.

Planned features include:

- customer listing
- customer search
- search by name
- search by phone number
- search by email
- search by pet name
- displaying pets linked to a customer
- adding a new customer
- adding a new pet
- customer profile view
- individual animal patient record
- visit history
- linking prescriptions and medication information to the patient

Only fictional test data is used during development.

---

# External API

The Customer homepage uses the Open-Meteo Forecast API.

The API retrieves the current weather conditions in Kauklahti:

- temperature
- apparent temperature
- weather condition
- wind speed

The weather information is displayed in the upper-right corner of the homepage hero image.

Based on the weather condition, the interface also displays:

- a weather symbol
- the weather condition as text
- a short outdoor activity tip

The API request is implemented in TypeScript using:

- `fetch()`
- `async / await`
- `Promise`
- TypeScript interfaces
- `try / catch` error handling
- HTTP response validation

If the API request fails, an error message is shown to the user instead of breaking the website.

---

# Technologies

The project currently uses:

- HTML5
- CSS3
- TypeScript
- JavaScript
- DOM API
- Fetch API
- Open-Meteo API
- Google Maps Embed
- Git / GitHub
- GitLab

Planned backend technologies:

- Node.js
- TypeScript
- Express
- PostgreSQL
- Prisma
- Zod

The final authentication and other backend technology choices will be determined during backend development.

---

# Frontend Structure

Both Customer and Admin follow the same general architectural principles.

```text
Customer/
├── HTML/
├── CSS/
│   ├── base.css
│   ├── layout.css
│   ├── components/
│   └── pages/
├── TypeScript/
│   ├── components/
│   ├── utils/
│   └── main.ts
└── JavaScript/
```

```text
Admin/
├── HTML/
├── CSS/
│   ├── base.css
│   ├── layout.css
│   ├── components/
│   └── pages/
├── TypeScript/
│   ├── components/
│   └── main.ts
└── JavaScript/
```

HTML files are kept as lightweight as possible.

Page content and reusable components are mainly created with TypeScript.

---

# TypeScript Structure

The components use:

- interfaces
- type definitions
- arrays
- objects
- functions
- conditional statements
- array methods
- DOM manipulation
- event listeners
- modules using `import` / `export`

The goal is to keep responsibilities separated and avoid creating one large JavaScript or TypeScript file.

For example, the Admin appointment feature is divided into separate modules:

```text
appointments/
├── appointmentsData.ts
├── appointmentsUtils.ts
├── appointmentsCalendar.ts
├── appointmentsModal.ts
└── appointments.ts
```

Responsibilities are separated between data, calendar logic, modals, and page coordination.

---

# Weather Component Structure

The Open-Meteo integration is divided into four modules.

## `weatherApi.ts`

Handles the API request and API data typing.

## `weatherMessages.ts`

Converts API weather codes into readable descriptions, symbols, and outdoor activity tips.

## `weatherUI.ts`

Creates the DOM elements for the weather component and updates the user interface.

## `weather.ts`

Connects the API and user interface and handles both successful API requests and error situations.

---

# Customer Appointment Booking

On the Customer booking page, the user can enter owner, pet, and appointment information.

## Owner Information

- name
- phone number
- email

## Pet Information

- name
- species
- breed
- age

## Appointment Information

- service
- preferred date
- preferred time
- reason for visit / symptoms
- additional information

The form is validated in the browser before processing.

The current Customer version creates a structured booking request from the entered data but does not yet send it to the production database.

Planned structure:

```text
Customer bookingForm.ts
        ↓
POST /api/bookings
        ↓
Backend
        ↓
Validation
        ↓
Prisma
        ↓
PostgreSQL
        ↓
Admin appointment calendar
```

Customer information is not stored in frontend `localStorage`.

---

# Prescription Request

The prescription request form can be used to request either a new prescription or a prescription renewal.

The form asks for:

- pharmacy
- medication collector's name
- medication collector's address
- pet information
- medication and strength
- indication
- phone number
- new prescription / prescription renewal

The current frontend version does not yet send real information to the server.

Planned structure:

```text
Customer prescriptionForm.ts
        ↓
POST /api/prescriptions
        ↓
Backend
        ↓
PostgreSQL
        ↓
Admin prescription requests
```

---

# Planned Data Model

The final database structure has not yet been finalized.

The initial structure includes at least:

```text
Owner
 └── Patient
      ├── Appointment
      ├── Visit
      └── PrescriptionRequest
```

Possible additional models include:

- User
- Employee
- Service
- Medication
- AuditLog

The data model will be refined before implementing the final backend database layer.

---

# Data Protection, Patient Records, and Production Use

EpiVetWeb is intended for use by a real veterinary clinic. Data protection and veterinary patient record requirements are therefore considered during system design.

Animal health information is not, by itself, human special-category health data. However, the system contains personal data related to animal owners and keepers, including:

- name
- address
- phone number
- email address
- information related to the customer relationship and services

The processing of this personal data must therefore comply with the GDPR and other applicable data protection legislation.

Relevant data protection principles include:

- lawful and transparent processing
- purpose limitation
- data minimization
- data accuracy
- appropriate retention periods
- confidentiality
- information security
- informing data subjects about processing

## Veterinary Patient Records

Under Finnish legislation concerning veterinary practice and the related Ministry of Agriculture and Forestry regulation, veterinarians are required to create and retain patient records concerning animals they examine or treat.

The patient register must include at least:

- information required to identify the animal or group of animals
- relevant medical history
- examinations performed
- information relating to samples and diagnostic imaging
- findings
- diagnosis
- treatment provided or recommended
- medication
- date of the examination or treatment procedure
- person who performed the procedure

Diagnostic images created during examinations also form part of the patient register.

Animal patient records must be retained for at least three years from the date of the most recent entry.

The animal owner has the right to receive patient information concerning their animal. Information may also be disclosed to an animal keeper or an authorized person as permitted by the applicable regulation.

A private veterinary service provider is responsible for retaining patient records created during its operations as required by law.

Veterinary patient records are also subject to statutory confidentiality obligations applicable to veterinarians and other persons participating in the work.

## Technical Requirements for Production

Before real customer or patient information is stored in the system, at least the following will be implemented:

- secure backend
- database
- user authentication
- role-based authorization
- server-side input validation
- secure password storage
- HTTPS
- secure session or token handling
- restricted database permissions
- backups
- recovery procedures
- logging
- auditing of relevant actions involving patient information
- documentation of personal data processing
- privacy notice
- appropriate retention and deletion procedures

The exact scope of audit logging will be defined later based on system use cases and applicable requirements.

The production system must not rely on frontend protection alone.

Authorization and data handling rules will always be enforced by the backend.

---

# Development-Stage Security

In the current development version:

- no real customer or patient information is used
- all visible customer information is fictional test data
- data is not stored in `localStorage`
- Customer forms are not yet sent to a production database
- the Admin patient record system uses test data
- the Admin appointment calendar uses test data
- the Admin login is not a production-ready authentication solution
- passwords or other secrets must not be stored in frontend code in production
- `.env` files and other secrets must not be committed to Git

---

# Running the Project

Customer and Admin are currently separate TypeScript projects.

## Customer

Navigate to the Customer folder:

```bash
cd Customer
```

Compile TypeScript:

```bash
npx tsc
```

TypeScript source:

```text
Customer/TypeScript/
```

Compiled JavaScript:

```text
Customer/JavaScript/
```

The frontend can be opened, for example, using VS Code Live Server:

```text
Customer/HTML/Homepage/index.html
```

---

## Admin

Navigate to the Admin folder:

```bash
cd Admin
```

Install dependencies when required:

```bash
npm install
```

Compile TypeScript:

```bash
npx tsc
```

TypeScript source:

```text
Admin/TypeScript/
```

Compiled JavaScript:

```text
Admin/JavaScript/
```

The Admin login page can be opened using Live Server:

```text
Admin/HTML/Login/login.html
```

---

# TypeScript Configuration

Customer and Admin use TypeScript `strict` mode.

Important settings include:

```text
target: ES2020
module: ES2020
moduleResolution: bundler
strict: true
```

The goal is to use strong typing throughout the frontend and later in the backend as well.

---

# Coding Conventions

The project follows these conventions:

- use `const` whenever a variable does not need to be reassigned
- use `let` only for changing values
- do not use `var`
- avoid the `any` type
- camelCase for variables and functions
- PascalCase for interfaces and type definitions
- kebab-case for CSS classes
- named exports
- one clear responsibility per function
- separate components for different responsibilities
- prefer `textContent` over `innerHTML`
- use semantic HTML
- use labels and, when appropriate, `fieldset` / `legend` in forms
- use descriptive `alt` text for images
- provide user-facing feedback in error situations
- separate API communication from UI logic
- never access the database directly from the frontend

Files are not split merely to increase the number of files. Every module should have a clear responsibility.

---

# Responsive Design and Accessibility

The Customer and Admin interfaces are intended to work on:

- desktop screens
- tablets
- mobile devices

CSS uses:

- CSS Grid
- Flexbox
- media queries
- CSS variables

Accessibility considerations include:

- semantic HTML
- logical heading hierarchy
- form labels
- keyboard navigation
- visible focus states
- descriptive link text
- image alt text
- sufficient color contrast
- understandable user-facing error messages

---

# EpiVet – Color Reference

This section contains colors used in different versions of EpiVetWeb.

The goal is to preserve the original EpiVet visual identity across both the Customer and Admin interfaces.

Not every color needs to be used in the final version.

---

## Main Dark Background Colors

| Name | Hex | Usage |
|---|---|---|
| Background | `#10120e` | Main background |
| Old Background | `#14170f` | Main background in an older version |
| Deep Background | `#0d100b` | Header, footer, sidebar, and very dark areas |
| Surface | `#1f241c` | Cards, panels, and form fields |
| Dark Green | `#343d2a` | Panels, active states, and sections |

---

## Green / Olive Palette

| Name | Hex |
|---|---|
| Green Dark | `#343d2a` |
| Green | `#414834` |
| Olive | `#676c4b` |
| Sage | `#a3ac85` |
| Sage Light | `#c2c5aa` |

---

## Brown / Earth Tone Palette

| Name | Hex |
|---|---|
| Brown Dark | `#572e0e` |
| Brown | `#7e4f23` |
| Brown Light | `#926639` |
| Camel | `#a68a64` |
| Sand | `#b6ad90` |

---

## Neutral Colors

| Name | Hex |
|---|---|
| White | `#ffffff` |
| Off White | `#f5f3eb` |
| Old Off White | `#f4f2e9` |
| Dark Gray | `#4c4c4c` |
| Dark Gray Hover | `#595959` |

---

## Appointment Service Colors

| Service | Normal | Hover |
|---|---|---|
| Surgery | `#40597a` | `#4d6a91` |
| Consultation | `#46583f` | `#53694a` |
| Dental Care | `#6e5436` | `#806240` |
| Vaccination | `#5c4b70` | `#6a5681` |
| Laboratory | `#386766` | `#427978` |
| Follow-up | `#5d603e` | `#6c7047` |
| Other | `#4c4c4c` | `#595959` |

---

## Warning and Error Colors

```css
/* Warning text */
#e1aaa5

/* Closed time text */
#d09892

/* Other warning colors */
#bd827d
#d79a94
```

---

## Transparent Colors

```css
/* Standard border */
rgba(194, 197, 170, 0.18)

/* White borders */
rgba(255, 255, 255, 0.12)
rgba(255, 255, 255, 0.14)
rgba(255, 255, 255, 0.25)
rgba(255, 255, 255, 0.26)

/* White text variation */
rgba(255, 255, 255, 0.84)

/* Warning backgrounds */
rgba(135, 47, 47, 0.08)
rgba(135, 47, 47, 0.15)
rgba(135, 47, 47, 0.17)
rgba(135, 47, 47, 0.22)
rgba(135, 47, 47, 0.25)

/* Warning borders */
rgba(190, 100, 100, 0.13)
rgba(190, 100, 100, 0.30)

/* Past days */
rgba(140, 140, 140, 0.10)
rgba(245, 243, 235, 0.55)
rgba(194, 197, 170, 0.45)

/* Current day highlight */
rgba(103, 108, 75, 0.07)
rgba(103, 108, 75, 0.12)

/* Overlays and shadows */
rgba(13, 16, 11, 0.97)
rgba(5, 6, 4, 0.78)
rgba(0, 0, 0, 0.20)
rgba(0, 0, 0, 0.45)
```

---

## CSS Color Palette

```css
:root {
    --bg: #10120e;
    --bg-deep: #0d100b;
    --surface: #1f241c;

    --green-dark: #343d2a;
    --green: #414834;
    --olive: #676c4b;

    --sage: #a3ac85;
    --sage-light: #c2c5aa;

    --brown-dark: #572e0e;
    --brown: #7e4f23;
    --brown-light: #926639;

    --camel: #a68a64;
    --sand: #b6ad90;

    --white: #ffffff;
    --off-white: #f5f3eb;

    --border: rgba(194, 197, 170, 0.18);
}
```

---

# Project Status

## Customer

Functional frontend version.

Completed features include:

- main pages
- navigation
- responsive layout
- TypeScript component structure
- services and pricing
- price list search
- staff pages
- instructions
- contact information
- booking form
- prescription request form
- opening hours handling
- Open-Meteo API
- API error handling

Further visual refinement is still planned.

## Admin

Development in progress.

Implemented or currently being developed:

- login
- dashboard
- shared sidebar
- shared top bar
- appointment calendar
- creating new appointments
- customer and patient records
- customer search
- adding customers

Next planned features:

- customer profile
- individual animal patient record
- visit records
- prescription requests
- completion of the remaining Admin views

## Backend

Not yet in production use.

The next major stages include:

- final data model design
- PostgreSQL
- Prisma
- backend API
- authentication
- authorization
- connecting Customer forms to the backend
- connecting Admin to the database
- logging and auditing
- backups
- production environment

---

# Note

EpiVetWeb is still under active development.

The current Customer and Admin versions can be used for user interface and functionality development and demonstration.

Real customer, owner, or patient information must not be entered into the system until the backend, database, authentication, authorization, and other production security requirements have been implemented and reviewed.