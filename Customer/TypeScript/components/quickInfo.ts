/*
    QUICK INFO COMPONENT

    Luo etusivun pikainfo-kortit.
    Korttien sisältö tulee quickInfoItems-taulukosta,
    ja jokainen kortti toimii linkkinä omaan toimintoonsa.
*/


interface QuickInfoItem {
    label: string;
    title: string;
    description: string;
    href: string;
}


const quickInfoItems: QuickInfoItem[] = [
    {
        label: "Ajanvaraus",
        title: "Varaa aika",
        description:
            "Siirry ajanvaraukseen tai ota yhteyttä puhelimitse.",
        href: "../Booking/booking.html",
    },
    {
        label: "Reseptit",
        title: "Reseptipyyntö",
        description:
            "Uusintapyynnöt ja reseptiasiat kätevästi yhdestä paikasta.",
        href: "../Prescription/prescription.html",
    },
    {
        label: "Ohjeet",
        title: "Toimenpideohjeet",
        description:
            "Valmistautuminen vastaanotolle, hammashoitoon ja leikkaukseen.",
        href: "../Instructions/instructions.html",
    },
    {
        label: "Sijainti",
        title: "Yhteystiedot",
        description:
            "Löydät klinikan osoitteen, aukioloajat ja yhteystiedot täältä.",
        href: "../Contact/contact.html",
    },
];


const createQuickInfoCard = (
    item: QuickInfoItem
): HTMLAnchorElement => {
    const card =
        document.createElement("a");

    card.className =
        "quick-card";

    card.href =
        item.href;


    const label =
        document.createElement("span");

    label.className =
        "quick-label";

    label.textContent =
        item.label;


    const title =
        document.createElement("h3");

    title.textContent =
        item.title;


    const description =
        document.createElement("p");

    description.textContent =
        item.description;


    card.append(
        label,
        title,
        description
    );


    return card;
};


export const renderQuickInfo = (): void => {
    const container =
        document.getElementById("quickInfo");

    if (!container) {
        return;
    }


    quickInfoItems.forEach((item) => {
        container.appendChild(
            createQuickInfoCard(item)
        );
    });
};