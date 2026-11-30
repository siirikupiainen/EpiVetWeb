/*
    SERVICES INTRO COMPONENT

    Luo Palvelut & Hinnasto -sivun esittelyosion.
    Osio kertoo lyhyesti klinikan palveluista
    ja ohjaa tutustumaan tarkempiin palvelutietoihin.
*/


export const renderServicesIntro = (): void => {
    const servicesPage =
        document.getElementById("servicesPage");

    if (!servicesPage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "section services-intro";


    /* LAYOUT */

    const container =
        document.createElement("div");

    container.className =
        "container services-intro-grid";


    /* HEADING */

    const heading =
        document.createElement("div");


    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "Palvelumme";


    const title =
        document.createElement("h2");

    title.textContent =
        "Tutkimuksia, hoitoa ja kirurgiaa.";


    heading.append(
        eyebrow,
        title
    );


    /* TEXT */

    const text =
        document.createElement("div");

    text.className =
        "services-intro-text";


    const paragraph1 =
        document.createElement("p");

    paragraph1.textContent =
        "EpiVet on pieneläinkirurgiaan erikoistunut eläinlääkäriasema Espoon Kauklahdessa. Hoidamme pääasiassa kissoja ja koiria.";


    const paragraph2 =
        document.createElement("p");

    paragraph2.textContent =
        "Alta löydät tarkempia tietoja osasta klinikkamme palveluista.";


    text.append(
        paragraph1,
        paragraph2
    );


    /* BUILD SECTION */

    container.append(
        heading,
        text
    );

    section.appendChild(
        container
    );

    servicesPage.appendChild(
        section
    );
};