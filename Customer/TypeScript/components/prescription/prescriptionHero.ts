/*
    PRESCRIPTION HERO COMPONENT

    Luo reseptipyyntösivun hero-osion.
    Osio sisältää sivun pääotsikon ja
    lyhyen kuvauksen reseptipyynnöstä.
*/


export const renderPrescriptionHero = (): void => {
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
        "prescription-hero";


    /* OVERLAY */

    const overlay =
        document.createElement("div");

    overlay.className =
        "prescription-hero-overlay";


    /* CONTENT */

    const content =
        document.createElement("div");

    content.className =
        "container prescription-hero-content";


    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "Reseptipyyntö";


    const title =
        document.createElement("h1");

    title.textContent =
        "Pyydä resepti lemmikillesi.";


    const text =
        document.createElement("p");

    text.textContent =
        "Täytä alla oleva lomake huolellisesti. EpiVet käsittelee reseptipyynnön antamiesi tietojen perusteella.";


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


    prescriptionPage.appendChild(
        section
    );
};