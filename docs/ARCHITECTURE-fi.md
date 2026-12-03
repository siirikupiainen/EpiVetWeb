# EpiVetWeb – arkkitehtuurisuunnitelma

Tämä dokumentti määrittelee EpiVetWeb-projektissa käytettävän rakenteen, nimeämiskäytännöt, koodausperiaatteet ja arkkitehtuuriratkaisut.

Tavoitteena on pitää projekti selkeänä, modulaarisena, vahvasti tyypitettynä, ylläpidettävänä ja helposti laajennettavana, kun sovellus kehittyy frontend-verkkosivustosta kokonaiseksi eläinlääkäriklinikan järjestelmäksi.

---

## 1. Yleiset koodausperiaatteet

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
- Oikeita asiakas- tai potilastietoja ei saa käyttää frontendin testidatana.

---

## 2. Projektin rakenne

Projekti on jaettu kolmeen pääosaan:

```text
EpiVetWeb/
├── Admin/
├── backend/
└── Customer/
```

### Customer

Asiakkaille tarkoitettu julkinen verkkosivusto.

### Admin

Tuleva klinikan henkilökunnan hallintakäyttöliittymä.

### backend

Tuleva palvelinpuolen sovellus, joka vastaa API:sta, liiketoimintalogiikasta, autentikoinnista, validoinnista ja tietokantayhteyksistä.

Tämänhetkinen toimiva frontend sijaitsee pääosin `Customer`-kansiossa.

---

## 3. Customer-frontendin rakenne

Customer-sovellus on tällä hetkellä järjestetty pääpiirteissään näin:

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

Käännetty JavaScript seuraa TypeScript-moduulien rakennetta `JavaScript`-kansion sisällä.

---

## 4. HTML-sivujen vastuu

HTML-tiedostot sisältävät pääasiassa sivun rungon sekä viittaukset tarvittaviin CSS- ja JavaScript-tiedostoihin.

Tyypillinen sivu sisältää:

```html
<div id="siteHeader"></div>

<main id="pageId"></main>

<div id="siteFooter"></div>

<script
    type="module"
    src="../../JavaScript/main.js"
></script>
```

Sivun sisältö rakennetaan pääasiassa TypeScript-komponenteilla.

Yhteistä headeria ja footeria ei kopioida käsin jokaiseen HTML-tiedostoon.

---

## 5. Yhteiset frontend-komponentit

Uudelleenkäytettävä frontend-toiminnallisuus erotetaan TypeScript-komponenteiksi.

Esimerkkejä:

- Header
- Navigaatio
- Footer
- Pikainfokortit
- Palvelulistat
- Henkilökuntakortit
- Sääkomponentti
- Lomakeosiot
- Yhteystiedot
- CTA-osiot

Yhteiset komponentit sijaitsevat:

`TypeScript/components/`

Sivukohtaiset komponentit ryhmitellään omiin kansioihinsa.

Esimerkiksi:

`TypeScript/components/booking/`

`TypeScript/components/prescription/`

`TypeScript/components/services/`

---

## 6. Sivukohtaiset komponentit

Jokainen merkittävä sivu jaetaan pienempiin komponentteihin sen sijaan, että koko sivu rakennettaisiin yhteen suureen tiedostoon.

Esimerkiksi Booking-sivu sisältää:

```text
booking/
├── bookingHero.ts
├── bookingIntro.ts
├── bookingForm.ts
└── bookingSidebar.ts
```

Prescription-sivu sisältää:

```text
prescription/
├── prescriptionHero.ts
├── prescriptionIntro.ts
├── prescriptionForm.ts
├── prescriptionSidebar.ts
└── prescriptionCta.ts
```

Rakenteen tarkoituksena on pitää tiedostot selkeästi rajattuina ja helpommin ylläpidettävinä.

---

## 7. main.ts

`main.ts` on frontendin pääasiallinen entry point.

Sen vastuu on:

- renderöidä yhteiset komponentit
- tunnistaa, mikä sivu on avoinna
- käynnistää kyseisen sivun tarvitsemat komponentit

Sen ei tule sisältää kaikkea sovelluslogiikkaa.

Periaatteellinen rakenne:

```text
main.ts
   ↓
renderHeader()
   ↓
renderCurrentPage()
   ↓
renderFooter()
```

Jokainen sivukohtainen renderöintifunktio tarkistaa ensin, löytyykö sivua vastaava elementti DOMista.

Tämän ansiosta samaa käännettyä `main.js`-tiedostoa voidaan käyttää useilla HTML-sivuilla.

