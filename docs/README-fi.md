# EpiVetWeb

EpiVetWeb on Eläinlääkäriasema EpiVetin verkkosivu- ja ajanvarausjärjestelmäprojekti.

Projektin tavoitteena on rakentaa EpiVetille yhtenäinen verkkopalvelu, jossa asiakas voi tutustua klinikan palveluihin, henkilökuntaan ja ohjeisiin sekä lähettää ajanvaraus- ja reseptipyyntöjä.

Projektia kehitetään myöhemmin myös varsinaiseksi järjestelmäksi, jossa asiakaspuoli, hallintapaneeli ja backend käyttävät yhteistä tietokantaa.

Tämänhetkinen `Customer`-versio toimii samalla Introduction to Web Development -kurssin lopputyönä.

---

## Nykyiset ominaisuudet

Asiakassivustolla on tällä hetkellä seuraavat sivut:

- Etusivu
- Meistä
- Palvelut & Hinnasto
- Henkilökunta
- Ohjeet
- Yhteystiedot
- Ajanvaraus
- Reseptipyyntö

Sivustolla on lisäksi:

- responsiivinen käyttöliittymä
- yhteinen header ja footer
- dynaamisesti TypeScriptillä muodostettu sisältö
- palvelu- ja hintatietojen esittäminen
- hinnaston hakutoiminto
- aukioloaikojen automaattinen näyttäminen
- Google Maps -karttaupotus
- ajanvarauslomake
- reseptipyyntölomake
- lomakkeiden validointi
- käyttäjälle näytettävät virhe- ja tilaviestit
- Open-Meteo-säärajapinta

---

## Ulkoinen API

Etusivulla käytetään Open-Meteo Forecast API:a.

API:sta haetaan Kauklahden tämänhetkiset säätiedot:

- lämpötila
- tuntuu kuin -lämpötila
- säätila
- tuulen nopeus

Säätiedot näytetään etusivun hero-kuvan oikeassa yläkulmassa.

Säätilan perusteella käyttöliittymä näyttää myös:

- sääsymbolin
- säätilan tekstimuodossa
- lyhyen ulkoiluvinkin

API-kutsu toteutetaan TypeScriptillä käyttäen:

- `fetch()`
- `async / await`
- `Promise`
- TypeScript-interfaceja
- `try / catch`-virheenkäsittelyä
- HTTP-vastauksen tarkistusta

Jos API-kutsu epäonnistuu, käyttäjälle näytetään virheviesti sivuston rikkoutumisen sijaan.

---

## Teknologiat

Projektissa käytetään tällä hetkellä:

- HTML5
- CSS3
- TypeScript
- JavaScript
- DOM API
- Fetch API
- Open-Meteo API
- Google Maps Embed
- Git / GitLab

CSS-layoutissa käytetään muun muassa:

- CSS Grid
- Flexbox
- media queryja
- CSS-muuttujia

---

## Projektin rakenne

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

`Customer` sisältää asiakkaalle näkyvän verkkosivuston.

`Admin` on tarkoitettu klinikan henkilökunnan hallintajärjestelmälle.

`backend` tulee myöhemmin yhdistämään asiakaspuolen ja hallintapaneelin tietokantaan.

---

## TypeScript-rakenne

Sivuston sisältöä rakennetaan TypeScript-komponenteilla.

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

Komponentit käyttävät muun muassa:

- interfaceja
- type-määrittelyjä
- taulukoita
- olioita
- funktioita
- ehtolauseita
- array-metodeja
- DOM-manipulaatiota
- event listenereitä
- moduuleja (`import` / `export`)

Tavoitteena on pitää eri vastuut erillään ja välttää yhden suuren JavaScript- tai TypeScript-tiedoston muodostumista.

---

## Sääkomponentin rakenne

Open-Meteo-integraatio on jaettu neljään moduuliin.

### `weatherApi.ts`

Vastaa API-kutsusta ja API-datan tyypityksestä.

### `weatherMessages.ts`

Muuntaa API:n sääkoodeja sääteksteiksi, symboleiksi ja ulkoiluvinkeiksi.

### `weatherUI.ts`

Rakentaa sääkomponentin DOM-elementit ja päivittää käyttöliittymän.

### `weather.ts`

Yhdistää API:n ja käyttöliittymän sekä käsittelee API-kutsun onnistumisen ja virhetilanteet.

---

## Ajanvaraus

Ajanvaraussivulla käyttäjä voi täyttää omistajan, lemmikin ja ajanvarauksen tiedot.

