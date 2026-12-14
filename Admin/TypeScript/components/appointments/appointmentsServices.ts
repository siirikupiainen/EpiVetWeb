/*
    APPOINTMENT SERVICES

    Ajanvarauksessa käytettävät tarkat palvelut
    ja niiden oletuskestot.

    TODO:
    Siirrä palvelut ja kestot myöhemmin
    backendin / tietokannan hallittavaksi.

    Nykyiset kestot ovat kehitysvaiheen
    oletusarvoja ja ne tulee varmistaa
    EpiVetiltä ennen tuotantokäyttöä.
*/


import type {
    AppointmentService
} from "./appointmentsData.js";


export interface AppointmentServiceOption {
    id: string;
    category: AppointmentService;
    label: string;
    defaultDurationMinutes: number;
}


/* =====================================
   SERVICES
===================================== */

export const appointmentServiceOptions:
    AppointmentServiceOption[] = [

    /* LEIKKAUKSET */

    {
        id: "sterilization",
        category: "surgery",
        label: "Sterilisaatio",
        defaultDurationMinutes: 60
    },

    {
        id: "castration",
        category: "surgery",
        label: "Kastraatio",
        defaultDurationMinutes: 45
    },

    {
        id: "soft-tissue-surgery",
        category: "surgery",
        label: "Pehmytkudosleikkaus",
        defaultDurationMinutes: 90
    },


    /* VASTAANOTTO */

    {
        id: "general-appointment",
        category: "reception",
        label: "Perusvastaanotto",
        defaultDurationMinutes: 30
    },

    {
        id: "illness-appointment",
        category: "reception",
        label: "Sairauskäynti",
        defaultDurationMinutes: 30
    },


    /* HAMMASHOITO */

    {
        id: "dental-check",
        category: "dental",
        label: "Hammastarkastus",
        defaultDurationMinutes: 30
    },

    {
        id: "dental-care",
        category: "dental",
        label: "Hammashoito",
        defaultDurationMinutes: 60
    },

    {
        id: "tartar-removal",
        category: "dental",
        label: "Hammaskiven poisto",
        defaultDurationMinutes: 60
    },


    /* ROKOTUKSET */

    {
        id: "vaccination",
        category: "vaccination",
        label: "Rokotus",
        defaultDurationMinutes: 30
    },

    {
        id: "puppy-vaccination",
        category: "vaccination",
        label: "Penturokotus",
        defaultDurationMinutes: 30
    },


    /* LABORATORIO */

    {
        id: "blood-test",
        category: "laboratory",
        label: "Verinäytteenotto",
        defaultDurationMinutes: 30
    },

    {
        id: "laboratory-test",
        category: "laboratory",
        label: "Laboratoriotutkimus",
        defaultDurationMinutes: 30
    },


    /* KONTROLLI */

    {
        id: "control-appointment",
        category: "control",
        label: "Kontrollikäynti",
        defaultDurationMinutes: 30
    },

    {
        id: "postoperative-control",
        category: "control",
        label: "Leikkauksen jälkikontrolli",
        defaultDurationMinutes: 30
    },


    /* MUU */

    {
        id: "other",
        category: "other",
        label: "Muu ajanvaraus",
        defaultDurationMinutes: 30
    }

];


/* =====================================
   FILTER
===================================== */

export const getServiceOptionsByCategory = (
    category: AppointmentService
): AppointmentServiceOption[] => {

    return appointmentServiceOptions.filter(
        (service) =>
            service.category
            === category
    );
};


/* =====================================
   FIND
===================================== */

export const getServiceOption = (
    id: string
): AppointmentServiceOption | null => {

    return appointmentServiceOptions.find(
        (service) =>
            service.id
            === id
    ) ?? null;
};