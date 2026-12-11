# EpiVetWeb

EpiVetWeb on Eläinlääkäriasema EpiVetille kehitettävä verkkosivu-, ajanvaraus- ja klinikan hallintajärjestelmä.

Projektin tavoitteena on rakentaa yksi yhtenäinen järjestelmä, jossa:

- asiakas voi tutustua klinikan palveluihin ja henkilökuntaan
- asiakas voi lähettää ajanvaraus- ja reseptipyyntöjä
- klinikan henkilökunta voi hallita ajanvarauksia
- henkilökunta voi käyttää asiakas- ja potilaskortistoa
- käyntikertomukset ja potilastiedot voidaan myöhemmin tallentaa keskitetysti
- Customer- ja Admin-käyttöliittymät käyttävät samaa backend-API:a ja tietokantaa

Projektin Customer-frontendin ensimmäinen toimiva versio toteutettiin Introduction to Web Development -kurssin lopputyön yhteydessä. Kurssiosuus on valmis, mutta EpiVetWebin kehitys jatkuu tuotantokäyttöön tähtäävänä projektina.

---

# Projektin kokonaisuus

EpiVetWeb muodostuu kolmesta pääosasta:

```text
EpiVetWeb/
├── Customer/
├── Admin/
└── backend/
```

## Customer

Asiakkaille tarkoitettu julkinen verkkosivusto.

## Admin

EpiVetin henkilökunnan käyttöön tarkoitettu hallintajärjestelmä.

## backend

Tuleva palvelinpuolen sovellus, joka yhdistää Customer- ja Admin-käyttöliittymät tietokantaan ja vastaa muun muassa:

- autentikoinnista
- käyttöoikeuksista
- API-endpointeista
- validoinnista
- liiketoimintalogiikasta
- tietokantayhteyksistä
- lokituksesta

---

# Customer – nykyiset ominaisuudet

Asiakassivustolla ovat tällä hetkellä:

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

Customer-frontend on toimiva, mutta visuaalista viimeistelyä tehdään vielä myöhemmässä vaiheessa.

---

# Admin – nykyinen kehitystilanne

Admin-puoli rakennetaan uudelleen vanhan EpiVetWeb Admin -version visuaalisen ilmeen pohjalta.

Vanhaa versiota käytetään käyttöliittymän referenssinä, mutta tekninen toteutus tehdään uudella modulaarisella TypeScript-rakenteella samalla periaatteella kuin Customer-puoli.

Tällä hetkellä toteutettuna ovat:

## Kirjautuminen

- EpiVet Admin -kirjautumisnäkymä
- käyttäjätunnus- ja salasanakentät
- virheviesti väärille tunnuksille
- väliaikainen frontend-demo-login
- responsiivinen näkymä

Nykyinen kirjautuminen on vain kehityskäyttöä varten.

Oikea autentikointi toteutetaan myöhemmin backendissä.

## Hallintapaneeli

Hallintapaneeli sisältää:

- yhteisen sidebar-navigaation
- topbarin
- käyttäjätiedon
- nykyisen päivämäärän
- uuden käyntikertomuksen pikatoiminnon
- tilastokortit
- ajanvarausten yhteenvedon
- reseptipyyntöjen yhteenvedon
- pikatoiminnot

Tiedot ovat tällä hetkellä testidataa tai placeholder-arvoja.

## Ajanvaraukset

Adminin ajanvarauskalenterissa ovat tällä hetkellä:

- päivänäkymä
- viikkonäkymä
- kuukausinäkymä
- edellinen / seuraava -navigaatio
- Tänään-painike
- 30 minuutin kalenteririvit
- ajanvarausten todelliset kellonajat
- useiden ajanvarausten näyttäminen samassa aikaikkunassa
- palvelutyypeittäin erotellut värit
- klinikan normaalien aukioloaikojen näyttäminen
- parillisten ja parittomien viikkojen aukioloaikalogiikka
- aukioloaikojen ulkopuolisten aikojen korostaminen
- ajanvarauksen tietojen katselu modalissa
- uuden ajanvarauksen lisääminen
- varoitus normaalien aukioloaikojen ulkopuolisesta ajanvarauksesta