### Omistajan tiedot

- nimi
- puhelinnumero
- sähköposti

### Lemmikin tiedot

- nimi
- eläinlaji
- rotu
- ikä

### Ajanvarauksen tiedot

- palvelu
- toivottu päivä
- toivottu kellonaika
- käynnin syy / oireet
- lisätiedot

Lomake validoidaan selaimessa ennen käsittelyä.

Tällä hetkellä `Customer`-versio toimii frontend-demona eikä lähetä asiakkaan tietoja oikeaan tietokantaan.

Tavoiteltu tuotantorakenne:

```text
bookingForm.ts
      ↓
POST /api/bookings
      ↓
Backend
      ↓
Tietokanta
      ↓
EpiVet Admin
```

Asiakastietoja ei tallenneta frontendin `localStorageen`.

---

## Reseptipyyntö

Reseptipyyntölomakkeessa voidaan lähettää uuden reseptin tai reseptin uusinnan pyyntö.

Lomakkeessa kysytään:

- apteekki
- lääkkeen hakijan nimi
- lääkkeen hakijan osoite
- lemmikin tiedot
- lääke ja vahvuus
- käyttöaihe
- puhelinnumero
- uusi resepti / reseptin uusinta

Nykyisessä frontend-versiossa lomake ei vielä lähetä oikeita potilastietoja palvelimelle.

Myöhemmin tiedot voidaan lähettää backendille esimerkiksi:

```text
POST /api/prescriptions
```

---

## Tietoturva ja potilastiedot

Projektin nykyisessä demo- ja kehitysvaiheessa ei käytetä oikeita asiakas- tai potilastietoja.

Erityisesti:

- oikeita potilastietoja ei tallenneta frontendiin
- terveystietoja ei tallenneta `localStorageen`
- lomakkeiden sisältöä ei tällä hetkellä lähetetä oikeaan tuotantotietokantaan
- kehityksessä käytetään tarvittaessa vain testidataa

Varsinaisessa tuotantoversiossa tietojen käsittely toteutetaan backendin ja autentikoidun tietokantayhteyden kautta.

---

## Projektin käynnistäminen

Siirry `Customer`-kansioon:

```bash
cd Customer
```

Käännä TypeScript:

```bash
npx tsc
```

TypeScript-lähdekoodi sijaitsee:

```text
Customer/TypeScript/
```

Käännetty JavaScript muodostuu:

```text
Customer/JavaScript/
```

Frontend voidaan avata esimerkiksi VS Coden Live Serverillä:

```text
Customer/HTML/Homepage/index.html
```

---

## TypeScript-konfiguraatio

Projektissa käytetään TypeScriptin `strict`-tilaa.

Keskeisiä asetuksia:

```text
target: ES2020
module: ES2020
moduleResolution: bundler
strict: true
```

Lähdekansio:

```text
TypeScript/
```

JavaScriptin output-kansio:

```text
JavaScript/
```

---

## Koodikäytännöt

Projektissa pyritään käyttämään seuraavia käytäntöjä:

- `const` aina kun muuttujaa ei tarvitse muuttaa
- `let` vain muuttuville arvoille
- ei `any`-tyyppiä ilman perusteltua syytä
- camelCase muuttujille ja funktioille
- PascalCase interfaceille ja type-määrittelyille
- kebab-case CSS-luokille
- named exportit
- erilliset komponentit eri vastuille
- `textContent` mieluummin kuin `innerHTML`
- semanttinen HTML
- lomakkeissa `label`, `fieldset` ja `legend`
- kuville kuvaavat `alt`-tekstit
- käyttäjälle näkyvä palaute virhetilanteissa

---

## Responsiivisuus

Sivusto on suunniteltu toimimaan:

- desktop-näytöillä
- tabletilla
- mobiilissa

CSS käyttää media queryja sekä Grid- ja Flexbox-rakenteita.

Sivujen sisältö siirtyy pienemmillä näytöillä useista sarakkeista yhteen sarakkeeseen.

---

# EpiVet – värireferenssi

Tämä osio sisältää EpiVetWebin eri versioissa käytetyt värit.

Kaikkia värejä ei tarvitse käyttää lopullisessa versiossa. Tarkoitus on säilyttää väripaletti referenssinä ja helpottaa yhtenäisen visuaalisen ilmeen rakentamista.

---

## Pääasialliset tummat taustavärit

