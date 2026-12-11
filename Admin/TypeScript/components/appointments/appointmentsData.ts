/*
    APPOINTMENTS DATA

    Ajanvarausten tyypit ja väliaikainen testidata.

    TODO:
    Korvaa testidata myöhemmin backendin API-datalla.
*/


import {
    addDaysToISO,
    getTodayISODate
} from "./appointmentsUtils.js";


export type AppointmentService =
    | "surgery"
    | "reception"
    | "dental"
    | "vaccination"
    | "laboratory"
    | "control"
    | "other";


export type AppointmentStatus =
    | "confirmed"
    | "waiting"
    | "arrived"
    | "completed"
    | "cancelled";


export interface Appointment {
    id: number;
    date: string;
    time: string;
    pet: string;
    owner: string;
    reason: string;
    service: AppointmentService;
    status: AppointmentStatus;
}


export const appointments: Appointment[] = [
    {
        id: 1,
        date: getTodayISODate(),
        time: "09:15",
        pet: "Hertta",
        owner: "Testi Asiakas",
        reason: "Kontrollikäynti",
        service: "control",
        status: "confirmed"
    },
    {
        id: 2,
        date: getTodayISODate(),
        time: "10:30",
        pet: "Roki",
        owner: "Malliasiakas",
        reason: "Vastaanotto",
        service: "reception",
        status: "waiting"
    },
    {
        id: 3,
        date: getTodayISODate(),
        time: "12:00",
        pet: "Misu",
        owner: "Testi Asiakas",
        reason: "Hammastarkastus",
        service: "dental",
        status: "arrived"
    },
    {
        id: 4,
        date: addDaysToISO(
            getTodayISODate(),
            1
        ),
        time: "09:30",
        pet: "Nelli",
        owner: "Esimerkki Omistaja",
        reason: "Rokotus",
        service: "vaccination",
        status: "confirmed"
    },
    {
        id: 5,
        date: addDaysToISO(
            getTodayISODate(),
            2
        ),
        time: "11:00",
        pet: "Osku",
        owner: "Esimerkki Omistaja",
        reason: "Laboratoriotutkimus",
        service: "laboratory",
        status: "completed"
    },
    {
        id: 6,
        date: addDaysToISO(
            getTodayISODate(),
            3
        ),
        time: "15:00",
        pet: "Hertta",
        owner: "Testi Asiakas",
        reason: "Leikkaus",
        service: "surgery",
        status: "confirmed"
    }
];


export const getNextAppointmentId = (): number => {
    if (appointments.length === 0) {
        return 1;
    }


    return Math.max(
        ...appointments.map(
            (appointment) =>
                appointment.id
        )
    ) + 1;
};