Nykyiset ajanvaraukset ovat testidataa eivätkä tallennu pysyvästi.

## Potilaskortisto

Potilaskortiston frontend-kehitys on aloitettu.

Tavoiteltuja toimintoja ovat:

- asiakkaiden listaus
- asiakkaan haku
- haku nimellä
- haku puhelinnumerolla
- haku sähköpostilla
- haku lemmikin nimellä
- asiakkaan lemmikkien näyttäminen
- uuden asiakkaan lisääminen
- uuden lemmikin lisääminen
- omistajan oma korttinäkymä
- yksittäisen eläimen potilaskortti
- käyntihistorian näyttäminen
- resepti- ja lääkitystietojen yhdistäminen potilaaseen

Kehitysvaiheessa käytetään vain kuvitteellista testidataa.

---

# Ulkoinen API

Customer-etusivulla käytetään Open-Meteo Forecast API:a.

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

# Teknologiat

Projektissa käytetään tällä hetkellä:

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

Suunniteltu backend-teknologia:

- Node.js
- TypeScript
- Express
- PostgreSQL
- Prisma
- Zod

Autentikoinnin ja muun backend-teknologian lopulliset ratkaisut määritellään backend-kehityksen yhteydessä.

---

# Frontend-rakenne

Sekä Customer että Admin rakennetaan samalla periaatteella.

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

HTML-tiedostot pidetään mahdollisimman kevyinä.

Sivujen sisältö ja uudelleenkäytettävät komponentit rakennetaan pääasiassa TypeScriptillä.

---

# TypeScript-rakenne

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

Esimerkiksi Adminin ajanvarausominaisuus on jaettu erillisiin moduuleihin:

```text
appointments/
├── appointmentsData.ts
├── appointmentsUtils.ts
├── appointmentsCalendar.ts
├── appointmentsModal.ts
└── appointments.ts
```

Vastuut on jaettu datan, kalenterilogiikan, modalien ja varsinaisen sivun koordinoinnin välillä.

---

# Sääkomponentin rakenne

Open-Meteo-integraatio on jaettu neljään moduuliin.

## `weatherApi.ts`

Vastaa API-kutsusta ja API-datan tyypityksestä.

## `weatherMessages.ts`

Muuntaa API:n sääkoodeja sääteksteiksi, symboleiksi ja ulkoiluvinkeiksi.

## `weatherUI.ts`

Rakentaa sääkomponentin DOM-elementit ja päivittää käyttöliittymän.

## `weather.ts`

Yhdistää API:n ja käyttöliittymän sekä käsittelee API-kutsun onnistumisen ja virhetilanteet.

---

# Customer-ajanvaraus

Customer-ajanvaraussivulla käyttäjä voi täyttää omistajan, lemmikin ja ajanvarauksen tiedot.

## Omistajan tiedot

- nimi
- puhelinnumero
- sähköposti

## Lemmikin tiedot

- nimi
- eläinlaji
- rotu
- ikä

## Ajanvarauksen tiedot

- palvelu
- toivottu päivä
- toivottu kellonaika
- käynnin syy / oireet
- lisätiedot

Lomake validoidaan selaimessa ennen käsittelyä.

Tällä hetkellä Customer-versio muodostaa datasta rakenteisen ajanvarauspyynnön, mutta ei vielä lähetä sitä tuotantotietokantaan.

Tavoiteltu rakenne:

```text
Customer bookingForm.ts
        ↓
POST /api/bookings
        ↓
Backend
        ↓
Validointi
        ↓
Prisma
        ↓
PostgreSQL
        ↓
Admin ajanvarauskalenteri
```

