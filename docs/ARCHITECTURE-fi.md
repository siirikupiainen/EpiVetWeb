# EpiVetWeb – arkkitehtuurisuunnitelma

Tämä dokumentti määrittelee EpiVetWeb-projektissa käytettävän rakenteen, nimeämiskäytännöt, koodausperiaatteet ja arkkitehtuuriratkaisut.

EpiVetWeb on oikealle eläinlääkäriasemalle kehitettävä järjestelmä, joten tavoitteena ei ole ainoastaan toimiva käyttöliittymä vaan pitkäikäinen, turvallinen ja ylläpidettävä kokonaisuus.

Järjestelmä muodostuu kolmesta pääosasta:

- Customer-verkkosivusto
- Admin-hallintajärjestelmä
- backend ja tietokanta

Tavoitteena on pitää projekti:

- selkeänä
- modulaarisena
- vahvasti tyypitettynä
- ylläpidettävänä
- helposti testattavana
- helposti laajennettavana
- turvallisena
- yhtenäisenä Customer-, Admin- ja backend-osien välillä

---

# 1. Yleiset koodausperiaatteet

- Muuttujat ja funktiot käyttävät `camelCase`-nimeämistä.
- Tyypit ja interfacet käyttävät `PascalCase`-nimeämistä.
- CSS-luokat käyttävät `kebab-case`-nimeämistä.
- Käytä `const` aina, kun arvoa ei tarvitse sijoittaa uudelleen.
- Käytä `let` vain muuttuville arvoille.
- Älä käytä `var`-määrittelyä.
- Suosi nuolifunktioita.
- Käytä named exporteja.
- Vältä `any`-tyyppiä ilman perusteltua syytä.
- Yhdellä funktiolla tulisi olla yksi selkeä vastuu.
- Tiedostonimen tulee kuvata sen vastuuta.
- Vältä tarpeettoman suuria tiedostoja.
- Uudelleenkäytettävä toiminnallisuus erotetaan komponenteiksi tai moduuleiksi.
- Suosi `textContent`-ominaisuutta `innerHTML`:n sijaan.
- Kommenttien tulee kuvata vastuuta tai selittää, miksi jokin asia tehdään.
- Git-commitien tulee olla pieniä ja kuvaavia.
- Oikeita asiakas- tai potilastietoja ei käytetä kehitysvaiheen testidatana.
- Frontend ei saa sisältää tuotantokäytön salasanoja, API-salaisuuksia tai tietokantatunnuksia.
- Tietokantaan ei oteta yhteyttä suoraan frontendistä.
- Käyttöoikeudet tarkistetaan aina backendissä.

---

# 2. Projektin pääarkkitehtuuri

EpiVetWeb on jaettu kolmeen pääosaan:

```text
EpiVetWeb/
├── Customer/
├── Admin/
└── backend/
```

## Customer

Asiakkaille tarkoitettu julkinen verkkosivusto.

Customer vastaa muun muassa:

- klinikan esittelystä
- palveluista ja hinnastosta
- henkilökunnan esittelystä
- asiakasohjeista
- yhteystiedoista
- ajanvarauspyynnöistä
- reseptipyynnöistä

## Admin

Klinikan henkilökunnan käyttöliittymä.

Admin vastaa tulevaisuudessa muun muassa:

- ajanvarausten hallinnasta
- asiakasrekisteristä
- eläinpotilaiden potilaskorteista
- käyntikertomuksista
- reseptipyynnöistä
- lääkitystiedoista
- henkilökunnan työskentelyn tukemisesta

## backend

Palvelinpuolen sovellus.

Backend vastaa muun muassa:

- API-endpointeista
- autentikoinnista
- käyttöoikeuksista
- validoinnista
- liiketoimintalogiikasta
- tietokantayhteyksistä
- lokituksesta
- virheenkäsittelystä
- tietojen turvallisesta käsittelystä

---

# 3. Customer-frontendin rakenne

Customer-sovellus on järjestetty pääpiirteissään näin:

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

Käännetty JavaScript seuraa TypeScript-moduulien rakennetta `JavaScript`-kansion sisällä.

---

# 4. Admin-frontendin rakenne

