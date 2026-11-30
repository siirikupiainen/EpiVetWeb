/*
    BOOKING SIDEBAR COMPONENT

    Luo ajanvaraussivun sivupalkin.
    Sivupalkki sisältää yhteystiedot,
    aukioloajat ja hammashoitoa koskevan huomautuksen.
*/


const createContactItem = (
    labelText: string,
    linkText: string,
    href: string
): HTMLDivElement => {
    const item =
        document.createElement("div");

    item.className =
        "booking-contact-item";


    const label =
        document.createElement("span");

    label.textContent =
        labelText;


    const link =
        document.createElement("a");

    link.href =
        href;

    link.textContent =
        linkText;


    item.append(
        label,
        link
    );


    return item;
};


const createHoursGroup = (
    labelText: string,
    daysText: string,
    hoursText: string
): HTMLDivElement => {
    const group =
        document.createElement("div");


    const label =
        document.createElement("span");

    label.textContent =
        labelText;


    const hours =
        document.createElement("strong");

    hours.append(
        document.createTextNode(
            daysText
        ),

        document.createElement("br"),

        document.createTextNode(
            hoursText
        )
    );


    group.append(
        label,
        hours
    );


    return group;
};


export const renderBookingSidebar = (): void => {
    const bookingGrid =
        document.getElementById(
            "bookingGrid"
        );

    if (!bookingGrid) {
        return;
    }


    /* SIDEBAR */

    const sidebar =
        document.createElement("aside");

    sidebar.className =
        "booking-sidebar";


    /* CONTACT CARD */

    const contactCard =
        document.createElement("div");

    contactCard.className =
        "booking-contact-card";


    const contactEyebrow =
        document.createElement("p");

    contactEyebrow.className =
        "eyebrow";

    contactEyebrow.textContent =
        "Tarvitsetko apua?";


    const contactTitle =
        document.createElement("h3");

    contactTitle.textContent =
        "Ota yhteyttä klinikalle.";


    const contactText =
        document.createElement("p");

    contactText.textContent =
        "Jos et tiedä millaisen ajan tarvitset, autamme sopivan ajan valinnassa.";


    const phone =
        createContactItem(
            "Puhelin",
            "050 4787 291",
            "tel:+358504787291"
        );


    const email =
        createContactItem(
            "Sähköposti",
            "toimisto@epivet.fi",
            "mailto:toimisto@epivet.fi"
        );


    contactCard.append(
        contactEyebrow,
        contactTitle,
        contactText,
        phone,
        email
    );


    /* HOURS CARD */

    const hoursCard =
        document.createElement("div");

    hoursCard.className =
        "booking-hours-card";


    const hoursEyebrow =
        document.createElement("p");

    hoursEyebrow.className =
        "eyebrow";

    hoursEyebrow.textContent =
        "Aukioloajat";


    const hoursTitle =
        document.createElement("h3");

    hoursTitle.textContent =
        "Klinikka palvelee";


    const hours =
        document.createElement("div");

    hours.className =
        "booking-hours";


    hours.append(
        createHoursGroup(
            "Parittomat viikot",
            "Ma, Ke, Pe",
            "9.15–14.00"
        ),

        createHoursGroup(
            "Parilliset viikot",
            "Ma–To",
            "9.15–14.00"
        )
    );


    hoursCard.append(
        hoursEyebrow,
        hoursTitle,
        hours
    );


    /* WARNING CARD */

    const warningCard =
        document.createElement("div");

    warningCard.className =
        "booking-warning-card";


    const warningTitle =
        document.createElement("h3");

    warningTitle.textContent =
        "Hammashoito";


    const warningText =
        document.createElement("p");

    warningText.textContent =
        "Jos epäilet, että lemmikkisi tarvitsee hampaanpoiston, ota ensin yhteyttä klinikalle tilanteen arvioimiseksi.";


    warningCard.append(
        warningTitle,
        warningText
    );


    /* BUILD SIDEBAR */

    sidebar.append(
        contactCard,
        hoursCard,
        warningCard
    );


    bookingGrid.appendChild(
        sidebar
    );
};