export const renderQuickInfoSection = (): void => {
    const homepage =
        document.getElementById("homepage");

    if (!homepage) {
        return;
    }

    const section =
        document.createElement("section");

    section.className =
        "quick-info";

    const grid =
        document.createElement("div");

    grid.id = "quickInfo";

    grid.className =
        "container quick-info-grid";

    section.appendChild(grid);

    homepage.appendChild(section);
};