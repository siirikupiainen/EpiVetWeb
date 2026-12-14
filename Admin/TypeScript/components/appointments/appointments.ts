/*
    APPOINTMENTS PAGE

    Koordinoi ajanvarauskalenteria,
    näkymän vaihtoa, navigointia
    ja ajanvarausten avaamista.
*/


import {
    renderCalendar,
    getCalendarPeriodTitle
} from "./appointmentsCalendar.js";


import type {
    CalendarView
} from "./appointmentsCalendar.js";


import {
    openAppointmentModal
} from "./appointmentsModal.js";


import {
    openNewAppointmentForm
} from "./appointmentsForm.js";


import {
    addDaysToISO,
    dateToISO,
    isoToDate
} from "./appointmentsUtils.js";


/* =====================================
   PAGE
===================================== */

export const renderAppointments =
    (): void => {

        const page =
            document.getElementById(
                "appointmentsPage"
            );


        if (
            !page
        ) {
            return;
        }


        let currentDate =
            new Date();


        let currentView:
            CalendarView =
            "week";


        /* =====================================
           TOOLBAR
        ===================================== */

        const toolbar =
            document.createElement(
                "section"
            );


        toolbar.className =
            "calendar-toolbar";


        /* NAVIGATION */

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


        navigation.append(
            previous,
            today,
            next
        );


        /* TITLE */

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


        period.appendChild(
            periodTitle
        );


        /* VIEW SWITCHER */

        const viewSwitcher =
            document.createElement(
                "div"
            );


        viewSwitcher.className =
            "calendar-view-switcher";


        const views: {
            value: CalendarView;
            label: string;
        }[] = [

            {
                value: "day",
                label: "Päivä"
            },

            {
                value: "week",
                label: "Viikko"
            },

            {
                value: "month",
                label: "Kuukausi"
            }

        ];


        const viewButtons:
            HTMLButtonElement[] =
            [];


        views.forEach(
            (view) => {

                const button =
                    document.createElement(
                        "button"
                    );


                button.type =
                    "button";


                button.className =
                    "calendar-view-button";


                button.textContent =
                    view.label;


                if (
                    view.value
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
                            view.value;


                        viewButtons.forEach(
                            (currentButton) => {

                                currentButton.classList.remove(
                                    "active"
                                );
                            }
                        );


                        button.classList.add(
                            "active"
                        );


                        refresh();
                    }
                );


                viewButtons.push(
                    button
                );


                viewSwitcher.appendChild(
                    button
                );
            }
        );


        toolbar.append(
            navigation,
            period,
            viewSwitcher
        );


        /* =====================================
           CALENDAR
        ===================================== */

        const calendarMain =
            document.createElement(
                "section"
            );


        calendarMain.className =
            "calendar-main";


        const calendar =
            document.createElement(
                "div"
            );


        calendar.className =
            "calendar-container";


        calendarMain.appendChild(
            calendar
        );


        /* =====================================
           LEGEND
        ===================================== */

        const legend =
            document.createElement(
                "div"
            );


        legend.className =
            "calendar-legend";


        const legendTitle =
            document.createElement(
                "span"
            );


        legendTitle.className =
            "calendar-legend-title";


        legendTitle.textContent =
            "Palvelut:";


        legend.appendChild(
            legendTitle
        );


        const legendItems = [

            [
                "service-surgery",
                "Leikkaus"
            ],

            [
                "service-reception",
                "Vastaanotto"
            ],

            [
                "service-dental",
                "Hammashoito"
            ],

            [
                "service-vaccination",
                "Rokotus"
            ],

            [
                "service-laboratory",
                "Laboratorio"
            ],

            [
                "service-control",
                "Kontrolli"
            ],

            [
                "service-other",
                "Muu"
            ]

        ];


        legendItems.forEach(
            (
                [
                    className,
                    labelText
                ]
            ) => {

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
                    `service-legend ${className}`;


                const label =
                    document.createElement(
                        "span"
                    );


                label.textContent =
                    labelText;


                item.append(
                    color,
                    label
                );


                legend.appendChild(
                    item
                );
            }
        );


        /* =====================================
           OPENING HOURS
        ===================================== */

        const openingInfo =
            document.createElement(
                "section"
            );


        openingInfo.className =
            "calendar-opening-info";


        const openingHeading =
            document.createElement(
                "strong"
            );


        openingHeading.textContent =
            "Klinikan normaalit aukioloajat";


        const openingText =
            document.createElement(
                "p"
            );


        openingText.textContent =
            "Parittomat viikot: ma, ke ja pe klo 9.15–14.00. Parilliset viikot: ma–to klo 9.15–14.00.";


        const openingNotice =
            document.createElement(
                "p"
            );


        openingNotice.textContent =
            "Aukioloaikojen ulkopuoliset ajat näkyvät kalenterissa punertavalla. Admin-käyttäjä voi tehdä ajanvarauksen myös normaalien aukioloaikojen ulkopuolelle.";


        openingInfo.append(
            openingHeading,
            openingText,
            openingNotice
        );


        page.append(
            toolbar,
            calendarMain,
            legend,
            openingInfo
        );


        /* =====================================
           REFRESH
        ===================================== */

        function refresh(): void {

            periodTitle.textContent =
                getCalendarPeriodTitle(
                    currentView,
                    currentDate
                );


            renderCalendar(
                calendar,
                currentView,
                currentDate,

                (appointment) => {

                    openAppointmentModal(
                        appointment
                    );
                },

                (
                    slotDate,
                    slotTime
                ) => {

                    openNewAppointmentForm(
                        refresh,
                        {
                            date:
                                slotDate,

                            time:
                                slotTime
                        }
                    );
                }
            );
        }


        /* =====================================
           PREVIOUS
        ===================================== */

        previous.addEventListener(
            "click",
            () => {

                if (
                    currentView
                    === "day"
                ) {

                    currentDate =
                        isoToDate(
                            addDaysToISO(
                                dateToISO(
                                    currentDate
                                ),
                                -1
                            )
                        );

                } else if (
                    currentView
                    === "week"
                ) {

                    currentDate =
                        isoToDate(
                            addDaysToISO(
                                dateToISO(
                                    currentDate
                                ),
                                -7
                            )
                        );

                } else {

                    currentDate =
                        new Date(
                            currentDate.getFullYear(),
                            currentDate.getMonth() - 1,
                            1
                        );
                }


                refresh();
            }
        );


        /* =====================================
           NEXT
        ===================================== */

        next.addEventListener(
            "click",
            () => {

                if (
                    currentView
                    === "day"
                ) {

                    currentDate =
                        isoToDate(
                            addDaysToISO(
                                dateToISO(
                                    currentDate
                                ),
                                1
                            )
                        );

                } else if (
                    currentView
                    === "week"
                ) {

                    currentDate =
                        isoToDate(
                            addDaysToISO(
                                dateToISO(
                                    currentDate
                                ),
                                7
                            )
                        );

                } else {

                    currentDate =
                        new Date(
                            currentDate.getFullYear(),
                            currentDate.getMonth() + 1,
                            1
                        );
                }


                refresh();
            }
        );


        /* =====================================
           TODAY
        ===================================== */

        today.addEventListener(
            "click",
            () => {

                currentDate =
                    new Date();


                refresh();
            }
        );


        /* =====================================
           TOPBAR BUTTON
        ===================================== */

        document
            .getElementById(
                "newAppointmentButton"
            )
            ?.addEventListener(
                "click",
                () => {

                    openNewAppointmentForm(
                        refresh,
                        {
                            date:
                                currentDate
                        }
                    );
                }
            );


        refresh();
    };