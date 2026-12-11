/*
    APPOINTMENTS CALENDAR

    Renderöi päivä-, viikko-
    ja kuukausinäkymät.

    Päivä- ja viikkonäkymässä käytetään
    30 minuutin kalenteririvejä.

    Ajanvarauksen todellinen kellonaika
    voi silti olla esimerkiksi 09:15.
*/


import type {
    Appointment
} from "./appointmentsData.js";


import {
    appointments
} from "./appointmentsData.js";


import {
    createTimeSlots,
    dateToISO,
    formatLongDate,
    formatMonthName,
    formatWeekdayShort,
    getISOWeekNumber,
    getMonday,
    isCalendarSlotClosed,
    isClinicClosedDay,
    isTimeInSlot,
    isToday
} from "./appointmentsUtils.js";


export type CalendarView =
    | "day"
    | "week"
    | "month";


type AppointmentSelectHandler =
    (
        appointment: Appointment
    ) => void;


const CALENDAR_SLOT_MINUTES =
    30;


const createAppointmentButton = (
    appointment: Appointment,
    onSelect: AppointmentSelectHandler
): HTMLButtonElement => {
    const button =
        document.createElement(
            "button"
        );


    button.type =
        "button";


    button.className =
        `calendar-appointment service-${appointment.service}`;


    const time =
        document.createElement(
            "strong"
        );


    time.textContent =
        `${appointment.time} ${appointment.pet}`;


    const reason =
        document.createElement(
            "span"
        );


    reason.className =
        "appointment-reason";


    reason.textContent =
        appointment.reason;


    const owner =
        document.createElement(
            "span"
        );


    owner.className =
        "appointment-owner";


    owner.textContent =
        appointment.owner;


    button.append(
        time,
        reason,
        owner
    );


    button.addEventListener(
        "click",
        () => {
            onSelect(
                appointment
            );
        }
    );


    return button;
};


const getAppointmentsForDate = (
    date: Date
): Appointment[] => {
    const isoDate =
        dateToISO(
            date
        );


    return appointments
        .filter(
            (appointment) =>
                appointment.date
                === isoDate
        )
        .sort(
            (a, b) =>
                a.time.localeCompare(
                    b.time
                )
        );
};


const getAppointmentsForSlot = (
    date: Date,
    slotStart: string
): Appointment[] => {
    return getAppointmentsForDate(
        date
    ).filter(
        (appointment) =>
            isTimeInSlot(
                appointment.time,
                slotStart,
                CALENDAR_SLOT_MINUTES
            )
    );
};


/* =====================================
   DAY VIEW
===================================== */

const renderDay = (
    container: HTMLElement,
    date: Date,
    onSelect: AppointmentSelectHandler
): void => {
    const wrapper =
        document.createElement(
            "div"
        );


    wrapper.className =
        "calendar-day-view";


    const dayAppointments =
        getAppointmentsForDate(
            date
        );


    const header =
        document.createElement(
            "div"
        );


    header.className =
        "calendar-day-header";


    const heading =
        document.createElement(
            "strong"
        );


    heading.textContent =
        formatLongDate(
            date
        );


    const info =
        document.createElement(
            "span"
        );


    info.textContent =
        `Viikko ${getISOWeekNumber(date)} · ${
            isClinicClosedDay(date)
                ? "Klinikka suljettu"
                : "Avoinna 9.15–14.00"
        } · ${dayAppointments.length} ajanvarausta`;


    header.append(
        heading,
        info
    );


    wrapper.appendChild(
        header
    );


    const times =
        createTimeSlots(
            "08:00",
            "18:00",
            CALENDAR_SLOT_MINUTES
        );


    times.forEach(
        (time) => {
            const row =
                document.createElement(
                    "div"
                );


            row.className =
                "calendar-day-row";


            const closed =
                isCalendarSlotClosed(
                    date,
                    time,
                    CALENDAR_SLOT_MINUTES
                );


            if (closed) {
                row.classList.add(
                    "calendar-closed-row"
                );
            }


            const label =
                document.createElement(
                    "div"
                );


            label.className =
                "calendar-time-label";


            label.textContent =
                time;


            const slot =
                document.createElement(
                    "div"
                );


            slot.className =
                "calendar-day-slot";


            const slotAppointments =
                getAppointmentsForSlot(
                    date,
                    time
                );


            if (
                slotAppointments.length
                === 0
            ) {
                const empty =
                    document.createElement(
                        "div"
                    );


                empty.className =
                    "calendar-empty-slot";


                empty.textContent =
                    closed
                        ? "Suljettu"
                        : "Vapaa";


                slot.appendChild(
                    empty
                );

            } else {
                slotAppointments.forEach(
                    (appointment) => {
                        slot.appendChild(
                            createAppointmentButton(
                                appointment,
                                onSelect
                            )
                        );
                    }
                );
            }


            row.append(
                label,
                slot
            );


            wrapper.appendChild(
                row
            );
        }
    );


    container.appendChild(
        wrapper
    );
};


