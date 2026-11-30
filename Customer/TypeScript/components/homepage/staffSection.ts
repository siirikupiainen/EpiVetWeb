/*
    STAFF SECTION COMPONENT

    Luo etusivun Henkilökunta-osion rakenteen.
    Osio sisältää otsikon, linkin Henkilökunta-sivulle
    sekä paikan staffCards.ts-komponentin henkilökuntakorteille.
*/


export const renderStaffSection = (): void => {
    const homepage =
        document.getElementById("homepage");

    if (!homepage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "section staff-section";


    /* LAYOUT */

    const container =
        document.createElement("div");

    container.className =
        "container";


    /* SECTION HEADER */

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


    /* STAFF GRID */

    const grid =
        document.createElement("div");

    grid.id =
        "staffGrid";

    grid.className =
        "staff-grid";


    /* BUILD SECTION */

    container.append(
        header,
        grid
    );

    section.appendChild(
        container
    );

    homepage.appendChild(
        section
    );
};