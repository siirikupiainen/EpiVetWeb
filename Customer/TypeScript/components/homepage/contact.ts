/*
    HOMEPAGE CONTACT COMPONENT

    Luo etusivun yhteystieto-osion.
    Osio sisältää klinikan yhteystiedot, aukioloajat,
    ajanvarauspainikkeen ja Google Maps -kartan.
*/


interface ContactItem {
    label: string;
    value: string;
}


const contactItems: ContactItem[] = [
    {
        label: "Osoite",
        value: "Tegelhagen 2\n02780 Espoo",
    },
    {
        label: "Aukioloajat",
        value:
            "Parittomilla viikoilla\nMa, Ke, Pe 9.15–14.00\n\nParillisilla viikoilla\nMa–To 9.15–14.00",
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


const createContactBlock = (
    item: ContactItem
): HTMLDivElement => {
    const block =
        document.createElement("div");

    block.className =
        "contact-block";


    const label =
        document.createElement("span");

    label.textContent =
        item.label;


    const value =
        document.createElement("strong");

    value.textContent =
        item.value;


    block.append(
        label,
        value
    );

    return block;
};


export const renderContact = (): void => {
    const homepage =
        document.getElementById("homepage");

    if (!homepage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "section contact-section";


    /* LAYOUT */

    const container =
        document.createElement("div");

    container.className =
        "container contact-grid";


    /* CONTACT CARD */

    const card =
        document.createElement("div");

    card.className =
        "contact-card";


    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "Yhteystiedot";


    const title =
        document.createElement("h2");

    title.textContent =
        "Tervetuloa EpiVetiin.";


    card.append(
        eyebrow,
        title
    );


    /* CONTACT DETAILS */

    contactItems.forEach((item) => {
        card.appendChild(
            createContactBlock(item)
        );
    });


    /* BOOKING BUTTON */

    const bookingButton =
        document.createElement("a");

    bookingButton.className =
        "button button-primary";

    bookingButton.href =
        "#";

    bookingButton.textContent =
        "Varaa aika";


    card.appendChild(
        bookingButton
    );


    /* MAP */

    const mapBox =
        document.createElement("div");

    mapBox.className =
        "map-box";


    const map =
        document.createElement("iframe");

    map.src =
        "https://www.google.com/maps?q=Tegelhagen%202,%2002780%20Espoo&output=embed";

    map.title =
        "EpiVet kartalla";

    map.loading =
        "lazy";

    map.referrerPolicy =
        "no-referrer-when-downgrade";

    map.allowFullscreen =
        true;


    mapBox.appendChild(
        map
    );


    /* BUILD SECTION */

    container.append(
        card,
        mapBox
    );

    section.appendChild(
        container
    );

    homepage.appendChild(
        section
    );
};