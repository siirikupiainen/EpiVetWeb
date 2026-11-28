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
        href: "#",
    },
    {
        label: "Reseptit",
        title: "Reseptipyyntö",
        description:
            "Uusintapyynnöt ja reseptiasiat kätevästi yhdestä paikasta.",
        href: "#",
    },
    {
        label: "Ohjeet",
        title: "Toimenpideohjeet",
        description:
            "Valmistautuminen vastaanotolle, hammashoitoon ja leikkaukseen.",
        href: "#",
    },
    {
        label: "Sijainti",
        title: "Yhteystiedot",
        description:
            "Löydät klinikan osoitteen, aukioloajat ja yhteystiedot täältä.",
        href: "../Contact/contact.html",
    },
];

export const renderQuickInfo = (): void => {
    const container =
        document.getElementById("quickInfo");

    if (!container) {
        return;
    }

    quickInfoItems.forEach((item) => {
        const card =
            document.createElement("a");

        card.className = "quick-card";
        card.href = item.href;

        const label =
            document.createElement("span");

        label.className = "quick-label";
        label.textContent = item.label;

        const title =
            document.createElement("h3");

        title.textContent = item.title;

        const description =
            document.createElement("p");

        description.textContent =
            item.description;

        card.append(
            label,
            title,
            description
        );

        container.appendChild(card);
    });
};