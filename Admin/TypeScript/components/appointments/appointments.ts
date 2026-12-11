/*
    APPOINTMENTS PAGE

    Koordinoi ajanvaraussivun
    käyttöliittymää ja kalenterin tilaa.
*/


import {
    getCalendarPeriodTitle,
    renderCalendar
} from "./appointmentsCalendar.js";


import type {
    CalendarView
} from "./appointmentsCalendar.js";


import {
    openAppointmentDetails,
    openNewAppointmentModal
} from "./appointmentsModal.js";


let currentView:
    CalendarView =
    "week";


let currentDate =
    new Date();


const moveCalendar = (
    direction: number
): void => {

    const updated =
        new Date(
            currentDate
        );


    if (
        currentView === "day"
    ) {

        updated.setDate(
            updated.getDate()
            + direction
        );

    } else if (
        currentView === "week"
    ) {

        updated.setDate(
            updated.getDate()
            + direction * 7
        );

    } else {

        updated.setMonth(
            updated.getMonth()
            + direction
        );

    }


    currentDate =
        updated;
};


const createToolbar = (
    onRender: () => void
): HTMLElement => {

    const toolbar =
        document.createElement(
            "section"
        );


    toolbar.className =
        "calendar-toolbar";


    const navigation =
        document.createElement(
            "div"
        );


    navigation.className =
        "calendar-navigation";


    const previous =
        document.createElement(
            "button"
        );


    previous.type =
        "button";


    previous.className =
        "calendar-nav-button";


    previous.textContent =
        "←";


    previous.setAttribute(
        "aria-label",
        "Edellinen"
    );


    const today =
        document.createElement(
            "button"
        );


    today.type =
        "button";


    today.className =
        "calendar-today-button";


    today.textContent =
        "Tänään";


    const next =
        document.createElement(
            "button"
        );


    next.type =
        "button";


    next.className =
        "calendar-nav-button";


    next.textContent =
        "→";


    next.setAttribute(
        "aria-label",
        "Seuraava"
    );


    previous.addEventListener(
        "click",
        () => {

            moveCalendar(
                -1
            );

            onRender();
        }
    );


    today.addEventListener(
        "click",
        () => {

            currentDate =
                new Date();

            onRender();
        }
    );


    next.addEventListener(
        "click",
        () => {

            moveCalendar(
                1
            );

            onRender();
        }
    );


    navigation.append(
        previous,
        today,
        next
    );


    const period =
        document.createElement(
            "div"
        );


    period.className =
        "calendar-current-period";


    const periodTitle =
        document.createElement(
            "h2"
        );


    periodTitle.id =
        "calendarPeriodTitle";


    period.appendChild(
        periodTitle
    );


    const switcher =
        document.createElement(
            "div"
        );


    switcher.className =
        "calendar-view-switcher";


    switcher.setAttribute(
        "role",
        "group"
    );


    switcher.setAttribute(
        "aria-label",
        "Kalenterinäkymä"
    );


    const views:
        {
            view: CalendarView;
            label: string;
        }[] = [

        {
            view: "day",
            label: "Päivä"
        },
        {
            view: "week",
            label: "Viikko"
        },
        {
            view: "month",
            label: "Kuukausi"
        }
    ];


    views.forEach(
        (item) => {

            const button =
                document.createElement(
                    "button"
                );


            button.type =
                "button";


            button.className =
                "calendar-view-button";


            button.dataset.view =
                item.view;


            button.textContent =
                item.label;


            if (
                item.view
                === currentView
            ) {

                button.classList.add(
                    "active"
                );

            }


            button.addEventListener(
                "click",
                () => {

                    currentView =
                        item.view;


                    switcher
                        .querySelectorAll(
                            ".calendar-view-button"
                        )
                        .forEach(
                            (element) => {

                                element.classList.remove(
                                    "active"
                                );

                            }
                        );


                    button.classList.add(
                        "active"
                    );


                    onRender();

                }
            );


            switcher.appendChild(
                button
            );

        }
    );


    toolbar.append(
        navigation,
        period,
        switcher
    );


    return toolbar;
};


const createLegend = (): HTMLElement => {
    const section =
        document.createElement(
            "section"
        );


    section.className =
        "calendar-legend";


    const items = [
        ["surgery", "Leikkaus"],
        ["reception", "Vastaanotto"],
        ["dental", "Hammashoito"],
        ["vaccination", "Rokotus"],
        ["laboratory", "Laboratorio"],
        ["control", "Kontrolli"],
        ["other", "Muu"]
    ];


    const title =
        document.createElement(
            "span"
        );


    title.className =
        "calendar-legend-title";


    title.textContent =
        "Palvelut:";


    section.appendChild(
        title
    );


    items.forEach(
        ([service, label]) => {

            const item =
                document.createElement(
                    "span"
                );


            item.className =
                "calendar-legend-item";


            const color =
                document.createElement(
                    "span"
                );


            color.className =
                `service-legend service-${service}`;


            item.append(
                color,
                document.createTextNode(
                    label
                )
            );


            section.appendChild(
                item
            );

        }
    );


    return section;
};


const createOpeningInfo = (): HTMLElement => {
    const section =
        document.createElement(
            "section"
        );


    section.className =
        "calendar-opening-info";


    const heading =
        document.createElement(
            "strong"
        );


    heading.textContent =
        "Klinikan normaalit aukioloajat";


    const first =
        document.createElement(
            "p"
        );


    first.textContent =
        "Parittomat viikot: ma, ke ja pe klo 9.15–14.00. Parilliset viikot: ma–to klo 9.15–14.00.";


    const second =
        document.createElement(
            "p"
        );


    second.textContent =
        "Aukioloaikojen ulkopuoliset ajat näkyvät kalenterissa punertavalla. Admin-käyttäjä voi tehdä ajanvarauksen myös normaalien aukioloaikojen ulkopuolelle.";


    section.append(
        heading,
        first,
        second
    );


    return section;
};


export const renderAppointments = (): void => {
    const page =
        document.getElementById(
            "appointmentsPage"
        );


    if (!page) {
        return;
    }


    const calendarContainer =
        document.createElement(
            "div"
        );


    calendarContainer.className =
        "calendar-container";


    const calendarMain =
        document.createElement(
            "section"
        );


    calendarMain.className =
        "calendar-main";


    calendarMain.appendChild(
        calendarContainer
    );


    const render =
        (): void => {

            const title =
                document.getElementById(
                    "calendarPeriodTitle"
                );


            if (title) {

                title.textContent =
                    getCalendarPeriodTitle(
                        currentView,
                        currentDate
                    );

            }


            renderCalendar(
                calendarContainer,
                currentView,
                currentDate,
                openAppointmentDetails
            );
        };


    const toolbar =
        createToolbar(
            render
        );


    const warning =
        document.createElement(
            "div"
        );


    warning.className =
        "admin-demo-warning";


    warning.innerHTML = `
        <strong>Kehitysversio</strong>
        <p>
            Kalenterin ajanvaraukset ovat tällä hetkellä testidataa.
            Oikea tietokantatallennus liitetään myöhemmin.
        </p>
    `;


    page.append(
        toolbar,
        calendarMain,
        createLegend(),
        createOpeningInfo(),
        warning
    );


    const newAppointmentButton =
        document.getElementById(
            "newAppointmentButton"
        );


    newAppointmentButton
        ?.addEventListener(
            "click",
            () => {

                openNewAppointmentModal(
                    render
                );

            }
        );


    render();
};