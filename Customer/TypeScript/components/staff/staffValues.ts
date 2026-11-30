interface StaffValue {
    number: string;
    title: string;
    description: string;
}

const staffValues: StaffValue[] = [
    {
        number: "01",
        title: "Ammattitaito",
        description:
            "Osaamista kehitetään jatkuvasti kouluttautumalla ja seuraamalla eläinlääketieteen kehitystä.",
    },
    {
        number: "02",
        title: "Eläinlähtöisyys",
        description:
            "Jokainen potilas kohdataan yksilönä ja eläimen tarpeet huomioiden.",
    },
    {
        number: "03",
        title: "Eettisyys",
        description:
            "Hoitopäätöksiä ohjaavat eläimen etu, lääketieteellinen laatu ja vastuullinen toiminta.",
    },
];

export const renderStaffValues = (): void => {
    const staffPage =
        document.getElementById("staffPage");

    if (!staffPage) {
        return;
    }

    const section =
        document.createElement("section");

    section.className =
        "staff-values-section";

    const container =
        document.createElement("div");

    container.className =
        "container";

    const header =
        document.createElement("div");

    header.className =
        "staff-values-header";

    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "Yhteinen toimintatapa";

    const title =
        document.createElement("h2");

    title.textContent =
        "Eläimen etu ohjaa tekemistämme.";

    header.append(
        eyebrow,
        title
    );

    const grid =
        document.createElement("div");

    grid.className =
        "staff-values-grid";

    staffValues.forEach((value) => {
        const card =
            document.createElement("article");

        card.className =
            "staff-value-card";

        const number =
            document.createElement("span");

        number.textContent =
            value.number;

        const cardTitle =
            document.createElement("h3");

        cardTitle.textContent =
            value.title;

        const description =
            document.createElement("p");

        description.textContent =
            value.description;

        card.append(
            number,
            cardTitle,
            description
        );

        grid.appendChild(card);
    });

    container.append(
        header,
        grid
    );

    section.appendChild(container);

    staffPage.appendChild(section);
};