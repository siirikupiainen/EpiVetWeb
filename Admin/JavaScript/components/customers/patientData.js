/*
    PATIENT DATA

    Potilaskortin datan yhdistäminen
    yhteiseen asiakas- ja potilasdataan.

    TODO:
    Korvaa testihistoria myöhemmin
    backendin API-datalla.
*/
import { customers } from "./customersData.js";
/* =====================================
   TEST VISITS
===================================== */
const patientVisits = [
    {
        id: 1,
        patientId: 101,
        date: "24.09.2026",
        reason: "Esimerkkikäynti",
        veterinarian: "Erno Miettinen",
        report: "Potilas tutkittu. Yleistila hyvä.",
        medicines: "Ei kirjattuja lääkkeitä."
    },
    {
        id: 2,
        patientId: 101,
        date: "12.06.2026",
        reason: "Kontrollikäynti",
        veterinarian: "Erno Miettinen",
        report: "Kontrollitutkimus tehty.",
        medicines: "Ei kirjattuja lääkkeitä."
    },
    {
        id: 3,
        patientId: 201,
        date: "15.08.2026",
        reason: "Vastaanotto",
        veterinarian: "Erno Miettinen",
        report: "Potilas tutkittu vastaanotolla.",
        medicines: "Ei kirjattuja lääkkeitä."
    }
];
/* =====================================
   PATIENT ID
===================================== */
const getPatientIdFromUrl = () => {
    const parameters = new URLSearchParams(window.location.search);
    const value = parameters.get("patientId");
    if (value === null) {
        return null;
    }
    const id = Number(value);
    if (Number.isNaN(id)) {
        return null;
    }
    return id;
};
/* =====================================
   FIND PATIENT
===================================== */
const findPatientContext = (patientId) => {
    for (const owner of customers) {
        const patient = owner.pets.find((pet) => pet.id
            === patientId);
        if (patient) {
            return {
                owner: owner,
                patient: patient
            };
        }
    }
    return null;
};
/* =====================================
   CURRENT PATIENT
===================================== */
export const getCurrentPatientContext = () => {
    const patientId = getPatientIdFromUrl();
    /*
        Jos sivu avataan suoraan ilman
        patientId-parametria, käytetään
        kehitysvaiheessa ensimmäistä
        testipotilasta.
    */
    if (patientId === null) {
        const firstOwner = customers[0];
        const firstPatient = firstOwner
            ?.pets[0];
        if (!firstOwner
            ||
                !firstPatient) {
            return null;
        }
        return {
            owner: firstOwner,
            patient: firstPatient
        };
    }
    return findPatientContext(patientId);
};
/* =====================================
   VISIT HISTORY
===================================== */
export const getPatientVisits = (patientId) => {
    return patientVisits.filter((visit) => visit.patientId
        === patientId);
};
