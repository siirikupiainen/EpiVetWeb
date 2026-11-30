/*
    HOMEPAGE HERO COMPONENT

    Luo etusivun hero-osion.
    Osio sisältää otsikon, esittelytekstin,
    toimintapainikkeet sekä aukiolo-, puhelin-
    ja sähköpostitiedot.
*/


interface HeroMetaItem {
    label: string;
    value: string;
    id?: string;
}


const createHeroMetaItem = (
    item: HeroMetaItem
): HTMLDivElement => {
    const metaItem =
        document.createElement("div");

    metaItem.className =
        "hero-meta-item";


    const label =
        document.createElement("span");

    label.textContent =
        item.label;


    const value =
        document.createElement("strong");

    value.textContent =
        item.value;

    if (item.id) {
        value.id =
            item.id;
    }


    metaItem.append(
        label,
        value
    );

    return metaItem;
};


export const renderHero = (): void => {
    const homepage =
        document.getElementById("homepage");

    if (!homepage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "hero";


    /* OVERLAY */

    const overlay =
        document.createElement("div");

    overlay.className =
        "hero-overlay";


    /* CONTENT */

    const content =
        document.createElement("div");

    content.className =
        "container hero-content";


    /* EYEBROW */

    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "Eläinlääkäriklinikka EpiVet";


    /* TITLE */

    const title =
        document.createElement("h1");

    const titleLine1 =
        document.createElement("span");

    titleLine1.textContent =
        "Ammattitaitoista";

    const titleLine2 =
        document.createElement("span");

    titleLine2.textContent =
        "hoitoa lemmikkisi";

    const titleLine3 =
        document.createElement("span");

    titleLine3.textContent =
        "parhaaksi.";

    title.append(
        titleLine1,
        titleLine2,
        titleLine3
    );


    /* TEXT */

    const text =
        document.createElement("p");

    text.className =
        "hero-text";

    const textLine1 =
        document.createElement("span");

    textLine1.textContent =
        "Yksilöllistä, turvallista ja asiantuntevaa eläinlääkärinhoitoa.";

    const textLine2 =
        document.createElement("span");

    textLine2.textContent =
        "Klinikaltamme saat huippuhoitoa lemmikillesi kohtuuhintaan!";

    text.append(
        textLine1,
        textLine2
    );


    /* BUTTONS */

    const buttons =
        document.createElement("div");

    buttons.className =
        "hero-buttons";

    const bookingButton =
        document.createElement("a");

    bookingButton.className =
        "button button-primary";

    bookingButton.href =
        "../Booking/booking.html";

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


    /* META INFORMATION */

    const meta =
        document.createElement("div");

    meta.className =
        "hero-meta";

    const metaItems: HeroMetaItem[] = [
        {
            label: "Tänään",
            value: "Tarkistetaan aukioloaikaa...",
            id: "todayOpeningHours",
        },
        {
            label: "Puhelin",
            value: "050 4787 291",
        },
        {
            label: "Sähköposti",
            value: "toimisto@epivet.fi",
        },
    ];

    metaItems.forEach((item) => {
        meta.appendChild(
            createHeroMetaItem(item)
        );
    });


    /* BUILD HERO */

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

    homepage.appendChild(
        section
    );
};