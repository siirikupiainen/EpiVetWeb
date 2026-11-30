/*
    CONTACT INFO COMPONENT

    Luo Yhteystiedot-sivun yhteystietokortit.
    Kortit sisältävät osoitteen, puhelinnumeron,
    sähköpostin ja ajanvarauksen.
*/


interface ContactInfoItem {
    number: string;
    title: string;
    text: string;
    linkText: string;
    href: string;
    external?: boolean;
}


const contactInfoItems: ContactInfoItem[] = [
    {
        number: "01",
        title: "Osoite",
        text: "Tegelhagen 2\n02780 Espoo",
        linkText: "Avaa kartalla →",
        href:
            "https://www.google.com/maps/search/?api=1&query=Tegelhagen+2+02780+Espoo",
        external: true,
    },
    {
        number: "02",
        title: "Puhelin",
        text: "050 4787 291",
        linkText: "Soita meille →",
        href: "tel:+358504787291",
    },
    {
        number: "03",
        title: "Sähköposti",
        text: "toimisto@epivet.fi",
        linkText: "Lähetä sähköpostia →",
        href: "mailto:toimisto@epivet.fi",
    },
    {
        number: "04",
        title: "Ajanvaraus",
        text: "Varaa aika lemmikillesi nettiajanvarauksen kautta.",
        linkText: "Varaa aika →",
        href: "#",
    },
];


const createContactInfoCard = (
    item: ContactInfoItem
): HTMLDivElement => {
    const card =
        document.createElement("div");

    card.className =
        "contact-info-card";


    const number =
        document.createElement("span");

    number.className =
        "contact-card-number";

    number.textContent =
        item.number;


    const title =
        document.createElement("h3");

    title.textContent =
        item.title;


    const text =
        document.createElement("p");

    text.textContent =
        item.text;


    const link =
        document.createElement("a");

    link.className =
        "contact-link";

    link.href =
        item.href;

    link.textContent =
        item.linkText;


    if (item.external) {
        link.target =
            "_blank";

        link.rel =
            "noopener noreferrer";
    }


    card.append(
        number,
        title,
        text,
        link
    );


    return card;
};


export const renderContactInfo = (): void => {
    const contactPage =
        document.getElementById("contactPage");

    if (!contactPage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "section contact-info-section";


    /* LAYOUT */

    const container =
        document.createElement("div");

    container.className =
        "container";


    /* HEADING */

    const heading =
        document.createElement("div");

    heading.className =
        "contact-info-heading";


    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "Ota yhteyttä";


    const title =
        document.createElement("h2");

    title.textContent =
        "Näin tavoitat meidät.";


    heading.append(
        eyebrow,
        title
    );


    /* CARDS */

    const cards =
        document.createElement("div");

    cards.className =
        "contact-cards";


    contactInfoItems.forEach((item) => {
        cards.appendChild(
            createContactInfoCard(item)
        );
    });


    /* BUILD SECTION */

    container.append(
        heading,
        cards
    );

    section.appendChild(
        container
    );

    contactPage.appendChild(
        section
    );
};