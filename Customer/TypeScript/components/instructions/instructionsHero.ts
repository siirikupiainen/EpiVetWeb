/*
    INSTRUCTIONS HERO COMPONENT

    Luo Ohjeet-sivun hero-osion.
    Osio sisältää eyebrow-tekstin, pääotsikon
    ja lyhyen esittelytekstin.
*/


export const renderInstructionsHero = (): void => {
    const instructionsPage =
        document.getElementById("instructionsPage");

    if (!instructionsPage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "instructions-hero";


    /* OVERLAY */

    const overlay =
        document.createElement("div");

    overlay.className =
        "instructions-hero-overlay";


    /* CONTENT */

    const content =
        document.createElement("div");

    content.className =
        "container instructions-hero-content";


    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "Ohjeet";


    const title =
        document.createElement("h1");

    title.textContent =
        "Valmistaudu lemmikkisi käyntiin.";


    const text =
        document.createElement("p");

    text.className =
        "instructions-hero-text";

    text.textContent =
        "Täältä löydät ohjeita vastaanotolle, tutkimuksiin ja toimenpiteisiin valmistautumiseen sekä lemmikin kotihoitoon.";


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

    instructionsPage.appendChild(
        section
    );
};