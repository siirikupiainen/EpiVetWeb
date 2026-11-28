export const renderStaffSection = (): void => {
    const homepage =
        document.getElementById("homepage");

    if (!homepage) {
        return;
    }

    const section =
        document.createElement("section");

    section.className =
        "section staff-section";

    const container =
        document.createElement("div");

    container.className =
        "container";

    const header =
        document.createElement("div");

    header.className =
        "section-header";

    const heading =
        document.createElement("div");

    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "Henkilökunta";

    const title =
        document.createElement("h2");

    title.textContent =
        "Tiedät kuka lemmikkiäsi hoitaa.";

    heading.append(
        eyebrow,
        title
    );

    const link =
        document.createElement("a");

    link.className =
        "text-link";

    link.href =
        "../Staff/staff.html";

    link.textContent =
        "Tutustu henkilökuntaan →";

    header.append(
        heading,
        link
    );

    const grid =
        document.createElement("div");

    grid.id = "staffGrid";

    grid.className =
        "staff-grid";

    container.append(
        header,
        grid
    );

    section.appendChild(container);

    homepage.appendChild(section);
};