| Nimi | Hex | Käyttö |
|---|---|---|
| Background | `#10120e` | Päätausta |
| Old Background | `#14170f` | Vanhemman version päätausta |
| Deep Background | `#0d100b` | Header, footer ja erittäin tummat alueet |
| Surface | `#1f241c` | Kortit, paneelit ja lomakekentät |
| Dark Green | `#343d2a` | Paneelit, hover-tilat ja osiot |

---

## Vihreä / oliivi

| Nimi | Hex |
|---|---|
| Green Dark | `#343d2a` |
| Green | `#414834` |
| Olive | `#676c4b` |
| Sage | `#a3ac85` |
| Sage Light | `#c2c5aa` |

---

## Ruskea / maanläheinen paletti

| Nimi | Hex |
|---|---|
| Brown Dark | `#572e0e` |
| Brown | `#7e4f23` |
| Brown Light | `#926639` |
| Camel | `#a68a64` |
| Sand | `#b6ad90` |

---

## Neutraalit värit

| Nimi | Hex |
|---|---|
| White | `#ffffff` |
| Off White | `#f5f3eb` |
| Old Off White | `#f4f2e9` |
| Dark Gray | `#4c4c4c` |
| Dark Gray Hover | `#595959` |

---

## Ajanvarauksen palveluvärit

| Palvelu | Normaali | Hover |
|---|---|---|
| Leikkaus | `#40597a` | `#4d6a91` |
| Vastaanotto | `#46583f` | `#53694a` |
| Hammashoito | `#6e5436` | `#806240` |
| Rokotus | `#5c4b70` | `#6a5681` |
| Laboratorio | `#386766` | `#427978` |
| Kontrolli | `#5d603e` | `#6c7047` |
| Muu | `#4c4c4c` | `#595959` |

---

## Varoitus- ja virhevärit

```css
/* Varoitusteksti */
#e1aaa5

/* Suljetun ajan teksti */
#d09892

/* Muut varoitusvärit */
#bd827d
#d79a94
```

---

## Läpinäkyvät värit

```css
/* Tavallinen reunaviiva */
rgba(194, 197, 170, 0.18)

/* Valkoiset reunat */
rgba(255, 255, 255, 0.12)
rgba(255, 255, 255, 0.14)
rgba(255, 255, 255, 0.25)
rgba(255, 255, 255, 0.26)

/* Valkoisen tekstin variaatio */
rgba(255, 255, 255, 0.84)

/* Varoitustaustat */
rgba(135, 47, 47, 0.08)
rgba(135, 47, 47, 0.15)
rgba(135, 47, 47, 0.17)
rgba(135, 47, 47, 0.22)
rgba(135, 47, 47, 0.25)

/* Varoitusten reunat */
rgba(190, 100, 100, 0.13)
rgba(190, 100, 100, 0.30)

/* Menneet päivät */
rgba(140, 140, 140, 0.10)
rgba(245, 243, 235, 0.55)
rgba(194, 197, 170, 0.45)

/* Tämän päivän korostus */
rgba(103, 108, 75, 0.07)
rgba(103, 108, 75, 0.12)

/* Overlayt ja varjot */
rgba(13, 16, 11, 0.97)
rgba(5, 6, 4, 0.78)
rgba(0, 0, 0, 0.20)
rgba(0, 0, 0, 0.45)
```

---

## CSS-väripaletti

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

## Projektin tila

Customer-verkkosivusto on toimiva frontend-versio.

Valmiina ovat muun muassa:

- sivuston pääsivut
- navigaatio
- responsiivinen käyttöliittymä
- TypeScript-komponenttirakenne
- lomakkeet
- hinnaston hakutoiminto
- aukioloaikojen käsittely
- ulkoinen Open-Meteo API
- API:n virheenkäsittely

Seuraavissa kehitysvaiheissa tavoitteena ovat:

- backend-API
- tietokantayhteys
- oikea ajanvarausjärjestelmä
- reseptipyyntöjen tallennus
- Admin-hallintapaneeli
- käyttäjien autentikointi
- potilas- ja asiakastietojen turvallinen käsittely

---

## Huomio

EpiVetWeb on edelleen kehityksessä.

Nykyistä `Customer`-versiota voidaan käyttää käyttöliittymän, navigaation ja frontend-toiminnallisuuksien demonstrointiin, mutta ajanvaraus- ja reseptipyyntölomakkeita ei vielä tule käyttää oikeiden asiakas- tai potilastietojen lähettämiseen.