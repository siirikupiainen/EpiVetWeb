export const renderStaffHero = (): void => {
    const staffPage =
        document.getElementById("staffPage");

    if (!staffPage) {
        return;
    }

    const section =
        document.createElement("section");

    section.className =
        "staff-hero";

    const overlay =
        document.createElement("div");

    overlay.className =
        "staff-hero-overlay";

    const content =
        document.createElement("div");

    content.className =
        "container staff-hero-content";

    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "Henkilökunta";

    const title =
        document.createElement("h1");

    title.textContent =
        "Ammattitaitoa ja henkilökohtaista hoitoa.";

    const text =
        document.createElement("p");

    text.textContent =
        "EpiVetissä tiedät, kuka lemmikkiäsi hoitaa. Tutustu klinikkamme ammattilaisiin.";

    content.append(
        eyebrow,
        title,
        text
    );

    section.append(
        overlay,
        content
    );

    staffPage.appendChild(section);
};