Admin rakennetaan samalla periaatteella kuin Customer.

Vanhan EpiVetWeb Admin -version käyttöliittymää käytetään visuaalisena referenssinä, mutta tekninen toteutus rakennetaan uudelleen modulaariseksi.

Nykyinen rakenne:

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

Tätä rakennetta laajennetaan myöhemmin esimerkiksi:

```text
components/
├── owner/
├── patient/
├── visit/
└── prescriptions/
```

---

# 5. HTML-sivujen vastuu

HTML-tiedostot pidetään mahdollisimman kevyinä.

Niiden pääasiallinen tehtävä on:

- määrittää dokumentin perusrakenne
- ladata CSS-tiedostot
- sisältää tarvittavat root-elementit
- ladata `main.js`

Customer-esimerkki:

```html
<div id="siteHeader"></div>

<main id="pageId"></main>

<div id="siteFooter"></div>

<script
    type="module"
    src="../../JavaScript/main.js"
></script>
```

Admin-esimerkki:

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

Yhteisiä rakenteita ei kopioida jokaiseen HTML-tiedostoon.

---

# 6. Yhteiset frontend-komponentit

Uudelleenkäytettävä toiminnallisuus erotetaan yhteisiksi komponenteiksi.

Customer-esimerkkejä:

- Header
- Navigation
- Footer
- Pikainfokortit
- Palvelulistat
- Henkilökuntakortit
- Sääkomponentti
- CTA-osiot

Admin-esimerkkejä:

- Sidebar
- Topbar
- Painikkeet
- Lomaketyylit
- Modal-rakenteet
- Tulevat taulukko- ja ilmoituskomponentit

Yhteisen komponentin tulee olla mahdollisimman riippumaton yksittäisestä sivusta.

---

# 7. Sivukohtaiset komponentit

Merkittävät sivut jaetaan pienempiin moduuleihin, jos sivulla on useita vastuita.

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

Tiedostoja ei kuitenkaan jaeta vain tiedostomäärän lisäämiseksi.

Jokaisella moduulilla tulee olla selkeä vastuu.

---

# 8. main.ts

Customerilla ja Adminilla on omat `main.ts`-tiedostonsa.

`main.ts` toimii entry pointina.

Sen tehtävä on:

- tunnistaa avoinna oleva sivu
- käynnistää tarvittavat komponentit
- käynnistää yhteiset layout-komponentit

Sen ei tule sisältää varsinaista sovelluslogiikkaa.

Periaate:

```text
main.ts
   ↓
tunnista sivu
   ↓
renderöi yhteinen layout
   ↓
renderöi sivukohtainen komponentti
```

Adminissa esimerkiksi:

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

# 9. DOM-manipulaatio

Frontend käyttää DOM API:a käyttöliittymän dynaamiseen rakentamiseen.

Yleisiä metodeja ovat:

- `document.createElement()`
- `document.getElementById()`
- `document.querySelector()`
- `append()`
- `appendChild()`
- `replaceChildren()`
- `textContent`
- `addEventListener()`

Käyttäjän syöttämä tai API:sta tuleva data lisätään ensisijaisesti `textContent`-ominaisuudella.

`innerHTML`:ää vältetään erityisesti silloin, kun sisältö voi sisältää ulkoista tai käyttäjän syöttämää dataa.

---

# 10. CSS-rakenne

Customer ja Admin käyttävät samaa periaatetta:

```text
CSS/
├── base.css
├── layout.css
├── components/
└── pages/
```

## base.css

Sisältää esimerkiksi:

- CSS-muuttujat
- väripaletin
- typografian
- resetoinnit
- yleiset tyylit

## layout.css

Sisältää:

- sivun yhteisen rakenteen
- containerit
- sidebarin
- topbarin
- yhteisiä layout-sääntöjä

## components/

Sisältää uudelleenkäytettävät UI-tyylit.

## pages/

Sisältää vain tietylle sivulle kuuluvat tyylit.

---

# 11. TypeScript-käytännöt

Customer ja Admin käyttävät TypeScriptin `strict`-tilaa.

Keskeiset asetukset:

