/*
    BOOKING INTRO COMPONENT

    Luo ajanvaraussivun johdanto-osion.
    Osio ohjaa asiakasta ottamaan tarvittaessa
    yhteyttä klinikalle ennen ajanvarausta.
*/


export const renderBookingIntro = (): void => {
    const bookingPage =
        document.getElementById("bookingPage");

    if (!bookingPage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "section booking-intro";


    /* LAYOUT */

    const container =
        document.createElement("div");

    container.className =
        "container booking-intro-grid";


    /* HEADING */

    const heading =
        document.createElement("div");


    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "Ajanvaraus";


    const title =
        document.createElement("h2");

    title.textContent =
        "Kerro meille, kuinka voimme auttaa.";


    heading.append(
        eyebrow,
        title
    );


    /* TEXT */

    const textContent =
        document.createElement("div");

    textContent.className =
        "booking-intro-text";


    const firstParagraph =
        document.createElement("p");

    firstParagraph.textContent =
        "Jos olet epävarma siitä, millaisen ajan lemmikkisi tarvitsee, tai et löydä sopivaa palvelua, ota meihin yhteyttä. Voimme kartoittaa tilanteen ennen ajan varaamista.";


    const secondParagraph =
        document.createElement("p");


    const strong =
        document.createElement("strong");

    strong.textContent =
        "Hampaanpoistoa varten";


    secondParagraph.append(
        strong,
        document.createTextNode(
            " ole ensin yhteydessä klinikalle, jotta voimme arvioida tarvittavan ajan ja toimenpiteen laajuuden."
        )
    );


    textContent.append(
        firstParagraph,
        secondParagraph
    );


    /* BUILD SECTION */

    container.append(
        heading,
        textContent
    );

    section.appendChild(
        container
    );

    bookingPage.appendChild(
        section
    );
};