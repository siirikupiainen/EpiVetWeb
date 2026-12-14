/*
    APPOINTMENT FORM TIME

    Ajanvarauslomakkeen kellonaikojen
    käsittely ja palveluiden keston laskenta.
*/


import type {
    SelectedService
} from "./appointmentsFormTypes.js";


/* =====================================
   NORMALIZE
===================================== */

export const normalizeTime = (
    value: string
): string => {

    const trimmed =
        value
            .trim()
            .replace(
                ".",
                ":"
            );


    if (
        /^\d{1,2}$/.test(
            trimmed
        )
    ) {

        return `${trimmed.padStart(2, "0")}:00`;
    }


    if (
        /^\d{1,2}:\d{2}$/.test(
            trimmed
        )
    ) {

        const [
            hours,
            minutes
        ] = trimmed
            .split(":");


        return (
            `${hours.padStart(2, "0")}:`
            + minutes
        );
    }


    return trimmed;
};


/* =====================================
   ADD MINUTES
===================================== */

export const addMinutesToTime = (
    time: string,
    minutesToAdd: number
): string => {

    const [
        hours,
        minutes
    ] = normalizeTime(
        time
    )
        .split(":")
        .map(Number);


    const totalMinutes =
        hours * 60
        + minutes
        + minutesToAdd;


    const resultHours =
        Math.floor(
            totalMinutes / 60
        ) % 24;


    const resultMinutes =
        totalMinutes % 60;


    return (
        `${String(resultHours).padStart(2, "0")}:`
        + `${String(resultMinutes).padStart(2, "0")}`
    );
};


/* =====================================
   TIME TO MINUTES
===================================== */

export const timeToMinutes = (
    time: string
): number => {

    const [
        hours,
        minutes
    ] = normalizeTime(
        time
    )
        .split(":")
        .map(Number);


    return (
        hours * 60
        + minutes
    );
};


/* =====================================
   FORMAT RANGE
===================================== */

export const formatTimeRange = (
    startTime: string,
    endTime: string
): string => {

    return `${startTime}–${endTime}`;
};


/* =====================================
   PARSE RANGE
===================================== */

export const parseTimeRange = (
    value: string
): {
    startTime: string;
    endTime: string;
} | null => {

    const parts =
        value
            .trim()
            .replace(
                /\s/g,
                ""
            )
            .split(
                /[-–—]/
            );


    if (
        parts.length !== 2
    ) {
        return null;
    }


    const startTime =
        normalizeTime(
            parts[0]
        );


    const endTime =
        normalizeTime(
            parts[1]
        );


    const validTime =
        /^([01]\d|2[0-3]):[0-5]\d$/;


    if (
        !validTime.test(
            startTime
        )
        ||
        !validTime.test(
            endTime
        )
    ) {
        return null;
    }


    return {
        startTime,
        endTime
    };
};


/* =====================================
   TOTAL SERVICE DURATION
===================================== */

export const calculateServiceDuration = (
    selectedServices:
        SelectedService[]
): number => {

    return selectedServices.reduce(
        (
            total,
            selected
        ) => {

            /*
                Palvelun oletuskesto
                × niiden lemmikkien määrä,
                joille palvelu tehdään.

                Esim:
                hammaskiven poisto 60 min
                × 2 lemmikkiä
                = 120 min.
            */

            const petCount =
                selected.petNames.length;


            return (
                total
                +
                (
                    selected.service
                        .defaultDurationMinutes
                    *
                    petCount
                )
            );
        },
        0
    );
};