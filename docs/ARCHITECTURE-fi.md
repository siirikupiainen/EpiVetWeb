# EpiVetWeb Architecture Plan

Tämä dokumentti määrittelee EpiVetWeb-projektin rakenteen, nimeämiskäytännöt ja koodausperiaatteet.

Tavoitteena on pitää projekti selkeänä, modulaarisena ja helposti ylläpidettävänä myös silloin, kun projekti kasvaa.

---

## 1. Yleiset koodausperiaatteet

- Muuttujat ja funktiot: camelCase
- Tyypit ja interfacet: PascalCase
- CSS-luokat: kebab-case
- Käytetään const- ja let-muuttujia
- var-muuttujaa ei käytetä
- Funktiot tehdään ensisijaisesti nuolifunktioina
- Käytetään named exportteja
- Vältetään any-tyyppiä
- Yksi funktio vastaa yhdestä selkeästä tehtävästä
- Tiedoston nimen tulee kuvata sen vastuuta
- Suuria monen sadan tai tuhannen rivin tiedostoja vältetään
- Toistuva toiminnallisuus erotetaan omiin komponentteihin tai moduuleihin
- Kommentit selittävät miksi jotain tehdään, eivät itsestään selvää koodia
- Git-commitit pidetään pieninä ja kuvaavina

---

## 2. Frontend-rakenne

Customer-puoli rakennetaan seuraavasti:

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

## 3. HTML-sivujen vastuu

HTML-tiedostot sisältävät pääasiassa sivukohtaisen rakenteen ja paikat yhteisille komponenteille.

Esimerkiksi:

<div id="siteHeader"></div>

<main>
    Sivukohtainen sisältö
</main>

<div id="siteFooter"></div>

Headeria ja footeria ei kopioida joka HTML-tiedostoon käsin.

---

## 4. Yhteiset frontend-komponentit

TypeScript renderöi toistuvat komponentit DOMiin.

Yhteisiä komponentteja voivat olla esimerkiksi:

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

Komponentit sijoitetaan TypeScript/components-kansioon.

---

## 5. TypeScript-komponenttien vastuut

### header.ts

Renderöi sivuston yhteisen headerin ja navigaation.

### footer.ts

Renderöi yhteisen footerin.

### main.ts

Toimii sivun käynnistyspisteenä.

Main.ts ei sisällä kaikkea sovelluslogiikkaa, vaan käynnistää tarvittavat komponentit ja moduulit.

### weatherApi.ts

Vastaa vain säädatan hakemisesta ulkoisesta APIsta.

### weatherMessages.ts

Sisältää säädatan perusteella muodostettavan viestilogiikan.

Esimerkki:

Hyvä sää:
"Täydellinen sää viedä koirasi pitkälle kävelylle!"

### weatherTypes.ts

Sisältää sääominaisuuteen liittyvät TypeScript-tyypit ja interfacet.

### weatherUI.ts

Vastaa sää-widgetin DOM-elementeistä ja datan näyttämisestä käyttäjälle.

---

## 6. CSS-rakenne

### base.css

Sisältää koko Customer-sivuston yhteiset perusasetukset:

- CSS-muuttujat
- värit
- fontit
- body
- resetit
- yleiset tekstityylit

### layout.css

Sisältää koko sivuston yleiset layout-rakenteet.

### CSS/components/

Sisältää yksittäisten uudelleenkäytettävien komponenttien tyylit.

### CSS/pages/

Sisältää vain tietylle sivulle kuuluvat tyylit.

---

## 7. Backend-rakenne

Backend rakennetaan modulaarisesti:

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

## 8. Backendin vastuut

### Routes

Määrittelee API-endpointit.

Esimerkiksi:

GET /patients

POST /patients

### Controller

Ottaa HTTP-pyynnön vastaan ja palauttaa HTTP-vastauksen.

### Service

Sisältää sovelluksen varsinaisen liiketoimintalogiikan.

### Validator

Tarkistaa saapuvan datan ennen käsittelyä.

Myöhemmin validointiin voidaan käyttää Zodia.

### Types

Sisältää moduuliin liittyvät TypeScript-tyypit.

### Database

Sisältää tietokantaan ja Prisma Clientiin liittyvän yhteisen logiikan.

---

## 9. Prisma-käytännöt

Prisma käyttää PostgreSQL-tietokantaa.

Prisman model-nimet:

PascalCase

Esimerkiksi:

Owner
Patient
Appointment
Visit

Kentät:

camelCase

Esimerkiksi:

firstName
lastName
ownerId
patientId
createdAt

Lyhenteitä vältetään.

Ei:

fn
ln
patId
ownr

Vaan:

firstName
lastName
patientId
ownerId

---

## 10. Frontendin ja backendin suhde

Frontend ei koskaan käytä PostgreSQL-tietokantaa suoraan.

Rakenne:

Frontend
↓
API
↓
Backend
↓
Prisma
↓
PostgreSQL

Frontend pyytää tietoa backendin API:lta.

Backend käsittelee pyynnön ja käyttää Prismaa tietokannan kanssa kommunikointiin.

---

## 11. Ulkoiset API:t

Ulkoinen API käsitellään erillisen API-moduulin kautta.

Esimerkiksi sääominaisuudessa:

weatherApi.ts
↓
Open-Meteo API
↓
weatherUI.ts

API-vastauksia käsitellään epäluotettavana ulkoisena datana.

Käyttäjälle tai APIsta saatu sisältö lisätään DOMiin ensisijaisesti textContent-ominaisuudella.

---

## 12. Turvallisuus

Frontendissä ei säilytetä:

- salasanoja
- API-salaisuuksia
- tietokantayhteyden salasanoja
- oikeaa potilasdataa testitarkoituksessa

.env-tiedosto ei mene GitHubiin.

Kehityksessä käytetään vain keksittyä testidataa.

Oikea potilasdata otetaan käyttöön vasta, kun:

- autentikointi
- käyttöoikeudet
- validointi
- auditointi
- varmuuskopiointi
- HTTPS
- tuotantoympäristö

ovat kunnossa.

---

## 13. Päätössääntö uusille tiedostoille

Kun lisätään uusi ominaisuus, määritellään ensin sen vastuu.

Onko ominaisuus vain yhdelle sivulle?

→ pages

Onko se uudelleenkäytettävä UI-elementti?

→ components

Hakeeko se ulkoista dataa?

→ api / service

Onko kyseessä TypeScript-tyyppi?

→ types

Onko kyseessä yleinen apufunktio?

→ utils

Onko kyseessä tietokannan käsittely?

→ backend / service / database

---

## 14. Tavoite

EpiVetWebin tavoitteena on olla:

- selkeä
- modulaarinen
- tyypitetty
- helposti ylläpidettävä
- helposti laajennettava
- turvallisesti rakennettu
- johdonmukainen sekä frontendissä että backendissä

Visuaalisesti uuden version tulee säilyttää vanhan EpiVetWeb-version ilme ja värimaailma, mutta tekninen rakenne rakennetaan uudelleen siistimmäksi ja modulaarisemmaksi.