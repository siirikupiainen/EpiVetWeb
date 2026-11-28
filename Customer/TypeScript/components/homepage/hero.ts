export const renderHero = (): void => {
    const homepage =
        document.getElementById("homepage");

    if (!homepage) {
        return;
    }

    const section =
        document.createElement("section");

    section.className = "hero";

    const overlay =
        document.createElement("div");

    overlay.className = "hero-overlay";

    const content =
        document.createElement("div");

    content.className =
        "container hero-content";

    const eyebrow =
        document.createElement("p");

    eyebrow.className = "eyebrow";

    eyebrow.textContent =
        "Eläinlääkäriklinikka EpiVet";

    const title =
        document.createElement("h1");

    title.textContent =
        "Ammattitaitoista hoitoa lemmikkisi parhaaksi.";

    const text =
        document.createElement("p");

    text.className = "hero-text";

    text.textContent =
        "Yksilöllistä, turvallista ja asiantuntevaa eläinlääkärinhoitoa. Klinikaltamme saat huippuhoitoa lemmikillesi kohtuuhintaan!";

    const buttons =
        document.createElement("div");

    buttons.className =
        "hero-buttons";

    const bookingButton =
        document.createElement("a");

    bookingButton.className =
        "button button-primary";

    bookingButton.href = "#";

    bookingButton.textContent =
        "Varaa aika";

    const servicesButton =
        document.createElement("a");

    servicesButton.className =
        "button button-secondary";

    servicesButton.href =
        "../Services/services.html";

    servicesButton.textContent =
        "Tutustu palveluihin";

    buttons.append(
        bookingButton,
        servicesButton
    );

    const meta =
        document.createElement("div");

    meta.className = "hero-meta";


    // Tänään

    const openingItem =
        document.createElement("div");

    openingItem.className =
        "hero-meta-item";

    const openingLabel =
        document.createElement("span");

    openingLabel.textContent =
        "Tänään";

    const openingValue =
        document.createElement("strong");

    openingValue.id =
        "todayOpeningHours";

    openingValue.textContent =
        "Tarkistetaan aukioloaikaa...";

    openingItem.append(
        openingLabel,
        openingValue
    );


    // Puhelin

    const phoneItem =
        document.createElement("div");

    phoneItem.className =
        "hero-meta-item";

    const phoneLabel =
        document.createElement("span");

    phoneLabel.textContent =
        "Puhelin";

    const phoneValue =
        document.createElement("strong");

    phoneValue.textContent =
        "050 4787 291";

    phoneItem.append(
        phoneLabel,
        phoneValue
    );


    // Sähköposti

    const emailItem =
        document.createElement("div");

    emailItem.className =
        "hero-meta-item";

    const emailLabel =
        document.createElement("span");

    emailLabel.textContent =
        "Sähköposti";

    const emailValue =
        document.createElement("strong");

    emailValue.textContent =
        "toimisto@epivet.fi";

    emailItem.append(
        emailLabel,
        emailValue
    );

    meta.append(
        openingItem,
        phoneItem,
        emailItem
    );

    content.append(
        eyebrow,
        title,
        text,
        buttons,
        meta
    );

    section.append(
        overlay,
        content
    );

    homepage.appendChild(section);
};