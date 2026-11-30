/*
    STAFF CTA COMPONENT

    Luo Henkilökunta-sivun toimintakehotusosion.
    Osio sisältää otsikon sekä painikkeet
    ajanvaraukseen ja yhteystietosivulle.
*/


export const renderStaffCta = (): void => {
    const staffPage =
        document.getElementById("staffPage");

    if (!staffPage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "staff-cta";


    /* LAYOUT */

    const container =
        document.createElement("div");

    container.className =
        "container staff-cta-inner";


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
        "Tervetuloa vastaanotollemme.";


    heading.append(
        eyebrow,
        title
    );


    /* ACTIONS */

    const actions =
        document.createElement("div");

    actions.className =
        "staff-cta-actions";


    const bookingButton =
        document.createElement("a");

    bookingButton.className =
        "button button-light";

    bookingButton.href =
        "#";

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
        heading,
        actions
    );

    section.appendChild(
        container
    );

    staffPage.appendChild(
        section
    );
};