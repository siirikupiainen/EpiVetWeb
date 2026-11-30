/*
    PRESCRIPTION SIDEBAR COMPONENT

    Luo reseptipyyntösivun sivupalkin.
    Sivupalkki sisältää ohjeen tietojen tarkistamiseen
    sekä klinikan yhteystiedot.
*/


const createContactItem = (
    labelText: string,
    linkText: string,
    href: string
): HTMLDivElement => {
    const item =
        document.createElement("div");

    item.className =
        "prescription-contact-item";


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


export const renderPrescriptionSidebar = (): void => {
    const prescriptionGrid =
        document.getElementById(
            "prescriptionGrid"
        );

    if (!prescriptionGrid) {
        return;
    }


    /* SIDEBAR */

    const sidebar =
        document.createElement("aside");

    sidebar.className =
        "prescription-sidebar";


    /* INFO CARD */

    const infoCard =
        document.createElement("div");

    infoCard.className =
        "prescription-info-card";


    const infoEyebrow =
        document.createElement("p");

    infoEyebrow.className =
        "eyebrow";

    infoEyebrow.textContent =
        "Huomio";


    const infoTitle =
        document.createElement("h3");

    infoTitle.textContent =
        "Täytä tiedot huolellisesti.";


    const infoText =
        document.createElement("p");

    infoText.textContent =
        "Erityisesti apteekin nimi, lääkkeen tiedot ja lemmikin tiedot kannattaa tarkistaa ennen reseptipyynnön lähettämistä.";


    infoCard.append(
        infoEyebrow,
        infoTitle,
        infoText
    );


    /* CONTACT CARD */

    const contactCard =
        document.createElement("div");

    contactCard.className =
        "prescription-contact-card";


    const contactEyebrow =
        document.createElement("p");

    contactEyebrow.className =
        "eyebrow";

    contactEyebrow.textContent =
        "Kysyttävää?";


    const contactTitle =
        document.createElement("h3");

    contactTitle.textContent =
        "Ota yhteyttä klinikalle.";


    const contactText =
        document.createElement("p");

    contactText.textContent =
        "Jos olet epävarma reseptipyynnöstä tai lääkkeestä, voit olla yhteydessä EpiVetiin.";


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


    /* BUILD SIDEBAR */

    sidebar.append(
        infoCard,
        contactCard
    );


    prescriptionGrid.appendChild(
        sidebar
    );
};