Asiakastietoja ei tallenneta frontendin `localStorageen`.

---

# Reseptipyyntö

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

Nykyisessä frontend-versiossa lomake ei vielä lähetä oikeita tietoja palvelimelle.

Suunniteltu rakenne:

```text
Customer prescriptionForm.ts
        ↓
POST /api/prescriptions
        ↓
Backend
        ↓
PostgreSQL
        ↓
Admin reseptipyynnöt
```

---

# Suunniteltu tietomalli

Tietokannan lopullista rakennetta ei ole vielä lukittu.

Alustava kokonaisuus sisältää ainakin:

```text
Owner
 └── Patient
      ├── Appointment
      ├── Visit
      └── PrescriptionRequest
```

Mahdollisia muita malleja ovat:

- User
- Employee
- Service
- Medication
- AuditLog

Tietomalli tarkennetaan ennen backendin varsinaisen tietokantakerroksen toteutusta.

---

# Tietosuoja, potilasasiakirjat ja tuotantokäyttö

EpiVetWeb on tarkoitettu oikean eläinlääkäriaseman tuotantokäyttöön, joten tietosuoja ja potilasasiakirjojen käsittely otetaan huomioon jo järjestelmän suunnittelussa.

Eläimen terveystiedot eivät sellaisenaan ole ihmisen erityisiin henkilötietoryhmiin kuuluvia terveystietoja. Järjestelmä sisältää kuitenkin eläimen omistajiin ja haltijoihin liittyviä henkilötietoja, kuten:

- nimi
- osoite
- puhelinnumero
- sähköpostiosoite
- asiakkuuteen ja palveluihin liittyvät tiedot

Tämän vuoksi henkilötietojen käsittelyssä tulee huomioida GDPR:n ja muun soveltuvan tietosuojalainsäädännön vaatimukset.

Henkilötietojen käsittelyssä huomioitavia periaatteita ovat muun muassa:

- lainmukainen ja läpinäkyvä käsittely
- käyttötarkoitussidonnaisuus
- tietojen minimointi
- tietojen täsmällisyys
- asianmukaiset säilytysajat
- luottamuksellisuus
- tietoturva
- rekisteröityjen informointi

## Eläinlääkärin potilasasiakirjat

Eläinlääkärinammatin harjoittamisesta annetun lain ja sitä tarkentavan maa- ja metsätalousministeriön asetuksen perusteella eläinlääkärin on laadittava ja säilytettävä tutkimiaan tai hoitamiaan eläimiä koskevat potilasasiakirjat.

Potilasrekisteriin tulee sisältyä vähintään:

- eläimen tai eläinryhmän tunnistamiseen tarvittavat tiedot
- tarpeelliset esitiedot
- tehdyt tutkimukset
- näytteisiin ja kuvantamistutkimuksiin liittyvät tiedot
- löydökset
- diagnoosi
- annettu tai suositeltu hoito
- lääkitys
- tutkimus- tai hoitotoimenpiteen päivämäärä
- toimenpiteen suorittaja

Myös tutkimuksessa tallennetut kuvantamistutkimusten kuvat kuuluvat potilasrekisteriin.

Eläintä koskevat potilasasiakirjat on säilytettävä vähintään kolme vuotta siitä, kun niihin on viimeksi tehty merkintä.

Eläimen omistajalla on oikeus saada omistamaansa eläintä koskevat potilastiedot. Myös eläimen haltijalle tai valtuutetulle henkilölle voidaan asetuksen mukaisesti luovuttaa eläintä koskevat potilasrekisterin tiedot.

Yksityinen eläinlääkäripalvelun tuottaja vastaa toiminnassaan syntyneiden potilasasiakirjojen säilyttämisestä lain edellyttämällä tavalla.

Potilasasiakirjoihin liittyy lisäksi eläinlääkärin ja tehtävään osallistuvien henkilöiden salassapitovelvollisuus.

## Tuotantoversion tekniset vaatimukset

