/*
    BOOKING HERO COMPONENT

    Luo ajanvaraussivun hero-osion.
    Osio sisältää sivun pääotsikon ja
    lyhyen kuvauksen ajanvarauspyynnöstä.
*/


export const renderBookingHero = (): void => {
    const bookingPage =
        document.getElementById("bookingPage");

    if (!bookingPage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "booking-hero";


    /* OVERLAY */

    const overlay =
        document.createElement("div");

    overlay.className =
        "booking-hero-overlay";


    /* CONTENT */

    const content =
        document.createElement("div");

    content.className =
        "container booking-hero-content";


    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "Nettiajanvaraus";


    const title =
        document.createElement("h1");

    title.textContent =
        "Varaa aika lemmikillesi.";


    const text =
        document.createElement("p");

    text.textContent =
        "Lähetä ajanvarauspyyntö alla olevalla lomakkeella. Otamme yhteyttä ajan vahvistamiseksi.";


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

    bookingPage.appendChild(
        section
    );
};