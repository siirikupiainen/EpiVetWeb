/*
    PRESCRIPTIONS DATA

    Reseptipyyntöjen testidata ja tyypit.

    TODO:
    Korvaa testidata myöhemmin backendin API-datalla.

    Älä käytä tässä oikeita asiakas-
    tai potilastietoja kehitysvaiheessa.
*/


export type PrescriptionStatus =
    | "pending"
    | "processing"
    | "completed";


export type PrescriptionDecision =
    | "pending"
    | "approved"
    | "rejected";


export type PrescriptionType =
    | "renewal"
    | "new";


export interface PrescriptionRequest {
    id: number;

    pet: string;
    species: string;

    applicant: string;
    phone: string;
    address: string;

    pharmacy: string;

    medicine: string;
    purpose: string;

    type: PrescriptionType;

    status: PrescriptionStatus;
    decision: PrescriptionDecision;

    isRead: boolean;

    patientId: number | null;

    createdAt: string;
    decisionAt: string | null;
    completedAt: string | null;

    rejectionReason: string | null;
}


/*
    Tämä perustuu vanhan EpiVet-version
    näkyvään reseptipalkkioon.

    TODO:
    Varmista nykyinen hinta EpiVetiltä
    ennen tuotantokäyttöä.
*/

export const PRESCRIPTION_FEE =
    "40 €";


export const prescriptions:
    PrescriptionRequest[] = [

    {
        id: 1,

        pet:
            "Hertta",

        species:
            "Koira",

        applicant:
            "Testi Asiakas",

        phone:
            "050 123 4567",

        address:
            "Testitie 1, 02780 Espoo",

        pharmacy:
            "Esimerkkiapteekki",

        medicine:
            "Esimerkkilääke 10 mg",

        purpose:
            "Aiemmin määrätyn lääkityksen jatkaminen.",

        type:
            "renewal",

        status:
            "pending",

        decision:
            "pending",

        isRead:
            false,

        patientId:
            101,

        createdAt:
            "01.10.2026 klo 09.42",

        decisionAt:
            null,

        completedAt:
            null,

        rejectionReason:
            null
    },


    {
        id: 2,

        pet:
            "Roki",

        species:
            "Koira",

        applicant:
            "Malliasiakas",

        phone:
            "040 555 1234",

        address:
            "Esimerkkikatu 10, 02100 Espoo",

        pharmacy:
            "Toinen esimerkkiapteekki",

        medicine:
            "Toinen esimerkkilääke 20 mg",

        purpose:
            "Pitkäaikaisen lääkityksen jatkaminen.",

        type:
            "new",

        status:
            "processing",

        decision:
            "approved",

        isRead:
            true,

        patientId:
            201,

        createdAt:
            "30.09.2026 klo 16.18",

        decisionAt:
            "01.10.2026 klo 08.51",

        completedAt:
            null,

        rejectionReason:
            null
    },


    {
        id: 3,

        pet:
            "Nelli",

        species:
            "Koira",

        applicant:
            "Esimerkki Omistaja",

        phone:
            "045 777 8899",

        address:
            "Kauklahdentie 100, 02780 Espoo",

        pharmacy:
            "Kolmas esimerkkiapteekki",

        medicine:
            "Kolmas esimerkkilääke 5 mg",

        purpose:
            "Lääkityksen uusinta.",

        type:
            "renewal",

        status:
            "completed",

        decision:
            "approved",

        isRead:
            true,

        patientId:
            301,

        createdAt:
            "29.09.2026 klo 13.24",

        decisionAt:
            "29.09.2026 klo 14.02",

        completedAt:
            "30.09.2026 klo 10.17",

        rejectionReason:
            null
    },


    {
        id: 4,

        pet:
            "Misu",

        species:
            "Kissa",

        applicant:
            "Testi Asiakas",

        phone:
            "050 123 4567",

        address:
            "Testitie 1, 02780 Espoo",

        pharmacy:
            "Esimerkkiapteekki",

        medicine:
            "Esimerkkivalmiste",

        purpose:
            "Asiakkaan ilmoittama lääkitystarve.",

        type:
            "new",

        status:
            "completed",

        decision:
            "rejected",

        isRead:
            true,

        patientId:
            102,

        createdAt:
            "28.09.2026 klo 18.41",

        decisionAt:
            "29.09.2026 klo 09.10",

        completedAt:
            "29.09.2026 klo 09.10",

        rejectionReason:
            "Lääkitys vaatii eläinlääkärin tutkimuksen ennen reseptin määräämistä."
    }

];


export const getStatusLabel = (
    status: PrescriptionStatus
): string => {

    const labels:
        Record<
            PrescriptionStatus,
            string
        > = {

        pending:
            "Odottaa päätöstä",

        processing:
            "Käsittelyssä",

        completed:
            "Käsitelty"
    };


    return labels[
        status
    ];
};


export const getDecisionLabel = (
    decision: PrescriptionDecision
): string => {

    const labels:
        Record<
            PrescriptionDecision,
            string
        > = {

        pending:
            "Odottaa päätöstä",

        approved:
            "Hyväksytty",

        rejected:
            "Hylätty"
    };


    return labels[
        decision
    ];
};


export const getPrescriptionTypeLabel = (
    type: PrescriptionType
): string => {

    return type === "renewal"
        ? "Uusinta"
        : "Uusi resepti";
};


export const getCurrentDateTime =
    (): string => {

        const now =
            new Date();


        const date =
            new Intl.DateTimeFormat(
                "fi-FI",
                {
                    day:
                        "2-digit",

                    month:
                        "2-digit",

                    year:
                        "numeric"
                }
            ).format(
                now
            );


        const time =
            new Intl.DateTimeFormat(
                "fi-FI",
                {
                    hour:
                        "2-digit",

                    minute:
                        "2-digit"
                }
            ).format(
                now
            );


        return `${date} klo ${time}`;
    };