```text
target: ES2020
module: ES2020
moduleResolution: bundler
strict: true
```

Interfaceja ja type-määrittelyjä käytetään, kun datalla on selkeä rakenne.

Esimerkkejä:

- `Appointment`
- `AppointmentService`
- `AppointmentStatus`
- `Customer`
- `PetSummary`
- `BookingRequest`
- `PrescriptionRequest`
- `CurrentWeather`

`any`-tyyppiä vältetään.

---

# 12. Frontendin väliaikainen testidata

Admin käyttää kehitysvaiheessa TypeScriptissä olevaa kuvitteellista testidataa.

Esimerkiksi:

```text
appointmentsData.ts
customersData.ts
```

Näiden tarkoitus on:

- mahdollistaa käyttöliittymän kehitys ennen backendin valmistumista
- testata näkymiä ja logiikkaa
- määrittää tulevan API:n tarvitsemat datarakenteet

Testidata ei ole pysyvää.

Sivun lataaminen uudelleen palauttaa alkuperäisen datan.

Testidataa ei käytetä tuotantoversiossa.

---

# 13. Customer-ajanvarauksen datavirta

Nykyinen Customer Booking muodostaa ajanvarauspyyntöobjektin frontendissä.

Tuleva tuotantovirta:

```text
Customer bookingForm.ts
        ↓
POST /api/bookings
        ↓
Backend API
        ↓
Validointi
        ↓
Liiketoimintalogiikka
        ↓
Prisma
        ↓
PostgreSQL
        ↓
Admin ajanvarauskalenteri
```

Customer ei kommunikoi suoraan tietokannan kanssa.

---

# 14. Admin-ajanvarauksen arkkitehtuuri

Adminin ajanvarausominaisuus on jaettu viiteen moduuliin.

## appointmentsData.ts

Sisältää tällä hetkellä:

- `Appointment`-interfacen
- palvelutyypit
- tilatyypit
- testidatan

Myöhemmin tiedot haetaan backendistä.

## appointmentsUtils.ts

Sisältää muun muassa:

- päivämäärien käsittelyn
- ISO-viikon numeron
- aukioloaikalogiikan
- aikaikkunoiden muodostamisen
- palvelujen ja tilojen nimikkeet

## appointmentsCalendar.ts

Vastaa:

- päivänäkymästä
- viikkonäkymästä
- kuukausinäkymästä
- ajanvarausten sijoittamisesta kalenteriin

Kalenterin näkyvät rivit ovat 30 minuutin välein.

Ajanvarauksen todellinen kellonaika voi olla esimerkiksi:

- 09:15
- 09:45
- 10:15

Useita ajanvarauksia voidaan näyttää samassa aikaikkunassa.

## appointmentsModal.ts

Vastaa:

- ajanvarauksen tietojen näyttämisestä
- uuden ajanvarauksen lomakkeesta
- aukioloajan ulkopuolisen varauksen varoituksesta

## appointments.ts

Koordinoi koko ajanvaraussivua.

---

# 15. Aukioloaikojen käsittely

Customerissa aukioloaikalogiikka sijaitsee:

```text
Customer/TypeScript/utils/openingHours.ts
```

Adminin ajanvarauskalenterissa vastaava logiikka sijaitsee:

```text
Admin/TypeScript/components/appointments/appointmentsUtils.ts
```

Nykyinen aikataulu:

Parittomat viikot:

- maanantai
- keskiviikko
- perjantai

Parilliset viikot:

- maanantai
- tiistai
- keskiviikko
- torstai

Normaali aukioloaika:

```text
09:15–14:00
```

Pyhäpäiviä tai poikkeusaukioloaikoja ei vielä käsitellä.

Tulevaisuudessa aukioloajat tulee siirtää backendin tai tietokannan hallittavaksi dataksi eikä kovakoodatuksi frontend-logiikaksi.

---

# 16. Potilaskortiston frontend-arkkitehtuuri

Potilaskortisto erottaa asiakkaan ja eläinpotilaan toisistaan.

Nykyinen rakenne:

```text
Customer / Owner
        ↓
Pet / Patient
```

Frontendin nykyiset mallit:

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