---

## 8. DOM-manipulaatio

Frontend käyttää DOM API:a käyttöliittymäelementtien dynaamiseen luomiseen.

Yleisesti käytettyjä metodeja ovat:

- `document.createElement()`
- `document.getElementById()`
- `document.querySelector()`
- `append()`
- `appendChild()`
- `textContent`
- `addEventListener()`

Käyttäjän syöttämä tai API:sta tuleva sisältö lisätään ensisijaisesti `textContent`-ominaisuudella.

`innerHTML`:ää tulee välttää, ellei sen käytölle ole selkeää ja turvallista perustetta.

---

## 9. CSS-rakenne

### base.css

Sisältää globaalit Customer-puolen tyylit, kuten:

- CSS-muuttujat
- väripaletin
- typografian
- body-tyylit
- resetoinnit
- yleiset elementtityylit

### layout.css

Sisältää yhteisiä layout-sääntöjä, kuten:

- containerit
- sectionit
- yleiset välit
- koko sivuston layout-käyttäytymisen

### CSS/components/

Sisältää uudelleenkäytettävien komponenttien tyylit.

Esimerkkejä:

- header
- footer
- painikkeet
- pikainfokortit
- palvelulistat
- henkilökuntakortit
- sääkomponentti

### CSS/pages/

Sisältää sivukohtaiset tyylit.

Sivun tyylit jaetaan tarvittaessa pienempiin tiedostoihin.

Esimerkki:

```text
CSS/pages/booking/
├── booking-hero.css
├── booking-intro.css
├── booking-form.css
└── booking-sidebar.css
```

---

## 10. TypeScript-käytännöt

Projektissa käytetään TypeScriptin `strict`-tilaa.

Keskeisiä konfiguraatioperiaatteita:

```text
target: ES2020
module: ES2020
moduleResolution: bundler
strict: true
```

Interfaceja ja type-määrittelyjä käytetään silloin, kun datalla on määritelty rakenne.

Esimerkkejä:

- palveludata
- henkilökuntaprofiilit
- ajanvarauspyynnöt
- reseptipyynnöt
- sää-API:n vastaukset

Frontendissä vältetään `any`-tyyppiä aina kun mahdollista.

---

## 11. Lomakkeet

Booking- ja Prescription-sivuilla on tällä hetkellä frontend-lomakkeet.

Lomakkeissa käytetään semanttisia elementtejä, kuten:

- `form`
- `fieldset`
- `legend`
- `label`
- `input`
- `select`
- `textarea`
- `button`

Selaimen omaa validointia käytetään soveltuvissa kohdissa muun muassa:

- `required`
- `type="email"`
- `type="tel"`

TypeScript tarkistaa lisäksi lomakkeen validiuden ennen käsittelyä.

---

## 12. Ajanvarausdatan kulku

Nykyinen Booking-sivu muodostaa frontendissä rakenteisen ajanvarauspyyntöobjektin.

Tuleva tuotantovirta on suunniteltu näin:

```text
bookingForm.ts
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
EpiVet Admin
```

Nykyinen frontend-demo ei lähetä oikeita ajanvaraustietoja tuotantotietokantaan.

Ajanvaraustietoja ei tallenneta `localStorageen`.

---

## 13. Reseptipyynnön datavirta

Prescription-sivu noudattaa samaa arkkitehtuuria.

