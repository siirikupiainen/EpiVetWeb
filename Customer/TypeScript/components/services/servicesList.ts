/*
    SERVICES LIST COMPONENT

    Luo Palvelut & Hinnasto -sivun avattavat palvelukuvaukset.
    Palveluiden sisältö tulee services-taulukosta,
    jotta uusia palveluita voidaan lisätä helposti myöhemmin.
*/


interface ServiceSection {
    heading?: string;
    paragraphs: string[];
}


interface ServiceDetail {
    title: string;
    sections: ServiceSection[];
}


const services: ServiceDetail[] = [
    {
        title: "Hammashoidon palvelut",
        sections: [
            {
                paragraphs: [
                    "Teemme klinikallamme hammashoitoa koirille ja kissoille.",

                    "Hammashoitopalveluihimme kuuluvat: hammaskiven puhdistus, suun ja hampaiden tarkastukset, suun röntgenkuvaus (tavallisella röntgenillä – hammasröntgeniä ei ole), hampaanpoistot (kaikki hampaanpoistot, erityisesti kirurgiset ja haastavat poistot), sekä näiden käyntien yhteydessä hampaiden hoito-ohjaus ja keskustelu.",
                ],
            },
        ],
    },

    {
        title: "Laboratoriopalvelut",
        sections: [
            {
                paragraphs: [
                    "Klinikallamme on oma laboratorio.",

                    "Teemme laboratoriossa mm. peruselinarvojen verikokeita, progesteroni-näytteitä, CRP, haimalipaasi sekä virtsa-analyysejä.",

                    "Laboratoriossamme saa tulokset käynnin yhteydessä 10–20 min kuluessa.",
                ],
            },
        ],
    },

    {
        title: "Näytteenotot",
        sections: [
            {
                paragraphs: [
                    "Klinikallamme on mahdollisuus ottaa näytteitä moneen tarkoitukseen.",

                    "Otamme mm. geenitestejä ja verikokeita. Lähtökohtaisesti näytteet otetaan aina hereillä ollessa.",

                    "Kerromme ennen näytteenottoa tarvittavat asiat valmistautumista varten.",
                ],
            },
        ],
    },

    {
        title: "Sterilisaatio – koira",
        sections: [
            {
                heading:
                    "Narttukoiran sterilisaatio",
                paragraphs: [
                    "Sterilisaatiossa poistetaan narttukoiralta kohtu, sekä munasarjat.",
                ],
            },
        ],
    },

    {
        title: "Kastraatio – koira",
        sections: [
            {
                paragraphs: [
                    "Ennen kastraatiokäyntiä koiran tulee olla ruokapaastolla 8 h ajan.",

                    "Kastraatiokäynnin kulku: koiran punninta ja esitiedot, sydän- ja hengityselimistön auskultaatio, rauhoite koiran takajalkalihakseen (tarvittaessa koiralla kuonokoppa päässä).",

                    "Rauhoiteaineen vastetta koira jää odottamaan omistajan kanssa.",

                    "Koiran nukahdettua henkilökunta siirtää koiran leikkaussaliin, jossa leikkaukseen valmistelu tapahtuu. Koiralle asennetaan kanyyli etujalkaan, jonka kautta potilasta saadaan lääkittyä ja nesteytettyä toimenpiteen ajan.",

                    "Kastraatio tapahtuu meillä ensisijaisesti i.v.-anestesiassa ja paikallispuudutuksessa. Meillä on myös valmiudet potilaskohtaisesti arvioiden automaatioventiloivaan inhalaatioanestesiaan.",

                    "Koira lääkitään klinikalla tulehduskipulääkkeellä ja antibiootilla.",

                    "Toimenpiteen jälkeen omistajalle luovutetaan käyntikertomus, kotihoito-ohjeet, sekä resepti.",

                    "Potilaskohtaisesti arvioiden annetaan heräteaine.",

                    "Kastraatiossa tikit ovat sulavat.",

                    "Kastraatiosta koiralla tulee olla kauluri haavan nuolemisen ehkäisyksi 7–10 vrk ajan.",

                    "Haavaa ei tule puhdistaa tai huuhdella, ellei esim. kuraisella kelillä ole haava näkyvästi likainen. Tällöin paras vaihtoehto on huuhdella suolaliuoksella. Mikäli tätä ei ole saatavilla, sitten kraanavedellä (haavan päältä, ei sisältä).",

                    "Mikäli haavan paranemisessa ilmenee ongelmia (reilua turvotusta, punoitusta, mitään eritettä tai kipua koiralla), ota uusi yhteys hoitaneeseen eläinlääkäriin.",

                    "Rajua liikuntaa ja hyppimistä tulisi välttää 7 vrk ajan.",
                ],
            },
        ],
    },
];


const createServiceContent = (
    service: ServiceDetail
): HTMLDivElement => {
    const content =
        document.createElement("div");

    content.className =
        "service-detail-content";


    service.sections.forEach((section) => {
        if (section.heading) {
            const heading =
                document.createElement("h3");

            heading.textContent =
                section.heading;

            content.appendChild(
                heading
            );
        }

        section.paragraphs.forEach(
            (paragraphText) => {
                const paragraph =
                    document.createElement("p");

                paragraph.textContent =
                    paragraphText;

                content.appendChild(
                    paragraph
                );
            }
        );
    });


    return content;
};


const createServiceDetail = (
    service: ServiceDetail
): HTMLDetailsElement => {
    const details =
        document.createElement("details");

    details.className =
        "service-detail";


    const summary =
        document.createElement("summary");


    const title =
        document.createElement("span");

    title.textContent =
        service.title;


    const icon =
        document.createElement("span");

    icon.className =
        "detail-icon";

    icon.textContent =
        "+";


    summary.append(
        title,
        icon
    );


    details.append(
        summary,
        createServiceContent(service)
    );


    return details;
};


export const renderServicesList = (): void => {
    const servicesPage =
        document.getElementById("servicesPage");

    if (!servicesPage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "service-details-section";


    /* LAYOUT */

    const container =
        document.createElement("div");

    container.className =
        "container";


    /* SECTION HEADER */

    const header =
        document.createElement("div");

    header.className =
        "section-header";


    const heading =
        document.createElement("div");


    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "Palvelut";


    const title =
        document.createElement("h2");

    title.textContent =
        "Tarkempaa tietoa palveluistamme.";


    heading.append(
        eyebrow,
        title
    );

    header.appendChild(
        heading
    );


    /* SERVICE DETAILS */

    const list =
        document.createElement("div");

    list.className =
        "service-details-list";


    services.forEach((service) => {
        list.appendChild(
            createServiceDetail(service)
        );
    });


    /* BUILD SECTION */

    container.append(
        header,
        list
    );

    section.appendChild(
        container
    );

    servicesPage.appendChild(
        section
    );
};