/*
    PRESCRIPTION INTRO COMPONENT

    Luo reseptipyyntösivun johdanto-osion.
    Osio kertoo, millaisia reseptipyyntöjä
    lomakkeella voidaan lähettää.
*/


export const renderPrescriptionIntro = (): void => {
    const prescriptionPage =
        document.getElementById(
            "prescriptionPage"
        );

    if (!prescriptionPage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "section prescription-intro";


    /* LAYOUT */

    const container =
        document.createElement("div");

    container.className =
        "container prescription-intro-grid";


    /* HEADING */

    const heading =
        document.createElement("div");


    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "Reseptit";


    const title =
        document.createElement("h2");

    title.textContent =
        "Lähetä reseptipyyntö verkossa.";


    heading.append(
        eyebrow,
        title
    );


    /* TEXT */

    const textContent =
        document.createElement("div");

    textContent.className =
        "prescription-intro-text";


    const lead =
        document.createElement("p");

    lead.className =
        "lead";

    lead.textContent =
        "Voit lähettää tällä lomakkeella uuden reseptipyynnön tai pyytää aikaisemman reseptin uusintaa.";


    const text =
        document.createElement("p");

    text.textContent =
        "Täytä omat tietosi, lemmikin tiedot sekä lääkettä koskevat tiedot mahdollisimman tarkasti.";


    textContent.append(
        lead,
        text
    );


    /* BUILD SECTION */

    container.append(
        heading,
        textContent
    );


    section.appendChild(
        container
    );


    prescriptionPage.appendChild(
        section
    );
};