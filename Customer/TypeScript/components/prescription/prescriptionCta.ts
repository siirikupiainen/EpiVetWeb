/*
    PRESCRIPTION CTA COMPONENT

    Luo reseptipyyntösivun toimintakehotusosion.
    Osio ohjaa asiakkaan ajanvaraukseen
    tai klinikan yhteystietoihin.
*/


export const renderPrescriptionCta = (): void => {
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
        "prescription-cta";


    /* LAYOUT */

    const container =
        document.createElement("div");

    container.className =
        "container prescription-cta-inner";


    /* CONTENT */

    const content =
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
        "Tarvitseeko lemmikkisi vastaanottoajan?";


    content.append(
        eyebrow,
        title
    );


    /* ACTIONS */

    const actions =
        document.createElement("div");

    actions.className =
        "prescription-cta-actions";


    const bookingButton =
        document.createElement("a");

    bookingButton.className =
        "button button-light";

    bookingButton.href =
        "../Booking/booking.html";

    bookingButton.textContent =
        "Varaa aika";


    const contactButton =
        document.createElement("a");

    contactButton.className =
        "button button-secondary";

    contactButton.href =
        "../Contact/contact.html";

    contactButton.textContent =
        "Yhteystiedot";


    actions.append(
        bookingButton,
        contactButton
    );


    /* BUILD SECTION */

    container.append(
        content,
        actions
    );


    section.appendChild(
        container
    );


    prescriptionPage.appendChild(
        section
    );
};