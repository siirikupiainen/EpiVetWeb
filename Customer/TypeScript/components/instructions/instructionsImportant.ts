/*
    INSTRUCTIONS IMPORTANT COMPONENT

    Luo Ohjeet-sivun tärkeän huomio-osion.
    Osio muistuttaa, että eläinlääkärin antamat
    yksilölliset hoito-ohjeet ovat aina ensisijaisia.
*/


export const renderInstructionsImportant = (): void => {
    const instructionsPage =
        document.getElementById("instructionsPage");

    if (!instructionsPage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "instruction-important-section";


    /* LAYOUT */

    const container =
        document.createElement("div");

    container.className =
        "container instruction-important-grid";


    /* HEADING */

    const heading =
        document.createElement("div");


    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "Huomio";


    const title =
        document.createElement("h2");

    title.textContent =
        "Lemmikkisi omat hoito-ohjeet ovat aina ensisijaiset.";


    heading.append(
        eyebrow,
        title
    );


    /* TEXT */

    const content =
        document.createElement("div");


    const paragraph =
        document.createElement("p");

    paragraph.textContent =
        "Tällä sivulla olevat ohjeet ovat yleisiä. Jos eläinlääkäri on antanut lemmikillesi yksilölliset ohjeet, noudata niitä.";


    const contactButton =
        document.createElement("a");

    contactButton.className =
        "button button-light";

    contactButton.href =
        "../Contact/contact.html";

    contactButton.textContent =
        "Ota yhteyttä";


    content.append(
        paragraph,
        contactButton
    );


    /* BUILD SECTION */

    container.append(
        heading,
        content
    );

    section.appendChild(
        container
    );

    instructionsPage.appendChild(
        section
    );
};