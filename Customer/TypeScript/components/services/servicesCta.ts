/*
    SERVICES CTA COMPONENT

    Luo Palvelut & Hinnasto -sivun toimintakehotusosion.
    Osio sisältää otsikon sekä painikkeet
    yhteystietoihin ja ajanvaraukseen.
*/


export const renderServicesCta = (): void => {
    const servicesPage =
        document.getElementById("servicesPage");

    if (!servicesPage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "services-cta";


    /* LAYOUT */

    const container =
        document.createElement("div");

    container.className =
        "container services-cta-inner";


    /* HEADING */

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
        "Tarvitsetko apua oikean palvelun valintaan?";


    heading.append(
        eyebrow,
        title
    );


    /* ACTIONS */

    const actions =
        document.createElement("div");

    actions.className =
        "services-cta-actions";


    const contactButton =
        document.createElement("a");

    contactButton.className =
        "button button-light";

    contactButton.href =
        "../Contact/contact.html";

    contactButton.textContent =
        "Ota yhteyttä";


    const bookingButton =
        document.createElement("a");

    bookingButton.className =
        "button button-secondary";

    bookingButton.href =
        "#";

    bookingButton.textContent =
        "Varaa aika";


    actions.append(
        contactButton,
        bookingButton
    );


    /* BUILD SECTION */

    container.append(
        heading,
        actions
    );

    section.appendChild(
        container
    );

    servicesPage.appendChild(
        section
    );
};