export const renderAboutHero = (): void => {
    const aboutPage =
        document.getElementById("aboutPage");

    if (!aboutPage) {
        return;
    }

    const section =
        document.createElement("section");

    section.className =
        "about-hero";

    const overlay =
        document.createElement("div");

    overlay.className =
        "about-hero-overlay";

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

    content.append(
        eyebrow,
        title,
        text
    );

    section.append(
        overlay,
        content
    );

    aboutPage.appendChild(section);
};