Nykyinen rakenne on tarkoitettu käyttöliittymäkehitykseen.

Lopullinen tietomalli tulee olemaan yksityiskohtaisempi.

Potilaskortiston moduulit:

## customersData.ts

Sisältää testiasiakkaat ja lemmikit.

## customersList.ts

Vastaa:

- asiakaslistan renderöinnistä
- hakutoiminnosta
- asiakkaan valinnasta

## customersModal.ts

Vastaa tällä hetkellä:

- uuden asiakkaan lisäämisestä
- ensimmäisen lemmikin lisäämisestä

## customers.ts

Koordinoi koko potilaskortistosivua.

---

# 17. Tuleva omistaja- ja potilaskorttirakenne

Seuraava kehitysvaihe erottaa omistajan ja eläinpotilaan omiksi näkymikseen.

Suunniteltu navigaatio:

```text
Potilaskortisto
      ↓
Omistaja
      ↓
Eläinpotilas
      ↓
Potilaskortti
```

Omistajan kortti voi sisältää esimerkiksi:

- nimi
- osoite
- puhelinnumero
- sähköposti
- omistajan eläimet
- ajanvaraukset

Eläimen potilaskortti voi sisältää esimerkiksi:

- nimi
- eläinlaji
- rotu
- sukupuoli
- syntymäaika
- tunnistusmerkintä / mikrosiru
- paino
- omistaja
- käyntihistoria
- diagnoosit
- tutkimukset
- lääkitykset
- reseptit
- liitteet
- kuvantamistutkimukset

Lopulliset kentät määritetään ennen tietokantamallin lukitsemista.

---

# 18. Reseptipyynnön datavirta

Customer Prescription -sivu noudattaa vastaavaa arkkitehtuuria.

```text
prescriptionForm.ts
        ↓
POST /api/prescriptions
        ↓
Backend API
        ↓
Validointi
        ↓
Liiketoimintalogiikka
        ↓
Prisma
        ↓
PostgreSQL
        ↓
Admin reseptipyynnöt
```

Frontend ei tallenna reseptipyyntöjä `localStorageen`.

---

# 19. Ulkoisten API:en arkkitehtuuri

Ulkoiset API:t erotetaan UI-logiikasta.

Nykyinen Open-Meteo-toteutus:

```text
weather/
├── weather.ts
├── weatherApi.ts
├── weatherMessages.ts
└── weatherUI.ts
```

## weatherApi.ts

Vastaa:

- API-pyynnön muodostamisesta
- `fetch()`-kutsusta
- HTTP-vastauksen tarkistamisesta
- vastauksen tyypittämisestä
- virheiden heittämisestä

## weatherMessages.ts

Vastaa:

- sääkoodien tulkinnasta
- säätekstistä
- symboleista
- ulkoiluvinkeistä

## weatherUI.ts

Vastaa käyttöliittymästä.

## weather.ts

Koordinoi API:n ja UI:n välisen toiminnan.

---

# 20. Virheenkäsittely

Sovelluksen tulee pysyä käyttökelpoisena virhetilanteissa.

Frontendissä käsitellään muun muassa:

- virheellinen käyttäjän syöte
- puuttuva DOM-elementti
- epäonnistunut API-pyyntö
- virheellinen HTTP-vastaus
- puuttuva API-data
- virheelliset kirjautumistiedot kehitysversiossa

Käyttäjälle näytetään ymmärrettävä virheilmoitus.

Tekniset virheet voidaan kirjata kehitysvaiheessa:

```ts
console.error()
```

Backendissä virheenkäsittely keskitetään myöhemmin middlewareen.

---

# 21. Autentikointi

Nykyinen Admin-login on vain frontend-kehitysversio.

Sitä ei pidetä tuotantokelpoisena autentikointina.

Tuotantoversiossa:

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

Salasanoja ei tallenneta frontend-koodiin.

Salasanat tallennetaan backendissä vain turvallisesti hashattuina.

Mahdolliset käyttäjät voivat tulevaisuudessa olla esimerkiksi:

- eläinlääkäri
- hoitaja / muu henkilökunta
- ylläpitäjä

Lopullinen roolirakenne päätetään asiakkaan tarpeiden mukaan.