Ennen kuin järjestelmään tallennetaan oikeita asiakas- tai potilastietoja, toteutetaan vähintään:

- turvallinen backend
- tietokanta
- käyttäjien autentikointi
- roolipohjaiset käyttöoikeudet
- syötteiden palvelinpuolen validointi
- turvallinen salasanojen tallennus
- HTTPS
- session tai tokenien turvallinen käsittely
- tietokannan käyttöoikeuksien rajaaminen
- varmuuskopiot
- palautusmenettely
- lokitus
- potilastietoihin kohdistuvien olennaisten toimintojen auditointi
- henkilötietojen käsittelyn dokumentointi
- tietosuojaseloste
- tarpeelliset säilytys- ja poistokäytännöt

Audit loggingin tarkka laajuus määritellään myöhemmin järjestelmän käyttötapojen ja sovellettavien vaatimusten perusteella.

Tuotantojärjestelmään ei tule rakentaa suojausta vain frontendin varaan.

Käyttöoikeudet ja tietojen käsittelyn säännöt tarkistetaan aina backendissä.

---

# Kehitysvaiheen tietoturva

Nykyisessä kehitysversiossa:

- oikeita asiakas- tai potilastietoja ei käytetä
- kaikki näkyvä asiakasdata on kuvitteellista testidataa
- tietoja ei tallenneta `localStorageen`
- Customer-lomakkeita ei vielä lähetetä tuotantotietokantaan
- Adminin potilaskortisto käyttää testidataa
- Adminin ajanvarauskalenteri käyttää testidataa
- Admin-login ei ole tuotantokelpoinen autentikointiratkaisu
- salasanoja tai muita salaisuuksia ei saa tallentaa frontend-koodiin tuotantoversiossa
- `.env`-tiedostoja tai muita salaisuuksia ei commitoida Gitiin

---

# Projektin käynnistäminen

Customer ja Admin ovat tällä hetkellä erillisiä TypeScript-projekteja.

## Customer

Siirry Customer-kansioon:

```bash
cd Customer
```

Käännä TypeScript:

```bash
npx tsc
```

TypeScript:

```text
Customer/TypeScript/
```

Käännetty JavaScript:

```text
Customer/JavaScript/
```

Frontend voidaan avata esimerkiksi VS Coden Live Serverillä:

```text
Customer/HTML/Homepage/index.html
```

---

## Admin

Siirry Admin-kansioon:

```bash
cd Admin
```

Asenna riippuvuudet tarvittaessa:

```bash
npm install
```

Käännä TypeScript:

```bash
npx tsc
```

TypeScript:

```text
Admin/TypeScript/
```

Käännetty JavaScript:

```text
Admin/JavaScript/
```

Adminin kirjautumissivu voidaan avata Live Serverillä:

```text
Admin/HTML/Login/login.html
```

---

# TypeScript-konfiguraatio

Customer- ja Admin-projektit käyttävät TypeScriptin `strict`-tilaa.

Keskeisiä asetuksia:

```text
target: ES2020
module: ES2020
moduleResolution: bundler
strict: true
```

Tavoitteena on käyttää vahvaa tyypitystä koko frontendissä ja myöhemmin myös backendissä.

---

# Koodikäytännöt

Projektissa käytetään seuraavia käytäntöjä:

- `const` aina kun muuttujaa ei tarvitse sijoittaa uudelleen
- `let` vain muuttuville arvoille
- ei `var`-määrittelyä
- vältetään `any`-tyyppiä
- camelCase muuttujille ja funktioille
- PascalCase interfaceille ja type-määrittelyille
- kebab-case CSS-luokille
- named exportit
- yhdellä funktiolla yksi selkeä vastuu
- erilliset komponentit eri vastuille
- `textContent` mieluummin kuin `innerHTML`
- semanttinen HTML
- lomakkeissa labelit ja tarvittaessa `fieldset` / `legend`
- kuville kuvaavat `alt`-tekstit
- käyttäjälle näkyvä palaute virhetilanteissa
- API-kommunikaatio erotetaan UI-logiikasta
- tietokantayhteyksiä ei tehdä frontendistä

