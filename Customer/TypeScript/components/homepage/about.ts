/*
    HOMEPAGE ABOUT COMPONENT

    Luo etusivun Meistä-osion.
    Osio sisältää lyhyen esittelyn EpiVetistä
    ja linkin varsinaiselle Meistä-sivulle.
*/


export const renderAbout = (): void => {
    const homepage =
        document.getElementById("homepage");

    if (!homepage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "section about-section";


    /* LAYOUT */

    const container =
        document.createElement("div");

    container.className =
        "container about-grid";


    /* INTRO */

    const intro =
        document.createElement("div");

    intro.className =
        "section-intro";

    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "EpiVet";

    const title =
        document.createElement("h2");

    title.textContent =
        "Pieni klinikka. Henkilökohtaista hoitoa.";

    intro.append(
        eyebrow,
        title
    );


    /* TEXT */

    const text =
        document.createElement("div");

    text.className =
        "about-text";

    const lead =
        document.createElement("p");

    lead.className =
        "lead";

    lead.textContent =
        "Meille jokainen potilas on yksilö.";

    const description =
        document.createElement("p");

    description.textContent =
        "EpiVetissä lemmikkisi kohdataan rauhallisesti ja ammattitaidolla. Olemme pieneläinkirurgiaan erikoistunut eläinlääkäriasema Espoon Kauklahdessa.";

    const link =
        document.createElement("a");

    link.className =
        "text-link";

    link.href =
        "../About/about.html";

    link.textContent =
        "Lue lisää EpiVetistä →";

    text.append(
        lead,
        description,
        link
    );


    /* BUILD SECTION */

    container.append(
        intro,
        text
    );

    section.appendChild(
        container
    );

    homepage.appendChild(
        section
    );
};