---

# 22. Suunniteltu backend-rakenne

Backend ei ole vielä tuotantovalmis.

Suunniteltu rakenne:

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

Tarkka rakenne voi muuttua kehityksen aikana.

---

# 23. Backend-moduulin rakenne

Yksi backend-moduuli voi esimerkiksi sisältää:

```text
patient/
├── patientRoutes.ts
├── patientController.ts
├── patientService.ts
├── patientValidator.ts
└── patientTypes.ts
```

## Routes

Määrittää endpointit.

## Controller

Vastaanottaa HTTP-pyynnön ja palauttaa HTTP-vastauksen.

## Service

Sisältää liiketoimintalogiikan.

## Validator

Validoi saapuvan datan.

## Types

Sisältää moduuliin liittyvät TypeScript-tyypit.

---

# 24. API-periaatteet

Frontend kommunikoi backendin kanssa HTTP-API:n kautta.

Esimerkkejä:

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

API:n lopulliset endpointit määritellään backend-kehityksen yhteydessä.

API:n tulee käyttää:

- oikeita HTTP-metodeja
- tarkoituksenmukaisia statuskoodeja
- yhtenäistä virherakennetta
- palvelinpuolen validointia

---

# 25. Suunniteltu tietomalli

Alustava tietomallin pääsuhde:

```text
Owner
 └── Patient
      ├── Appointment
      ├── Visit
      └── PrescriptionRequest
```

Mahdollisia muita malleja:

```text
User
Employee
Service
Medication
AuditLog
Attachment
```

Tietomallia ei lukita ennen kuin EpiVetin oikeat työnkulut on käyty läpi.

---

# 26. Prisma-käytännöt

Tietokanta on suunniteltu käytettäväksi PostgreSQL:n ja Prisman kautta.

Prisma-mallien nimet:

```text
PascalCase
```

Esimerkiksi:

```text
Owner
Patient
Appointment
Visit
PrescriptionRequest
```

Kentät:

```text
camelCase
```

Esimerkiksi:

```text
firstName
lastName
ownerId
patientId
createdAt
```

Epäselviä lyhenteitä vältetään.

Älä käytä:

```text
fn
ln
patId
ownr
```

Käytä:

```text
firstName
lastName
patientId
ownerId
```

---

# 27. Frontendin ja backendin suhde

Frontend ei saa käyttää PostgreSQL-tietokantaa suoraan.

Arkkitehtuuri:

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

Backend:

- autentikoi käyttäjän tarvittaessa
- tarkistaa käyttöoikeudet
- validoi syötteen
- suorittaa liiketoimintalogiikan
- kommunikoi tietokannan kanssa
- palauttaa vastauksen

---

# 28. Tietoturvaperiaatteet

Frontend-koodiin ei saa tallentaa:

- tuotantosalasanoja
- API-salaisuuksia
- tietokannan salasanoja
- autentikointisalaisuuksia
- oikeaa potilasdataa testitarkoitukseen

`.env`-tiedostoja ei commitoida Gitiin.

Tuotantoversiossa tulee huomioida vähintään:

- autentikointi
- käyttöoikeuksien hallinta
- palvelinpuolen validointi
- turvallinen salasanojen käsittely
- HTTPS
- turvallinen session/tokenien hallinta
- tietokannan käyttöoikeudet
- auditointi tarpeellisessa laajuudessa
- varmuuskopiot
- palautusmenettely
- tuotantoympäristön suojaus

Frontendin piilottaminen ei ole käyttöoikeuksien hallintaa.

Kaikki käyttöoikeudet tarkistetaan backendissä.

---

# 29. Asiakas-, omistaja- ja potilasdata

Eläimen potilastiedot ja omistajan henkilötiedot tulee erottaa tietomallissa.

Esimerkiksi:

```text
Owner
├── henkilötiedot
└── patients[]
```

```text
Patient
├── eläimen tiedot
├── ownerId
└── hoitohistoria
```

Kehitysvaiheessa:

- ei käytetä oikeita omistajatietoja
- ei käytetä oikeita potilastietoja
- ei tallenneta tietoja `localStorageen`
- käytetään kuvitteellista testidataa

