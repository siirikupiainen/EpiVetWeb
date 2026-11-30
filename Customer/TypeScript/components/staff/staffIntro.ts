/*
    STAFF INTRO COMPONENT

    Luo Henkilökunta-sivun esittelyosion.
    Osio sisältää otsikon sekä tekstiosuuden,
    jossa kerrotaan klinikan toimintatavasta ja tiimistä.
*/


export const renderStaffIntro = (): void => {
    const staffPage =
        document.getElementById("staffPage");

    if (!staffPage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "section staff-intro-section";


    /* LAYOUT */

    const container =
        document.createElement("div");

    container.className =
        "container staff-intro-grid";


    /* HEADING */

    const heading =
        document.createElement("div");


    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "EpiVet";


    const title =
        document.createElement("h2");

    title.textContent =
        "Pieni klinikka. Tiivis tiimi.";


    heading.append(
        eyebrow,
        title
    );


    /* TEXT */

    const text =
        document.createElement("div");

    text.className =
        "staff-intro-text";


    const lead =
        document.createElement("p");

    lead.className =
        "lead";

    lead.textContent =
        "Meille eläimen hyvinvointi tulee aina ensin.";


    const paragraph1 =
        document.createElement("p");

    paragraph1.textContent =
        "EpiVet on perustettu halusta tarjota eläinlääkäripalveluita itsenäisesti, ammattitaitoisesti ja eläimen yksilölliset tarpeet huomioiden.";


    const paragraph2 =
        document.createElement("p");

    paragraph2.textContent =
        "Klinikan perustajat Erno ja Venla Miettinen työskentelevät yhdessä sekä klinikalla että sen kehittämisen parissa.";


    text.append(
        lead,
        paragraph1,
        paragraph2
    );


    /* BUILD SECTION */

    container.append(
        heading,
        text
    );

    section.appendChild(
        container
    );

    staffPage.appendChild(
        section
    );
};