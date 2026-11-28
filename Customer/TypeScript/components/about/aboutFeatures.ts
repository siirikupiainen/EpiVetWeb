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

export const renderAboutFeatures = (): void => {
    const aboutPage =
        document.getElementById("aboutPage");

    if (!aboutPage) {
        return;
    }

    const section =
        document.createElement("section");

    section.className =
        "about-section about-features-section";

    const container =
        document.createElement("div");

    container.className =
        "container";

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

    const grid =
        document.createElement("div");

    grid.className =
        "about-features-grid";

    aboutFeatures.forEach((feature) => {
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

        const cardTitle =
            document.createElement("h3");

        cardTitle.textContent =
            feature.title;

        const description =
            document.createElement("p");

        description.textContent =
            feature.description;

        card.append(
            number,
            cardTitle,
            description
        );

        grid.appendChild(card);
    });

    container.append(
        header,
        grid
    );

    section.appendChild(container);

    aboutPage.appendChild(section);
};