Tuotantodata käsitellään backendin kautta.

---

# 30. Potilasasiakirjojen arkkitehtuuriperiaate

Tuotantoversiossa potilasrekisteriin kuuluvat tiedot tallennetaan rakenteisesti ja jäljitettävästi.

Potilasasiakirjoihin liittyvä data tulee voida yhdistää vähintään:

- oikeaan eläinpotilaaseen
- oikeaan omistajaan
- toimenpiteen päivämäärään
- toimenpiteen suorittaneeseen käyttäjään

Potilastietojen muuttamisen tulee olla hallittua.

Järjestelmän tulee myöhemmin mahdollistaa tarvittava lokitus siitä:

- kuka tietoa käsitteli
- mitä käsiteltiin
- milloin käsittely tapahtui

Auditoinnin tarkka taso määritetään ennen tuotantokäyttöä.

---

# 31. Tietojen säilytys

Tietokantaan tallennettaville tiedoille määritellään tietotyypeittäin säilytysperiaatteet.

Potilasasiakirjoja ei saa poistaa pelkästään käyttöliittymän tavallisella poistopainikkeella ilman erikseen määriteltyä sääntöä.

Backend vastaa säilytys- ja poistologiikasta.

Frontend ei päätä tietojen lopullista poistamista.

---

# 32. Varmuuskopiot

Tuotantotietokannasta tulee olla säännölliset varmuuskopiot.

Varmuuskopiointiratkaisussa tulee määrittää:

- varmuuskopioinnin tiheys
- säilytysaika
- varmuuskopioiden suojaus
- palautuksen testaus
- palautusprosessi

Pelkkä varmuuskopion olemassaolo ei riitä, vaan palauttamisen tulee olla mahdollista ja testattua.

---

# 33. Lokitus

Backendissä tulee olla tekninen lokitus.

Lokit eivät saa sisältää tarpeettomasti arkaluonteista dataa.

Mahdollisia lokitietoja:

- virheet
- autentikointiyritykset
- palvelimen tapahtumat
- API-virheet

Potilastietojen audit-loki erotetaan tarvittaessa normaalista teknisestä lokista.

---

# 34. Saavutettavuusperiaatteet

Customer- ja Admin-käyttöliittymissä huomioidaan:

- semanttinen HTML
- looginen otsikkohierarkia
- kuvaavat linkkitekstit
- lomakkeiden labelit
- `fieldset` ja `legend`
- kuvien `alt`-tekstit
- näppäimistökäyttö
- näkyvät focus-tilat
- riittävä värikontrasti
- käyttäjälle näkyvät virheilmoitukset

Dynaamisissa modaleissa käytetään tarvittaessa:

```text
role="dialog"
aria-modal="true"
aria-labelledby
```

---

# 35. Responsiivinen suunnittelu

Sekä Customerin että Adminin tulee toimia:

- desktop-näytöillä
- tabletilla
- mobiililaitteilla

Layoutissa käytetään:

- CSS Grid
- Flexbox
- media queryja

Desktop-layoutia ei vain pienennetä mobiiliin.

Komponenttien tulee mukautua pienempään tilaan.

Adminin suuret näkymät, kuten ajanvarauskalenteri, voivat käyttää tarvittaessa hallittua vaakasuuntaista vieritystä.

---

# 36. Päätössääntö uusille tiedostoille

Ennen uuden tiedoston luomista määritetään sen vastuu.

## Sivukohtainen UI?

Sijoita sivun komponenttikansioon.

```text
components/appointments/
```

## Uudelleenkäytettävä UI?

Sijoita yhteisiin komponentteihin.

```text
components/
```

## Ulkoisen datan haku?

Käytä API/service-moduulia.

## Yhteinen frontend-logiikka?

Käytä:

```text
utils/
```

## Backend-liiketoimintalogiikka?

Sijoita moduulin serviceen.

## Tietokantaoperaatio?

Pidä backendissä.

---

# 37. Kehityssääntö

Uutta ominaisuutta tehtäessä arvioidaan ensin sen vastuut.

Tarvittaessa ominaisuus jaetaan:

