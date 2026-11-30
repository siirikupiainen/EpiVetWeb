/*
    QUICK INFO SECTION COMPONENT

    Luo etusivun pikainfo-osion rakenteen.
    Varsinaiset pikainfo-kortit lisätään erikseen
    quickInfo.ts-komponentista.
*/


export const renderQuickInfoSection = (): void => {
    const homepage =
        document.getElementById("homepage");

    if (!homepage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "quick-info";


    /* GRID */

    const grid =
        document.createElement("div");

    grid.id =
        "quickInfo";

    grid.className =
        "container quick-info-grid";


    /* BUILD SECTION */

    section.appendChild(
        grid
    );

    homepage.appendChild(
        section
    );
};