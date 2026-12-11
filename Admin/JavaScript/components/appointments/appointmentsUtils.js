/*
    APPOINTMENTS UTILS

    Päivämäärät, kellonajat,
    aukioloajat ja nimikkeet.
*/
export const clinicOpeningHours = {
    openingTime: "09:15",
    closingTime: "14:00"
};
export const dateToISO = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
};
export const getTodayISODate = () => {
    return dateToISO(new Date());
};
export const isoToDate = (isoDate) => {
    const [year, month, day] = isoDate
        .split("-")
        .map(Number);
    return new Date(year, month - 1, day);
};
export const addDaysToISO = (isoDate, days) => {
    const date = isoToDate(isoDate);
    date.setDate(date.getDate() + days);
    return dateToISO(date);
};
export const getMonday = (date) => {
    const result = new Date(date);
    const day = result.getDay();
    const difference = day === 0
        ? -6
        : 1 - day;
    result.setDate(result.getDate()
        + difference);
    result.setHours(0, 0, 0, 0);
    return result;
};
export const getISOWeekNumber = (date) => {
    const target = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNumber = target.getUTCDay()
        || 7;
    target.setUTCDate(target.getUTCDate()
        + 4
        - dayNumber);
    const yearStart = new Date(Date.UTC(target.getUTCFullYear(), 0, 1));
    return Math.ceil(((target.getTime()
        - yearStart.getTime())
        / 86400000
        + 1)
        / 7);
};
export const isClinicClosedDay = (date) => {
    const week = getISOWeekNumber(date);
    const day = date.getDay();
    /*
        Parittomat viikot:
        ma, ke ja pe

        Parilliset viikot:
        ma–to
    */
    if (week % 2 === 0) {
        return ![
            1,
            2,
            3,
            4
        ].includes(day);
    }
    return ![
        1,
        3,
        5
    ].includes(day);
};
export const timeToMinutes = (time) => {
    const [hours, minutes] = time
        .split(":")
        .map(Number);
    return (hours * 60
        + minutes);
};
export const isClinicClosedAt = (date, time) => {
    if (isClinicClosedDay(date)) {
        return true;
    }
    const minutes = timeToMinutes(time);
    const opening = timeToMinutes(clinicOpeningHours
        .openingTime);
    const closing = timeToMinutes(clinicOpeningHours
        .closingTime);
    return (minutes < opening
        ||
            minutes >= closing);
};
/*
    Tarkistaa koko kalenterislotin.

    Esimerkiksi 09:00–09:30 näytetään avoimena,
    koska klinikka avautuu 09:15 ja osa slotista
    osuu aukioloaikaan.
*/
export const isCalendarSlotClosed = (date, startTime, durationMinutes) => {
    if (isClinicClosedDay(date)) {
        return true;
    }
    const slotStart = timeToMinutes(startTime);
    const slotEnd = slotStart
        + durationMinutes;
    const opening = timeToMinutes(clinicOpeningHours
        .openingTime);
    const closing = timeToMinutes(clinicOpeningHours
        .closingTime);
    return (slotEnd <= opening
        ||
            slotStart >= closing);
};
export const isTimeInSlot = (appointmentTime, slotStartTime, durationMinutes) => {
    const appointment = timeToMinutes(appointmentTime);
    const start = timeToMinutes(slotStartTime);
    const end = start
        + durationMinutes;
    return (appointment >= start
        &&
            appointment < end);
};
export const createTimeSlots = (startTime, endTime, intervalMinutes) => {
    const slots = [];
    let current = timeToMinutes(startTime);
    const end = timeToMinutes(endTime);
    while (current <= end) {
        const hours = Math.floor(current / 60);
        const minutes = current % 60;
        slots.push(`${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`);
        current +=
            intervalMinutes;
    }
    return slots;
};
export const formatLongDate = (date) => {
    return new Intl.DateTimeFormat("fi-FI", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    }).format(date);
};
export const formatWeekdayShort = (date) => {
    return new Intl.DateTimeFormat("fi-FI", {
        weekday: "short"
    }).format(date);
};
export const formatMonthName = (date) => {
    return new Intl.DateTimeFormat("fi-FI", {
        month: "long",
        year: "numeric"
    }).format(date);
};
export const isToday = (date) => {
    return (dateToISO(date)
        === getTodayISODate());
};
export const getServiceLabel = (service) => {
    const labels = {
        surgery: "Leikkaus",
        reception: "Vastaanotto",
        dental: "Hammashoito",
        vaccination: "Rokotus",
        laboratory: "Laboratorio",
        control: "Kontrolli",
        other: "Muu"
    };
    return labels[service];
};
export const getStatusLabel = (status) => {
    const labels = {
        confirmed: "Vahvistettu",
        waiting: "Odottaa vahvistusta",
        arrived: "Saapunut",
        completed: "Valmis",
        cancelled: "Peruttu"
    };
    return labels[status];
};
