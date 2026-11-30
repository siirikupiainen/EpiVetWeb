/*
    INSTRUCTIONS INTRO COMPONENT

    Luo Ohjeet-sivun esittelyosion.
    Osio muistuttaa valmistautumisohjeiden tarkistamisesta
    ja sisältää linkin yhteystietoihin.
*/


export const renderInstructionsIntro = (): void => {
    const instructionsPage =
        document.getElementById("instructionsPage");

    if (!instructionsPage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "section instructions-intro-section";


    /* LAYOUT */

    const container =
        document.createElement("div");

    container.className =
        "container instructions-intro-grid";


    /* HEADING */

    const heading =
        document.createElement("div");


    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "Ennen vastaanottoa";


    const title =
        document.createElement("h2");

    title.textContent =
        "Tarkista ohjeet ennen klinikalle saapumista.";


    heading.append(
        eyebrow,
        title
    );


    /* TEXT */

    const text =
        document.createElement("div");

    text.className =
        "instructions-intro-text";


    const lead =
        document.createElement("p");

    lead.className =
        "lead";

    lead.textContent =
        "Eri tutkimukset ja toimenpiteet voivat vaatia erilaista valmistautumista.";


    const paragraph =
        document.createElement("p");

    paragraph.textContent =
        "Valitse alta lemmikkisi käyntiä koskeva ohje. Jos olet epävarma siitä, miten käyntiin tulee valmistautua, ota yhteyttä klinikalle ennen vastaanottoa.";


    const contactLink =
        document.createElement("a");

    contactLink.className =
        "text-link";

    contactLink.href =
        "../Contact/contact.html";

    contactLink.textContent =
        "Yhteystiedot →";


    text.append(
        lead,
        paragraph,
        contactLink
    );


    /* BUILD SECTION */

    container.append(
        heading,
        text
    );

    section.appendChild(
        container
    );

    instructionsPage.appendChild(
        section
    );
};