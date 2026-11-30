/*
    ABOUT FEATURES COMPONENT

    Luo Meistä-sivun ominaisuuskortit.
    Korttien sisältö tulee aboutFeatures-taulukosta,
    ja jokainen kortti esittelee yhden klinikan palvelu- tai varusteluominaisuuden.
*/


interface AboutFeature {
    number: string;
    title: string;
    description: string;
}


const aboutFeatures: AboutFeature[] = [
    {
        number: "01",
        title: "Oma laboratorio",
        description:
            "Laboratoriotutkimuksia voidaan tehdä suoraan klinikalla.",
    },
    {
        number: "02",
        title: "Röntgen",
        description:
            "Kuvantaminen tukee tutkimuksia ja diagnoosin tekemistä.",
    },
    {
        number: "03",
        title: "Ultraääni",
        description:
            "Ultraäänitutkimuksia voidaan hyödyntää osana lemmikkisi tutkimuksia.",
    },
    {
        number: "04",
        title: "Inhalaatioanestesia",
        description:
            "Käytössämme on automaatioventiloiva inhalaatioanestesia.",
    },
];


const createAboutFeatureCard = (
    feature: AboutFeature
): HTMLElement => {
    const card =
        document.createElement("article");

    card.className =
        "about-feature-card";


    const number =
        document.createElement("span");

    number.className =
        "about-feature-number";

    number.textContent =
        feature.number;


    const title =
        document.createElement("h3");

    title.textContent =
        feature.title;


    const description =
        document.createElement("p");

    description.textContent =
        feature.description;


    card.append(
        number,
        title,
        description
    );

    return card;
};


export const renderAboutFeatures = (): void => {
    const aboutPage =
        document.getElementById("aboutPage");

    if (!aboutPage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "about-section about-features-section";


    /* LAYOUT */

    const container =
        document.createElement("div");

    container.className =
        "container";


    /* SECTION HEADER */

    const header =
        document.createElement("div");

    header.className =
        "about-section-header";


    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "Osaaminen ja varustelu";


    const title =
        document.createElement("h2");

    title.textContent =
        "Tutkimukset ja hoito saman katon alta.";


    header.append(
        eyebrow,
        title
    );


    /* FEATURES GRID */

    const grid =
        document.createElement("div");

    grid.className =
        "about-features-grid";

    aboutFeatures.forEach((feature) => {
        grid.appendChild(
            createAboutFeatureCard(feature)
        );
    });


    /* BUILD SECTION */

    container.append(
        header,
        grid
    );

    section.appendChild(
        container
    );

    aboutPage.appendChild(
        section
    );
};