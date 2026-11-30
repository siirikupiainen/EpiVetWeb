/*
    SERVICE LIST COMPONENT

    Luo etusivun palvelulistan.
    Palveluiden sisältö tulee services-taulukosta,
    ja jokainen palvelurivi toimii linkkinä Palvelut & Hinnasto -sivulle.
*/


interface ServiceItem {
    number: string;
    title: string;
    description: string;
    href: string;
}


const services: ServiceItem[] = [
    {
        number: "01",
        title: "Yleiseläinlääkäripalvelut",
        description:
            "Terveystarkastukset, rokotukset ja tavallisimmat vastaanottokäynnit.",
        href: "../Services/services.html",
    },
    {
        number: "02",
        title: "Hammashoito",
        description:
            "Suun tutkimukset, hammaskiven poisto ja muut hammashoidot.",
        href: "../Services/services.html",
    },
    {
        number: "03",
        title: "Kirurgia",
        description:
            "Leikkaukset, toimenpiteet ja huolellinen jälkihoito.",
        href: "../Services/services.html",
    },
    {
        number: "04",
        title: "Diagnostiikka",
        description:
            "Laboratoriotutkimukset, kuvantaminen ja muut tutkimukset.",
        href: "../Services/services.html",
    },
];


const createServiceRow = (
    service: ServiceItem
): HTMLAnchorElement => {
    const row =
        document.createElement("a");

    row.className =
        "service-row";

    row.href =
        service.href;


    const number =
        document.createElement("span");

    number.className =
        "service-number";

    number.textContent =
        service.number;


    const content =
        document.createElement("div");

    content.className =
        "service-content";


    const title =
        document.createElement("h3");

    title.textContent =
        service.title;


    const description =
        document.createElement("p");

    description.textContent =
        service.description;

    content.append(
        title,
        description
    );


    const arrow =
        document.createElement("span");

    arrow.className =
        "service-arrow";

    arrow.textContent =
        "→";


    row.append(
        number,
        content,
        arrow
    );

    return row;
};


export const renderServiceList = (): void => {
    const container =
        document.getElementById("serviceList");

    if (!container) {
        return;
    }

    services.forEach((service) => {
        container.appendChild(
            createServiceRow(service)
        );
    });
};