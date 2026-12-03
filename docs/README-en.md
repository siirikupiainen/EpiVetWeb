# EpiVetWeb

EpiVetWeb is a website and appointment management system project for EpiVet Veterinary Clinic.

The goal of the project is to build a unified online service for EpiVet where customers can learn about the clinic's services, staff and instructions, as well as send appointment and prescription requests.

The project is intended to be developed further into a complete system where the customer-facing website, admin panel and backend use a shared database.

The current `Customer` version also serves as the final project for the Introduction to Web Development course.

---

## Current Features

The customer website currently includes the following pages:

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

---

## External API

The homepage uses the Open-Meteo Forecast API.

The API is used to retrieve the current weather conditions in Kauklahti:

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

## Technologies

The project currently uses:

- HTML5
- CSS3
- TypeScript
- JavaScript
- DOM API
- Fetch API
- Open-Meteo API
- Google Maps Embed
- Git / GitLab

The CSS layout uses:

- CSS Grid
- Flexbox
- media queries
- CSS variables

---

## Project Structure

```text
EpiVetWeb/
├── Admin/
├── backend/
└── Customer/
    ├── CSS/
    ├── HTML/
    ├── JavaScript/
    ├── TypeScript/
    ├── docs/
    └── images/
```

`Customer` contains the public-facing website for customers.

`Admin` is intended for the clinic staff administration system.

`backend` will later connect the customer website and the admin panel to the database.

---

## TypeScript Structure

The website content is built using TypeScript components.

```text
TypeScript/
├── components/
│   ├── about/
│   ├── booking/
│   ├── contact/
│   ├── homepage/
│   ├── instructions/
│   ├── prescription/
│   ├── services/
│   └── staff/
├── utils/
│   └── openingHours.ts
├── weather/
│   ├── weather.ts
│   ├── weatherApi.ts
│   ├── weatherMessages.ts
│   └── weatherUI.ts
└── main.ts
```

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

---

## Weather Component Structure

The Open-Meteo integration is divided into four modules.

### `weatherApi.ts`

Handles the API request and API data typing.

### `weatherMessages.ts`

Converts API weather codes into weather descriptions, symbols and short outdoor activity tips.

### `weatherUI.ts`

Creates the DOM elements for the weather component and updates the user interface.

### `weather.ts`

Connects the API and user interface and handles both successful API requests and error situations.

---

## Appointment Booking

On the appointment booking page, the user can enter owner, pet and appointment information.

### Owner Information

- name
- phone number
- email

### Pet Information

- name
- species
- breed
- age

### Appointment Information

- service
- preferred date
- preferred time
- reason for visit / symptoms
- additional information

The form is validated in the browser before processing.

The current `Customer` version works as a frontend demo and does not send customer information to a real database.

The planned production structure is:

```text
bookingForm.ts
      ↓
POST /api/bookings
      ↓
Backend
      ↓
Database
      ↓
EpiVet Admin
```

Customer information is not stored in frontend `localStorage`.

---

## Prescription Request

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

The current frontend version does not yet send real patient information to the server.

Later, the information can be sent to the backend for example through:

```text
POST /api/prescriptions
```

---

## Data Security and Patient Information

Real customer or patient information is not used in the current demo and development version of the project.

In particular:

- real patient information is not stored in the frontend
- health information is not stored in `localStorage`
- form contents are not currently sent to a real production database
- only test data is used during development when necessary

In the production version, data handling will be implemented through the backend and an authenticated database connection.

---

## Running the Project

Navigate to the `Customer` folder:

```bash
cd Customer
```

Compile TypeScript:

```bash
npx tsc
```

The TypeScript source code is located in:

```text
Customer/TypeScript/
```

The compiled JavaScript is generated in:

```text
Customer/JavaScript/
```

The frontend can be opened, for example, using the VS Code Live Server extension:

```text
Customer/HTML/Homepage/index.html
```

---

## TypeScript Configuration

The project uses TypeScript `strict` mode.

Important settings:

```text
target: ES2020
module: ES2020
moduleResolution: bundler
strict: true
```

Source directory:

```text
TypeScript/
```

JavaScript output directory:

```text
JavaScript/
```

---

## Coding Conventions

The project aims to follow these coding conventions:

- use `const` whenever a variable does not need to be reassigned
- use `let` only for changing values
- avoid the `any` type unless there is a justified reason
- camelCase for variables and functions
- PascalCase for interfaces and type definitions
- kebab-case for CSS classes
- named exports
- separate components for different responsibilities
- prefer `textContent` over `innerHTML`
- use semantic HTML
- use `label`, `fieldset` and `legend` in forms
- use descriptive `alt` text for images
- provide user-facing feedback in error situations

---

## Responsive Design

The website is designed to work on:

- desktop screens
- tablets
- mobile devices

The CSS uses media queries together with Grid and Flexbox layouts.

On smaller screens, content changes from multi-column layouts to single-column layouts.

---

# EpiVet – Color Reference

This section contains colors used in different versions of EpiVetWeb.

Not all colors need to be used in the final version. The purpose is to keep the color palette as a reference and make it easier to build a consistent visual identity.

---

## Main Dark Background Colors

| Name | Hex | Usage |
|---|---|---|
| Background | `#10120e` | Main background |
| Old Background | `#14170f` | Main background in an older version |
| Deep Background | `#0d100b` | Header, footer and very dark areas |
| Surface | `#1f241c` | Cards, panels and form fields |
| Dark Green | `#343d2a` | Panels, hover states and sections |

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

## Project Status

The `Customer` website is a functional frontend version.

Currently completed features include:

- main website pages
- navigation
- responsive user interface
- TypeScript component structure
- forms
- price list search functionality
- opening hours handling
- external Open-Meteo API
- API error handling

The next planned development stages include:

- backend API
- database connection
- real appointment management system
- prescription request storage
- Admin dashboard
- user authentication
- secure handling of customer and patient information

---

## Note

EpiVetWeb is still under development.

The current `Customer` version can be used to demonstrate the user interface, navigation and frontend functionality, but the appointment and prescription request forms should not yet be used to send real customer or patient information.