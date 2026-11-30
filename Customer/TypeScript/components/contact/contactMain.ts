/*
    CONTACT MAIN COMPONENT

    Luo Yhteystiedot-sivun aukioloajat ja kartan.
    Aukioloajat on jaettu parittomiin ja parillisiin viikkoihin.
    Osio sisältää myös Google Maps -karttaupotuksen.
*/


interface OpeningHour {
    day: string;
    hours: string;
}


interface OpeningWeek {
    title: string;
    days: OpeningHour[];
}


const openingWeeks: OpeningWeek[] = [
    {
        title: "Parittomat viikot",
        days: [
            {
                day: "Maanantai",
                hours: "9.15–14.00",
            },
            {
                day: "Keskiviikko",
                hours: "9.15–14.00",
            },
            {
                day: "Perjantai",
                hours: "9.15–14.00",
            },
        ],
    },
    {
        title: "Parilliset viikot",
        days: [
            {
                day: "Maanantai",
                hours: "9.15–14.00",
            },
            {
                day: "Tiistai",
                hours: "9.15–14.00",
            },
            {
                day: "Keskiviikko",
                hours: "9.15–14.00",
            },
            {
                day: "Torstai",
                hours: "9.15–14.00",
            },
        ],
    },
];


const createOpeningRow = (
    openingHour: OpeningHour
): HTMLDivElement => {
    const row =
        document.createElement("div");

    row.className =
        "opening-row";


    const day =
        document.createElement("strong");

    day.textContent =
        openingHour.day;


    const hours =
        document.createElement("p");

    hours.textContent =
        openingHour.hours;


    row.append(
        day,
        hours
    );

    return row;
};


const createOpeningGroup = (
    week: OpeningWeek
): HTMLDivElement => {
    const group =
        document.createElement("div");

    group.className =
        "opening-group";


    const title =
        document.createElement("span");

    title.textContent =
        week.title;


    group.appendChild(
        title
    );


    week.days.forEach((openingHour) => {
        group.appendChild(
            createOpeningRow(
                openingHour
            )
        );
    });


    return group;
};


export const renderContactMain = (): void => {
    const contactPage =
        document.getElementById("contactPage");

    if (!contactPage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "contact-main-section";


    /* LAYOUT */

    const container =
        document.createElement("div");

    container.className =
        "container contact-main-grid";


    /* OPENING HOURS */

    const openingCard =
        document.createElement("div");

    openingCard.className =
        "opening-card";


    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "Aukioloajat";


    const title =
        document.createElement("h2");

    title.textContent =
        "Klinikan aukioloajat";


    openingCard.append(
        eyebrow,
        title
    );


    openingWeeks.forEach((week) => {
        openingCard.appendChild(
            createOpeningGroup(
                week
            )
        );
    });


    const bookingButton =
        document.createElement("a");

    bookingButton.className =
        "button button-primary opening-button";

    bookingButton.href =
        "#";

    bookingButton.textContent =
        "Varaa aika";


    openingCard.appendChild(
        bookingButton
    );


    /* MAP */

    const map =
        document.createElement("div");

    map.className =
        "contact-map";


    const iframe =
        document.createElement("iframe");

    iframe.src =
        "https://www.google.com/maps?q=Tegelhagen+2,+02780+Espoo&output=embed";

    iframe.title =
        "EpiVet kartalla";

    iframe.loading =
        "lazy";

    iframe.referrerPolicy =
        "no-referrer-when-downgrade";


    map.appendChild(
        iframe
    );


    /* BUILD SECTION */

    container.append(
        openingCard,
        map
    );

    section.appendChild(
        container
    );

    contactPage.appendChild(
        section
    );
};