/* =====================================
   WEEK VIEW
===================================== */

const renderWeek = (
    container: HTMLElement,
    date: Date,
    onSelect: AppointmentSelectHandler
): void => {
    const weekStart =
        getMonday(
            date
        );


    const days: Date[] = [];


    for (
        let index = 0;
        index < 7;
        index++
    ) {
        const day =
            new Date(
                weekStart
            );


        day.setDate(
            weekStart.getDate()
            + index
        );


        days.push(
            day
        );
    }


    const wrapper =
        document.createElement(
            "div"
        );


    wrapper.className =
        "calendar-week-view";


    const header =
        document.createElement(
            "div"
        );


    header.className =
        "calendar-week-header";


    const timeHeader =
        document.createElement(
            "div"
        );


    timeHeader.className =
        "calendar-week-header-cell";


    timeHeader.textContent =
        `Vk ${getISOWeekNumber(weekStart)}`;


    header.appendChild(
        timeHeader
    );


    days.forEach(
        (day) => {
            const cell =
                document.createElement(
                    "div"
                );


            cell.className =
                "calendar-week-header-cell";


            if (
                isToday(day)
            ) {
                cell.classList.add(
                    "today"
                );
            }


            if (
                isClinicClosedDay(day)
            ) {
                cell.classList.add(
                    "closed-day"
                );
            }


            const weekday =
                document.createElement(
                    "strong"
                );


            weekday.textContent =
                formatWeekdayShort(
                    day
                );


            const dateLabel =
                document.createElement(
                    "span"
                );


            dateLabel.textContent =
                `${day.getDate()}.${day.getMonth() + 1}.`;


            const opening =
                document.createElement(
                    "small"
                );


            opening.textContent =
                isClinicClosedDay(day)
                    ? "Suljettu"
                    : "9.15–14.00";


            cell.append(
                weekday,
                dateLabel,
                opening
            );


            header.appendChild(
                cell
            );
        }
    );


    wrapper.appendChild(
        header
    );


    const times =
        createTimeSlots(
            "09:00",
            "16:00",
            CALENDAR_SLOT_MINUTES
        );


    times.forEach(
        (time) => {
            const row =
                document.createElement(
                    "div"
                );


            row.className =
                "calendar-week-row";


            const timeCell =
                document.createElement(
                    "div"
                );


            timeCell.className =
                "calendar-week-time";


            timeCell.textContent =
                time;


            row.appendChild(
                timeCell
            );


            days.forEach(
                (day) => {
                    const cell =
                        document.createElement(
                            "div"
                        );


                    cell.className =
                        "calendar-week-cell";


                    const closed =
                        isCalendarSlotClosed(
                            day,
                            time,
                            CALENDAR_SLOT_MINUTES
                        );


                    if (closed) {
                        cell.classList.add(
                            "closed-slot"
                        );
                    }


                    const matches =
                        getAppointmentsForSlot(
                            day,
                            time
                        );


                    if (
                        matches.length > 1
                    ) {
                        cell.classList.add(
                            "multiple-appointments"
                        );
                    }


                    matches.forEach(
                        (appointment) => {
                            cell.appendChild(
                                createAppointmentButton(
                                    appointment,
                                    onSelect
                                )
                            );
                        }
                    );


                    row.appendChild(
                        cell
                    );
                }
            );


            wrapper.appendChild(
                row
            );
        }
    );


    container.appendChild(
        wrapper
    );
};


