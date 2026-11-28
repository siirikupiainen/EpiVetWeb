export const renderAboutIntro = (): void => {
    const aboutPage =
        document.getElementById("aboutPage");

    if (!aboutPage) {
        return;
    }

    const section =
        document.createElement("section");

    section.className =
        "about-section about-intro-section";

    const container =
        document.createElement("div");

    container.className =
        "container about-intro-grid";

    const heading =
        document.createElement("div");

    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "EpiVet";

    const title =
        document.createElement("h2");

    title.textContent =
        "Hoidamme pääasiassa kissoja ja koiria.";

    heading.append(
        eyebrow,
        title
    );

    const text =
        document.createElement("div");

    text.className =
        "about-intro-text";

    const lead =
        document.createElement("p");

    lead.className =
        "lead";

    lead.textContent =
        "Olemme pieneläinkirurgiaan erikoistunut eläinlääkäriasema Espoon Kauklahdessa.";

    const paragraph1 =
        document.createElement("p");

    paragraph1.textContent =
        "Klinikkamme tarjoaa monipuoliset tutkimus- ja hoitomahdollisuudet. Käytössämme on oma laboratorio, röntgen, ultraääni sekä automaatioventiloiva inhalaatioanestesia.";

    const paragraph2 =
        document.createElement("p");

    paragraph2.textContent =
        "Näiden lisäksi tärkein voimavaramme on rautainen ammattitaito.";

    const paragraph3 =
        document.createElement("p");

    paragraph3.textContent =
        "Klinikkamme tavoitteena on tarjota lemmikillesi huippuhoitoa kohtuuhintaan.";

    text.append(
        lead,
        paragraph1,
        paragraph2,
        paragraph3
    );

    container.append(
        heading,
        text
    );

    section.appendChild(container);

    aboutPage.appendChild(section);
};