export const renderAbout = (): void => {
    const homepage =
        document.getElementById("homepage");

    if (!homepage) {
        return;
    }

    const section =
        document.createElement("section");

    section.className =
        "section about-section";

    const container =
        document.createElement("div");

    container.className =
        "container about-grid";

    const intro =
        document.createElement("div");

    intro.className =
        "section-intro";

    const eyebrow =
        document.createElement("p");

    eyebrow.className = "eyebrow";

    eyebrow.textContent =
        "EpiVet";

    const title =
        document.createElement("h2");

    title.textContent =
        "Pieni klinikka. Henkilökohtaista hoitoa.";

    intro.append(
        eyebrow,
        title
    );


    const text =
        document.createElement("div");

    text.className =
        "about-text";

    const lead =
        document.createElement("p");

    lead.className = "lead";

    lead.textContent =
        "Meille jokainen potilas on yksilö.";

    const description =
        document.createElement("p");

    description.textContent =
        "EpiVetissä lemmikkisi kohdataan rauhallisesti ja ammattitaidolla. Olemme pieneläinkirurgiaan erikoistunut eläinlääkäriasema Espoon Kauklahdessa.";

    const link =
        document.createElement("a");

    link.className =
        "text-link";

    link.href = "#";

    link.textContent =
        "Lue lisää EpiVetistä →";

    text.append(
        lead,
        description,
        link
    );

    container.append(
        intro,
        text
    );

    section.appendChild(container);

    homepage.appendChild(section);
};