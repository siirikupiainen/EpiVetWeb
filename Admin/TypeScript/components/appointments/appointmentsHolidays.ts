/*
    APPOINTMENTS HOLIDAYS

    Suomen pyhäpäivien käsittely
    admin-ajanvarauskalenteria varten.

    Pyhäpäivänä klinikka näytetään
    kokonaan suljettuna riippumatta
    normaalista viikkorytmistä.
*/


export interface Holiday {
    name: string;
    date: Date;
}


/* =====================================
   DATE HELPERS
===================================== */

const createDate = (
    year: number,
    month: number,
    day: number
): Date => {

    return new Date(
        year,
        month,
        day
    );
};


const addDays = (
    date: Date,
    days: number
): Date => {

    const result =
        new Date(
            date
        );


    result.setDate(
        result.getDate()
        + days
    );


    return result;
};


const isSameDate = (
    first: Date,
    second: Date
): boolean => {

    return (
        first.getFullYear()
        === second.getFullYear()

        &&

        first.getMonth()
        === second.getMonth()

        &&

        first.getDate()
        === second.getDate()
    );
};


/* =====================================
   EASTER SUNDAY

   Meeus/Jones/Butcher algorithm
===================================== */

const getEasterSunday = (
    year: number
): Date => {

    const a =
        year % 19;


    const b =
        Math.floor(
            year / 100
        );


    const c =
        year % 100;


    const d =
        Math.floor(
            b / 4
        );


    const e =
        b % 4;


    const f =
        Math.floor(
            (b + 8) / 25
        );


    const g =
        Math.floor(
            (b - f + 1) / 3
        );


    const h =
        (
            19 * a
            + b
            - d
            - g
            + 15
        ) % 30;


    const i =
        Math.floor(
            c / 4
        );


    const k =
        c % 4;


    const l =
        (
            32
            + 2 * e
            + 2 * i
            - h
            - k
        ) % 7;


    const m =
        Math.floor(
            (
                a
                + 11 * h
                + 22 * l
            ) / 451
        );


    const month =
        Math.floor(
            (
                h
                + l
                - 7 * m
                + 114
            ) / 31
        );


    const day =
        (
            (
                h
                + l
                - 7 * m
                + 114
            ) % 31
        ) + 1;


    return createDate(
        year,
        month - 1,
        day
    );
};


/* =====================================
   MIDSUMMER DAY

   Saturday between 20–26 June
===================================== */

const getMidsummerDay = (
    year: number
): Date => {

    for (
        let day = 20;
        day <= 26;
        day++
    ) {

        const date =
            createDate(
                year,
                5,
                day
            );


        if (
            date.getDay()
            === 6
        ) {

            return date;
        }
    }


    return createDate(
        year,
        5,
        20
    );
};


/* =====================================
   ALL SAINTS' DAY

   Saturday between 31 Oct – 6 Nov
===================================== */

const getAllSaintsDay = (
    year: number
): Date => {

    for (
        let offset = 0;
        offset <= 6;
        offset++
    ) {

        const date =
            createDate(
                year,
                9,
                31 + offset
            );


        if (
            date.getDay()
            === 6
        ) {

            return date;
        }
    }


    return createDate(
        year,
        10,
        1
    );
};


/* =====================================
   HOLIDAYS FOR YEAR
===================================== */

export const getFinnishHolidays = (
    year: number
): Holiday[] => {

    const easterSunday =
        getEasterSunday(
            year
        );


    return [

        {
            name:
                "Uudenvuodenpäivä",

            date:
                createDate(
                    year,
                    0,
                    1
                )
        },

        {
            name:
                "Loppiainen",

            date:
                createDate(
                    year,
                    0,
                    6
                )
        },

        {
            name:
                "Pitkäperjantai",

            date:
                addDays(
                    easterSunday,
                    -2
                )
        },

        {
            name:
                "Pääsiäispäivä",

            date:
                easterSunday
        },

        {
            name:
                "Toinen pääsiäispäivä",

            date:
                addDays(
                    easterSunday,
                    1
                )
        },

        {
            name:
                "Vappu",

            date:
                createDate(
                    year,
                    4,
                    1
                )
        },

        {
            name:
                "Helatorstai",

            date:
                addDays(
                    easterSunday,
                    39
                )
        },

        {
            name:
                "Helluntai",

            date:
                addDays(
                    easterSunday,
                    49
                )
        },

        {
            name:
                "Juhannuspäivä",

            date:
                getMidsummerDay(
                    year
                )
        },

        {
            name:
                "Pyhäinpäivä",

            date:
                getAllSaintsDay(
                    year
                )
        },

        {
            name:
                "Itsenäisyyspäivä",

            date:
                createDate(
                    year,
                    11,
                    6
                )
        },

        {
            name:
                "Joulupäivä",

            date:
                createDate(
                    year,
                    11,
                    25
                )
        },

        {
            name:
                "Tapaninpäivä",

            date:
                createDate(
                    year,
                    11,
                    26
                )
        }

    ];
};


/* =====================================
   HOLIDAY NAME
===================================== */

export const getFinnishHolidayName = (
    date: Date
): string | null => {

    const holidays =
        getFinnishHolidays(
            date.getFullYear()
        );


    const holiday =
        holidays.find(
            (item) =>
                isSameDate(
                    item.date,
                    date
                )
        );


    return holiday?.name
        ?? null;
};


/* =====================================
   IS HOLIDAY
===================================== */

export const isFinnishHoliday = (
    date: Date
): boolean => {

    return (
        getFinnishHolidayName(
            date
        )
        !== null
    );
};