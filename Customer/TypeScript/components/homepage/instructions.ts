export const renderInstructions = (): void => {
    const homepage =
        document.getElementById("homepage");

    if (!homepage) {
        return;
    }

    const section =
        document.createElement("section");

    section.className =
        "section instructions-section";

    const container =
        document.createElement("div");

    container.className =
        "container instructions-grid";

    const heading =
        document.createElement("div");

    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "Ohjeet";

    const title =
        document.createElement("h2");

    title.textContent =
        "Tulossa toimenpiteeseen?";

    heading.append(
        eyebrow,
        title
    );

    const text =
        document.createElement("div");

    text.className =
        "instructions-text";

    const description =
        document.createElement("p");

    description.textContent =
        "Katso valmistautumisohjeet ennen leikkausta tai muuta toimenpidettä.";

    const button =
        document.createElement("a");

    button.className =
        "button button-light";

    button.href = "#";

    button.textContent =
        "Katso ohjeet";

    text.append(
        description,
        button
    );

    container.append(
        heading,
        text
    );

    section.appendChild(container);

    homepage.appendChild(section);
};