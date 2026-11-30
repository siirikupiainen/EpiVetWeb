/*
    CONTACT HERO COMPONENT

    Luo Yhteystiedot-sivun hero-osion.
    Osio sisältää eyebrow-tekstin, pääotsikon
    ja lyhyen esittelytekstin.
*/


export const renderContactHero = (): void => {
    const contactPage =
        document.getElementById("contactPage");

    if (!contactPage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "contact-hero";


    /* OVERLAY */

    const overlay =
        document.createElement("div");

    overlay.className =
        "contact-hero-overlay";


    /* CONTENT */

    const content =
        document.createElement("div");

    content.className =
        "container contact-hero-content";


    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "Yhteystiedot";


    const title =
        document.createElement("h1");

    title.textContent =
        "Tervetuloa EpiVetiin.";


    const text =
        document.createElement("p");

    text.className =
        "contact-hero-text";

    text.textContent =
        "Eläinlääkäriasemamme sijaitsee Espoon Kauklahdessa. Ota yhteyttä tai varaa aika lemmikillesi.";


    /* BUILD HERO */

    content.append(
        eyebrow,
        title,
        text
    );

    section.append(
        overlay,
        content
    );

    contactPage.appendChild(
        section
    );
};