/* =====================================
   MONTH VIEW
===================================== */

const renderMonth = (
    container: HTMLElement,
    date: Date,
    onSelect: AppointmentSelectHandler
): void => {
    const wrapper =
        document.createElement(
            "div"
        );


    wrapper.className =
        "calendar-month-view";


    const weekdayNames = [
        "Ma",
        "Ti",
        "Ke",
        "To",
        "Pe",
        "La",
        "Su"
    ];


    const header =
        document.createElement(
            "div"
        );


    header.className =
        "calendar-month-header";


    weekdayNames.forEach(
        (name) => {
            const cell =
                document.createElement(
                    "div"
                );


            cell.textContent =
                name;


            header.appendChild(
                cell
            );
        }
    );


    wrapper.appendChild(
        header
    );


    const firstDay =
        new Date(
            date.getFullYear(),
            date.getMonth(),
            1
        );


    const start =
        getMonday(
            firstDay
        );


    for (
        let index = 0;
        index < 42;
        index++
    ) {
        const day =
            new Date(
                start
            );


        day.setDate(
            start.getDate()
            + index
        );


        const cell =
            document.createElement(
                "div"
            );


        cell.className =
            "calendar-month-day";


        if (
            day.getMonth()
            !== date.getMonth()
        ) {
            cell.classList.add(
                "outside-month"
            );
        }


        if (
            isClinicClosedDay(day)
        ) {
            cell.classList.add(
                "closed-day"
            );
        }


        if (
            isToday(day)
        ) {
            cell.classList.add(
                "today"
            );
        }


        const number =
            document.createElement(
                "strong"
            );


        number.textContent =
            String(
                day.getDate()
            );


        cell.appendChild(
            number
        );


        getAppointmentsForDate(
            day
        ).forEach(
            (appointment) => {
                const button =
                    document.createElement(
                        "button"
                    );


                button.type =
                    "button";


                button.className =
                    `calendar-month-appointment service-${appointment.service}`;


                button.textContent =
                    `${appointment.time} ${appointment.pet}`;


                button.addEventListener(
                    "click",
                    () => {
                        onSelect(
                            appointment
                        );
                    }
                );


                cell.appendChild(
                    button
                );
            }
        );


        wrapper.appendChild(
            cell
        );
    }


    container.appendChild(
        wrapper
    );
};


/* =====================================
   CALENDAR
===================================== */

export const renderCalendar = (
    container: HTMLElement,
    view: CalendarView,
    date: Date,
    onSelect: AppointmentSelectHandler
): void => {
    container.replaceChildren();


    if (
        view === "day"
    ) {
        renderDay(
            container,
            date,
            onSelect
        );

        return;
    }


    if (
        view === "week"
    ) {
        renderWeek(
            container,
            date,
            onSelect
        );

        return;
    }


    renderMonth(
        container,
        date,
        onSelect
    );
};


export const getCalendarPeriodTitle = (
    view: CalendarView,
    date: Date
): string => {
    if (
        view === "day"
    ) {
        return formatLongDate(
            date
        );
    }


    if (
        view === "week"
    ) {
        return `Viikko ${getISOWeekNumber(date)}`;
    }


    return formatMonthName(
        date
    );
};