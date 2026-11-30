/*
    CONTACT CTA COMPONENT

    Luo Yhteystiedot-sivun toimintakehotusosion.
    Osio sisältää otsikon, lyhyen ohjetekstin
    sekä painikkeet soittamiseen ja ajanvaraukseen.
*/


export const renderContactCta = (): void => {
    const contactPage =
        document.getElementById("contactPage");

    if (!contactPage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "contact-cta";


    /* LAYOUT */

    const container =
        document.createElement("div");

    container.className =
        "container contact-cta-inner";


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
        "Etkö ole varma, millaisen ajan lemmikkisi tarvitsee?";


    const text =
        document.createElement("p");

    text.textContent =
        "Ota yhteyttä, niin autamme sopivan ajan ja palvelun valinnassa.";


    content.append(
        eyebrow,
        title,
        text
    );


    /* ACTIONS */

    const actions =
        document.createElement("div");

    actions.className =
        "contact-cta-actions";


    const callButton =
        document.createElement("a");

    callButton.className =
        "button button-light";

    callButton.href =
        "tel:+358504787291";

    callButton.textContent =
        "Soita 050 4787 291";


    const bookingButton =
        document.createElement("a");

    bookingButton.className =
        "button button-secondary";

    bookingButton.href =
        "#";

    bookingButton.textContent =
        "Varaa aika";


    actions.append(
        callButton,
        bookingButton
    );


    /* BUILD SECTION */

    container.append(
        content,
        actions
    );

    section.appendChild(
        container
    );

    contactPage.appendChild(
        section
    );
};