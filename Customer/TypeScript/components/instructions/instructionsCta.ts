/*
    INSTRUCTIONS CTA COMPONENT

    Luo Ohjeet-sivun toimintakehotusosion.
    Osio sisältää otsikon sekä painikkeet
    ajanvaraukseen ja Palvelut & Hinnasto -sivulle.
*/


export const renderInstructionsCta = (): void => {
    const instructionsPage =
        document.getElementById("instructionsPage");

    if (!instructionsPage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "instructions-cta";


    /* LAYOUT */

    const container =
        document.createElement("div");

    container.className =
        "container instructions-cta-inner";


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
        "Tarvitseeko lemmikkisi hoitoa?";


    heading.append(
        eyebrow,
        title
    );


    /* ACTIONS */

    const actions =
        document.createElement("div");

    actions.className =
        "instructions-cta-actions";


    const bookingButton =
        document.createElement("a");

    bookingButton.className =
        "button button-light";

    bookingButton.href =
        "#";

    bookingButton.textContent =
        "Varaa aika";


    const servicesButton =
        document.createElement("a");

    servicesButton.className =
        "button button-secondary";

    servicesButton.href =
        "../Services/services.html";

    servicesButton.textContent =
        "Palvelut & Hinnasto";


    actions.append(
        bookingButton,
        servicesButton
    );


    /* BUILD SECTION */

    container.append(
        heading,
        actions
    );

    section.appendChild(
        container
    );

    instructionsPage.appendChild(
        section
    );
};