Tiedostoja ei kuitenkaan jaeta vain tiedostomäärän kasvattamiseksi. Jokaisella moduulilla tulee olla selkeä vastuu.

---

# Responsiivisuus ja saavutettavuus

Customer- ja Admin-käyttöliittymien tavoitteena on toimia:

- desktop-näytöillä
- tabletilla
- mobiilissa

CSS käyttää muun muassa:

- CSS Grid
- Flexbox
- media queryja
- CSS-muuttujia

Saavutettavuudessa huomioidaan muun muassa:

- semanttinen HTML
- looginen otsikkohierarkia
- lomakkeiden labelit
- näppäimistökäyttö
- focus-tilat
- kuvaavat linkkitekstit
- kuvien alt-tekstit
- riittävä värikontrasti
- käyttäjälle ymmärrettävät virheilmoitukset

---

# EpiVet – värireferenssi

Tämä osio sisältää EpiVetWebin eri versioissa käytetyt värit.

Tavoitteena on säilyttää alkuperäinen EpiVet-ilme sekä Customer- että Admin-puolella.

Kaikkia värejä ei tarvitse käyttää lopullisessa versiossa.

---

## Pääasialliset tummat taustavärit

| Nimi | Hex | Käyttö |
|---|---|---|
| Background | `#10120e` | Päätausta |
| Old Background | `#14170f` | Vanhemman version päätausta |
| Deep Background | `#0d100b` | Header, footer, sidebar ja erittäin tummat alueet |
| Surface | `#1f241c` | Kortit, paneelit ja lomakekentät |
| Dark Green | `#343d2a` | Paneelit, aktiiviset tilat ja osiot |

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

# Projektin tila

## Customer

Toimiva frontend-versio.

Valmiina ovat muun muassa:

- pääsivut
- navigaatio
- responsiivisuus
- TypeScript-komponenttirakenne
- palvelut ja hinnasto
- hinnaston haku
- henkilökuntasivut
- ohjeet
- yhteystiedot
- ajanvarauslomake
- reseptipyyntölomake
- aukioloaikojen käsittely
- Open-Meteo API
- API:n virheenkäsittely

Visuaalista viimeistelyä tehdään vielä.

## Admin

Kehitys käynnissä.

Toteutettuna tai parhaillaan rakennettavana:

- kirjautuminen
- hallintapaneeli
- yhteinen sidebar
- yhteinen topbar
- ajanvarauskalenteri
- uuden ajanvarauksen lisääminen
- potilaskortisto
- asiakashaku
- asiakkaan lisääminen

Seuraavaksi:

- omistajan kortti
- eläimen potilaskortti
- käyntikertomukset
- reseptipyynnöt
- Adminin muiden näkymien viimeistely

## Backend

Ei vielä tuotantokäytössä.

Seuraavat suuret vaiheet ovat:

- tietomallin lopullinen suunnittelu
- PostgreSQL
- Prisma
- backend-API
- autentikointi
- käyttöoikeudet
- Customer-lomakkeiden yhdistäminen backendiin
- Adminin yhdistäminen tietokantaan
- lokitus ja auditointi
- varmuuskopiot
- tuotantoympäristö

---

# Huomio

EpiVetWeb on edelleen aktiivisessa kehityksessä.

Nykyisiä Customer- ja Admin-versioita voidaan käyttää käyttöliittymän ja toiminnallisuuksien kehittämiseen ja demonstrointiin.

Niihin ei tule syöttää oikeita asiakas-, omistaja- tai potilastietoja ennen kuin backend, tietokanta, autentikointi, käyttöoikeudet ja muut tuotantokäytön tietoturvavaatimukset on toteutettu ja tarkistettu.