Suunniteltu virta:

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
EpiVet Admin
```

Oikeita potilastietoja ei tällä hetkellä lähetetä frontendistä.

---

## 14. Ulkoisten API:en arkkitehtuuri

Ulkoiset API:t erotetaan käyttöliittymälogiikasta aina kun mahdollista.

Nykyinen Open-Meteo-toteutus on jaettu neljään moduuliin:

```text
weather/
├── weather.ts
├── weatherApi.ts
├── weatherMessages.ts
└── weatherUI.ts
```

### weatherApi.ts

Vastaa:

- Open-Meteo-pyynnön muodostamisesta
- `fetch()`-kutsusta
- HTTP-vastauksen tarkistamisesta
- vastauksen muuttamisesta tyypitetyksi dataksi
- virheen heittämisestä, jos pyyntö epäonnistuu

### weatherMessages.ts

Vastaa:

- Open-Meteon sääkoodien muuttamisesta luettaviksi sääteksteiksi
- sääsymbolien valinnasta
- säätilaan perustuvien ulkoiluvinkkien muodostamisesta

### weatherUI.ts

Vastaa:

- sääkomponentin DOM-elementtien luomisesta
- lämpötilan näyttämisestä
- sääkuvauksen näyttämisestä
- tuulen ja tuntuu-kuin-lämpötilan näyttämisestä
- lataus- ja virhetilojen näyttämisestä

### weather.ts

Koordinoi sääominaisuutta.

Se:

- kutsuu API-moduulia
- odottaa vastausta `async / await` -rakenteella
- päivittää käyttöliittymän
- käsittelee virheet `try / catch` -rakenteella

Yleinen rakenne:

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

## 15. Virheenkäsittely

Sovelluksen tulee pysyä käyttökelpoisena myös silloin, kun jokin toiminto epäonnistuu.

Nykyisiä esimerkkejä ovat:

- lomakkeiden validointi
- puuttuvien DOM-elementtien käsittely
- epäonnistuneet sää-API-pyynnöt
- virheelliset HTTP-vastaukset
- puuttuva API-data

API-virheet käsitellään `try / catch` -rakenteella.

Käyttäjälle näytetään ymmärrettävä virheilmoitus sen sijaan, että sovellus kaatuisi.

Odottamattomat tekniset virheet voidaan kehitysvaiheessa kirjata `console.error()`-komennolla.

---

## 16. Aukioloaikojen utility

Aukioloaikojen logiikka sijaitsee erillisessä tiedostossa:

`TypeScript/utils/openingHours.ts`

Utility määrittää nykyisen ISO-viikon ja sen, onko klinikka avoinna parillisen tai parittoman viikon aikataulun perusteella.

Logiikka pidetään erillään etusivun komponentista, koska se on sovelluslogiikkaa eikä visuaalista layoutia.

Pyhäpäiviä ja poikkeusaukioloaikoja ei vielä käsitellä.

---

## 17. Suunniteltu backend-rakenne

Backend ei ole vielä valmis tuotantokomponentti.

Suunniteltu rakenne on modulaarinen:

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

Tarkka rakenne voi muuttua backend-kehityksen edetessä.

---

## 18. Suunnitellut backend-vastuut

### Routes

Määrittävät API-endpointit.

Esimerkkejä:

```text
GET /patients
POST /patients
POST /bookings
POST /prescriptions
```

### Controller

Vastaanottaa HTTP-pyynnöt ja palauttaa HTTP-vastaukset.

Controllereihin ei tule sijoittaa suuria määriä liiketoimintalogiikkaa.

### Service

Sisältää sovelluksen varsinaisen liiketoimintalogiikan.

Esimerkkejä:

- ajanvarausten luominen
- potilaiden luominen
- reseptipyyntöjen käsittely
- ajanvarausten päivittäminen

### Validator

Validoi saapuvan datan ennen liiketoimintalogiikkaa.

Validointiin voidaan käyttää esimerkiksi Zodia.

### Types

Sisältää moduuliin liittyvät TypeScript-tyypit.

### Database

Sisältää yhteisen tietokanta- ja Prisma Client -toiminnallisuuden.

---

## 19. Prisma-käytännöt

Suunniteltu tietokanta käyttää PostgreSQL:ää Prisman kautta.

Prisma-mallien nimet käyttävät `PascalCase`-nimeämistä.

Esimerkkejä:

- `Owner`
- `Patient`
- `Appointment`
- `Visit`
- `PrescriptionRequest`

Kentät käyttävät `camelCase`-nimeämistä.

Esimerkkejä:

- `firstName`
- `lastName`
- `ownerId`
- `patientId`
- `createdAt`

Vältä epäselviä lyhenteitä.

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

## 20. Frontendin ja backendin suhde

Frontend ei saa koskaan käyttää PostgreSQL-tietokantaa suoraan.

Suunniteltu arkkitehtuuri:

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

Frontend pyytää dataa backendin API:lta.

Backend:

- validoi pyynnön
- suorittaa liiketoimintalogiikan
- kommunikoi tietokannan kanssa
- palauttaa asianmukaisen vastauksen

---

## 21. Tietoturvaperiaatteet

Frontend-koodiin ei saa tallentaa:

- salasanoja
- API-salaisuuksia
- tietokannan salasanoja
- autentikointisalaisuuksia
- oikeita potilastietoja pelkkää testausta varten

Ympäristömuuttujia ei saa commitoida Gitiin.

`.env`-tiedosto tulee sulkea pois `.gitignore`-tiedostolla.

Kehityksessä käytetään vain kuvitteellista testidataa.

Oikeita asiakas- ja potilastietoja tulee käsitellä vasta, kun tarvittavat tietoturvakontrollit ovat käytössä.

Näihin kuuluvat vähintään:

- autentikointi
- käyttöoikeuksien hallinta
- syötteiden validointi
- turvallinen salasanojen käsittely
- HTTPS
- tarvittava audit logging
- varmuuskopiot
- turvallinen tietokantakonfiguraatio
- tuotantoympäristön asianmukainen konfigurointi

---

## 22. Potilas- ja terveystiedot

Eläinpotilaiden ja asiakkaiden tietoja tulee käsitellä arkaluonteisena sovellusdatana.

Nykyinen frontend-demo ei tallenna oikeita potilastietoja.

Erityisesti:

- ajanvaraustietoja ei tallenneta frontendin `localStorageen`
- reseptipyyntöjä ei tallenneta frontendin `localStorageen`
- oikeita potilastietoja ei saa kovakoodata frontend-tiedostoihin
- tuotantodata tulee käsitellä backendin kautta

Frontend-koodin tulee sisältää vain käyttöliittymän näyttämiseen tarvittavat tiedot.

---

## 23. Saavutettavuusperiaatteet

Frontendissä tulee noudattaa saavutettavuuden perusperiaatteita.

Näihin kuuluvat:

- semanttinen HTML
- looginen otsikkohierarkia
- kuvaavat linkkitekstit
- lomakkeiden labelit
- `fieldset` ja `legend` ryhmitellyille lomakekentille
- merkitykselliset kuvien `alt`-tekstit
- näppäimistöllä käytettävät interaktiiviset elementit
- riittävä värikontrasti
- käyttäjälle näkyvät virheilmoitukset

Saavutettavuus tulee huomioida uusia komponentteja lisättäessä.

---

## 24. Responsiivinen suunnittelu

Customer-käyttöliittymän tulee toimia:

- desktop-näytöillä
- tabletilla
- mobiililaitteilla

Layoutissa käytetään CSS Gridiä ja Flexboxia.

Media queryilla säädetään muun muassa:

- sarakkeita
- välejä
- typografiaa
- navigaatiota
- lomakkeita
- kortteja
- säätietoja

Desktop-layoutia ei tule vain pienentää mobiiliin, vaan komponenttien tulee mukautua pienempään näyttöön.

---

## 25. Päätössääntö uusille tiedostoille

Ennen uuden tiedoston lisäämistä määritellään sen vastuu.

### Onko toiminto vain yhdelle sivulle?

Sijoita se kyseisen sivun tai sivukomponentin kansioon.

Esimerkiksi:

`components/booking/`

### Onko kyseessä uudelleenkäytettävä UI-komponentti?

Sijoita se:

`components/`

### Hakeeko se ulkoista dataa?

Käytä erillistä API-moduulia.

Esimerkiksi:

`weatherApi.ts`

### Onko kyseessä yhteinen sovelluslogiikka?

Sijoita se:

`utils/`

### Onko kyseessä backendin liiketoimintalogiikka?

Sijoita se kyseisen backend-moduulin serviceen.

### Kommunikoiko se tietokannan kanssa?

Pidä tietokantayhteydet backendissä.

---

## 26. Kehityssääntö

Uusi toiminnallisuus toteutetaan niin, että yhdellä moduulilla on mahdollisimman selkeä vastuu.

Ennen suuren tiedoston kirjoittamista arvioidaan, tulisiko se jakaa esimerkiksi seuraaviin osiin:

- data
- API-kommunikaatio
- liiketoimintalogiikka
- UI-renderöinti
- validointi
- uudelleenkäytettävät utility-funktiot

Tiedostoja ei kuitenkaan pidä jakaa vain tiedostomäärän lisäämiseksi. Jokaisella erillisellä moduulilla tulee olla selkeä vastuu.

---

## 27. Tavoite

EpiVetWebin tulee olla:

- selkeä
- modulaarinen
- vahvasti tyypitetty
- ylläpidettävä
- responsiivinen
- saavutettava
- helposti laajennettava
- tietoturva huomioiden rakennettu
- yhtenäinen frontendin ja backendin välillä

Nykyinen Customer-frontend säilyttää aiempien EpiVetWeb-versioiden visuaalisen ilmeen ja väripaletin, mutta tekninen rakenne rakennetaan uudelleen selkeämmäksi ja modulaarisemmaksi.

Pitkän aikavälin tavoitteena on yhdistää Customer-verkkosivusto, Admin-käyttöliittymä, backend-API ja PostgreSQL-tietokanta yhdeksi turvalliseksi EpiVet-järjestelmäksi.