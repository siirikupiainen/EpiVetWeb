/*
    STAFF VALUES COMPONENT

    Luo Henkilökunta-sivun arvokortit.
    Korttien sisältö tulee staffValues-taulukosta,
    ja jokainen kortti esittelee yhden EpiVetin toimintaperiaatteen.
*/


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


const createStaffValueCard = (
    value: StaffValue
): HTMLElement => {
    const card =
        document.createElement("article");

    card.className =
        "staff-value-card";


    const number =
        document.createElement("span");

    number.textContent =
        value.number;


    const title =
        document.createElement("h3");

    title.textContent =
        value.title;


    const description =
        document.createElement("p");

    description.textContent =
        value.description;


    card.append(
        number,
        title,
        description
    );

    return card;
};


export const renderStaffValues = (): void => {
    const staffPage =
        document.getElementById("staffPage");

    if (!staffPage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "staff-values-section";


    /* LAYOUT */

    const container =
        document.createElement("div");

    container.className =
        "container";


    /* SECTION HEADER */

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


    /* VALUES GRID */

    const grid =
        document.createElement("div");

    grid.className =
        "staff-values-grid";

    staffValues.forEach((value) => {
        grid.appendChild(
            createStaffValueCard(value)
        );
    });


    /* BUILD SECTION */

    container.append(
        header,
        grid
    );

    section.appendChild(
        container
    );

    staffPage.appendChild(
        section
    );
};