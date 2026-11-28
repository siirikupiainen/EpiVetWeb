const getWeekNumber = (date: Date): number => {
    const currentDate = new Date(
        Date.UTC(
            date.getFullYear(),
            date.getMonth(),
            date.getDate()
        )
    );

    const dayNumber =
        currentDate.getUTCDay() || 7;

    currentDate.setUTCDate(
        currentDate.getUTCDate() + 4 - dayNumber
    );

    const yearStart = new Date(
        Date.UTC(
            currentDate.getUTCFullYear(),
            0,
            1
        )
    );

    return Math.ceil(
        (
            (
                currentDate.getTime() -
                yearStart.getTime()
            ) /
            86400000 +
            1
        ) /
        7
    );
};

const isOpenToday = (
    date: Date,
    weekNumber: number
): boolean => {
    const day = date.getDay();

    const isEvenWeek =
        weekNumber % 2 === 0;

    if (isEvenWeek) {
        return day >= 1 && day <= 4;
    }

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

    const today = new Date();

    const weekNumber =
        getWeekNumber(today);

    const openToday =
        isOpenToday(
            today,
            weekNumber
        );

    if (openToday) {
        openingHoursElement.textContent =
            "Avoinna tänään 9.15–14.00";

        return;
    }

    openingHoursElement.textContent =
        "Suljettu tänään";
};