- data
- tyypit
- UI
- API-kommunikaatio
- validointi
- liiketoimintalogiikka
- utility-funktiot

Esimerkiksi ajanvarausominaisuudessa tämä jako on jo käytössä:

```text
appointmentsData.ts
appointmentsUtils.ts
appointmentsCalendar.ts
appointmentsModal.ts
appointments.ts
```

Tavoitteena ei ole maksimoida tiedostojen määrää vaan pitää vastuut ymmärrettävinä.

---

# 38. Testausperiaate

Projektin kasvaessa testaus lisätään erityisesti backendin liiketoimintalogiikkaan.

Testattavia kokonaisuuksia tulevat olemaan muun muassa:

- validointi
- autentikointi
- käyttöoikeudet
- ajanvarauslogiikka
- potilastietojen käsittely
- reseptipyynnöt
- tietokantaoperaatiot

Frontendissä testataan vähintään:

- lomakkeet
- navigaatio
- virhetilanteet
- responsiivisuus
- tärkeät käyttäjäpolut

---

# 39. Kehitys- ja tuotantoympäristö

Kehitys- ja tuotantoympäristöt pidetään erillään.

Kehitysympäristö:

- kuvitteellinen testidata
- paikallinen frontend
- paikallinen backend/tietokanta myöhemmin
- ei oikeita asiakkaiden tietoja

Tuotantoympäristö:

- HTTPS
- tuotantotietokanta
- autentikointi
- käyttöoikeudet
- varmuuskopiot
- lokitus
- ympäristömuuttujat
- turvallinen palvelinkonfiguraatio

---

# 40. Git-periaatteet

Repositoryyn ei commitoida:

- `.env`
- salasanoja
- tietokantatunnuksia
- API-salaisuuksia
- oikeaa asiakasdataa
- oikeaa potilasdataa
- `node_modules`

Generoitujen JavaScript-tiedostojen versionhallintakäytäntö määritetään projektin build/deployment-ratkaisun yhteydessä.

Commit-viestien tulee kuvata tehty muutos.

Esimerkkejä:

```text
Add Admin appointment calendar
Add customer search
Refactor appointment calendar modules
Fix Admin login validation
```

---

# 41. Dokumentointi

Projektissa ylläpidetään vähintään:

```text
README.md
README_EN.md
ARCHITECTURE-FI.md
ARCHITECTURE.md
```

README kuvaa:

- mitä projekti tekee
- nykyisen kehitystilan
- käynnistysohjeet
- teknologiat
- keskeiset tuotantokäytön huomioitavat asiat

ARCHITECTURE kuvaa:

- teknisen rakenteen
- vastuut
- nimeämiskäytännöt
- datavirrat
- tietoturvaperiaatteet
- tulevan backend-rakenteen

Dokumentit päivitetään projektin rakenteen muuttuessa.

---

# 42. Pitkän aikavälin tavoite

EpiVetWebin lopullinen tavoiterakenne:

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

Customer ja Admin eivät jaa dataa suoraan keskenään.

Molemmat käyttävät backend-API:a.

Backend toimii järjestelmän keskitettynä:

- tietoturvakerroksena
- validointikerroksena
- liiketoimintalogiikkana
- tietokantakerroksena

---

# 43. Tavoite

EpiVetWebin tulee olla:

- selkeä
- modulaarinen
- vahvasti tyypitetty
- ylläpidettävä
- responsiivinen
- saavutettava
- turvallinen
- testattava
- dokumentoitu
- helposti laajennettava
- tuotantokäyttöön soveltuva
- yhtenäinen Customer-, Admin- ja backend-osien välillä

Customer-frontend säilyttää EpiVetin visuaalisen identiteetin.

Admin rakennetaan vanhan EpiVetWeb Admin -version visuaalisen ilmeen pohjalta, mutta uudella modulaarisella teknisellä rakenteella.

Pitkän aikavälin tavoitteena on yhdistää Customer-verkkosivusto, Admin-hallintajärjestelmä, backend-API ja PostgreSQL-tietokanta yhdeksi turvalliseksi ja käytännössä toimivaksi EpiVet-järjestelmäksi.