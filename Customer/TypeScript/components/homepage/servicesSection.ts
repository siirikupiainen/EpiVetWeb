/*
    SERVICES SECTION COMPONENT

    Luo etusivun Palvelut-osion rakenteen.
    Osio sisältää otsikon, linkin Palvelut & Hinnasto -sivulle
    sekä paikan serviceList.ts-komponentin palveluriveille.
*/


export const renderServicesSection = (): void => {
    const homepage =
        document.getElementById("homepage");

    if (!homepage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "section services-section";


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
        "Palvelumme";


    const title =
        document.createElement("h2");

    title.textContent =
        "Eläinlääkäripalvelut saman katon alta.";


    heading.append(
        eyebrow,
        title
    );


    const link =
        document.createElement("a");

    link.className =
        "text-link";

    link.href =
        "../Services/services.html";

    link.textContent =
        "Palvelut & Hinnasto →";


    header.append(
        heading,
        link
    );


    /* SERVICE LIST CONTAINER */

    const serviceList =
        document.createElement("div");

    serviceList.id =
        "serviceList";

    serviceList.className =
        "service-list";


    /* BUILD SECTION */

    container.append(
        header,
        serviceList
    );

    section.appendChild(
        container
    );

    homepage.appendChild(
        section
    );
};