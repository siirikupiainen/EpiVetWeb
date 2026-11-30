/*
    ABOUT HERO COMPONENT

    Luo Meistä-sivun hero-osion.
    Osio sisältää eyebrow-tekstin, pääotsikon
    ja lyhyen esittelytekstin.
*/


export const renderAboutHero = (): void => {
    const aboutPage =
        document.getElementById("aboutPage");

    if (!aboutPage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "about-hero";


    /* OVERLAY */

    const overlay =
        document.createElement("div");

    overlay.className =
        "about-hero-overlay";


    /* CONTENT */

    const content =
        document.createElement("div");

    content.className =
        "container about-hero-content";


    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "Meistä";


    const title =
        document.createElement("h1");

    title.textContent =
        "Pieni klinikka. Vahva ammattitaito.";


    const text =
        document.createElement("p");

    text.className =
        "about-hero-text";

    text.textContent =
        "Pieneläinkirurgiaan erikoistunut eläinlääkäriasema Espoon Kauklahdessa.";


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

    aboutPage.appendChild(
        section
    );
};