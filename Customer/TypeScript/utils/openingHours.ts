/*
    OPENING HOURS UTILITY

    Laskee nykyisen ISO-viikkonumeron ja tarkistaa,
    onko EpiVet avoinna kyseisenä viikonpäivänä.
    Päivän aukiolotieto päivitetään etusivun hero-osioon.
*/


const MILLISECONDS_PER_DAY =
    86400000;

const OPENING_HOURS =
    "9.15–14.00";


const getWeekNumber = (
    date: Date
): number => {
    const currentDate =
        new Date(
            Date.UTC(
                date.getFullYear(),
                date.getMonth(),
                date.getDate()
            )
        );

    const dayNumber =
        currentDate.getUTCDay() || 7;

    currentDate.setUTCDate(
        currentDate.getUTCDate() +
        4 -
        dayNumber
    );

    const yearStart =
        new Date(
            Date.UTC(
                currentDate.getUTCFullYear(),
                0,
                1
            )
        );

    const daysSinceYearStart =
        (
            currentDate.getTime() -
            yearStart.getTime()
        ) /
        MILLISECONDS_PER_DAY;

    return Math.ceil(
        (daysSinceYearStart + 1) / 7
    );
};


const isOpenToday = (
    date: Date,
    weekNumber: number
): boolean => {
    const day =
        date.getDay();

    const isEvenWeek =
        weekNumber % 2 === 0;


    /* EVEN WEEKS: MONDAY–THURSDAY */

    if (isEvenWeek) {
        return (
            day >= 1 &&
            day <= 4
        );
    }


    /* ODD WEEKS: MONDAY, WEDNESDAY, FRIDAY */

    return (
        day === 1 ||
        day === 3 ||
        day === 5
    );
};


export const updateOpeningHours = (): void => {
    const openingHoursElement =
        document.getElementById(
            "todayOpeningHours"
        );

    if (!openingHoursElement) {
        return;
    }


    const today =
        new Date();

    const weekNumber =
        getWeekNumber(today);

    const openToday =
        isOpenToday(
            today,
            weekNumber
        );


    if (openToday) {
        openingHoursElement.textContent =
            `Avoinna tänään ${OPENING_HOURS}`;

        return;
    }


    openingHoursElement.textContent =
        "Suljettu tänään";
};