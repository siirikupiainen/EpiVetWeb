/*
    OWNER DATA

    Omistajakortin nykyisen omistajan
    hakeminen URL-parametrin perusteella.

    Sisältää lisäksi omistajan yhteisen
    käyntihistorian ja laskutuksen testidataa.

    TODO:
    Korvaa testidata myöhemmin backendin API-datalla.
*/


import {
    customers
} from "./customersData.js";


import type {
    Customer
} from "./customersData.js";


export interface OwnerVisitSummary {
    id: number;
    ownerId: number;
    patientId: number;

    patientName: string;

    date: string;
    reason: string;
    veterinarian: string;
}


export type InvoiceStatus =
    | "open"
    | "paid"
    | "overdue";


export interface OwnerInvoice {
    id: number;
    ownerId: number;

    invoiceNumber: string;

    patientId: number | null;
    patientName: string;

    visitId: number | null;

    issueDate: string;
    dueDate: string;

    total: number;

    status: InvoiceStatus;
}


export interface OwnerPayment {
    id: number;
    ownerId: number;

    invoiceId: number;

    paidAt: string;
    amount: number;

    method: string;
}


/* =====================================
   TEST VISITS
===================================== */

const ownerVisits:
    OwnerVisitSummary[] = [

    {
        id: 1,

        ownerId: 1,
        patientId: 101,

        patientName:
            "Hertta",

        date:
            "24.09.2026",

        reason:
            "Kontrollikäynti",

        veterinarian:
            "Erno Miettinen"
    },


    {
        id: 2,

        ownerId: 1,
        patientId: 101,

        patientName:
            "Hertta",

        date:
            "12.06.2026",

        reason:
            "Rokotus",

        veterinarian:
            "Erno Miettinen"
    },


    {
        id: 3,

        ownerId: 1,
        patientId: 102,

        patientName:
            "Misu",

        date:
            "13.12.2026",

        reason:
            "Hammastarkastus",

        veterinarian:
            "Erno Miettinen"
    },


    {
        id: 4,

        ownerId: 2,
        patientId: 201,

        patientName:
            "Roki",

        date:
            "15.08.2026",

        reason:
            "Vastaanotto",

        veterinarian:
            "Erno Miettinen"
    }

];


/* =====================================
   TEST INVOICES
===================================== */

const ownerInvoices:
    OwnerInvoice[] = [

    {
        id: 1,

        ownerId: 1,

        invoiceNumber:
            "1042",

        patientId:
            102,

        patientName:
            "Misu",

        visitId:
            3,

        issueDate:
            "13.12.2026",

        dueDate:
            "27.12.2026",

        total:
            125,

        status:
            "open"
    },


    {
        id: 2,

        ownerId: 1,

        invoiceNumber:
            "1031",

        patientId:
            101,

        patientName:
            "Hertta",

        visitId:
            1,

        issueDate:
            "24.09.2026",

        dueDate:
            "08.10.2026",

        total:
            89,

        status:
            "paid"
    }

];


/* =====================================
   TEST PAYMENTS
===================================== */

const ownerPayments:
    OwnerPayment[] = [

    {
        id: 1,

        ownerId: 1,

        invoiceId:
            2,

        paidAt:
            "10.10.2026",

        amount:
            89,

        method:
            "Korttimaksu"
    }

];


/* =====================================
   OWNER
===================================== */

const getOwnerIdFromUrl =
    (): number | null => {

        const parameters =
            new URLSearchParams(
                window.location.search
            );


        const value =
            parameters.get(
                "ownerId"
            );


        if (
            value === null
        ) {
            return null;
        }


        const id =
            Number(
                value
            );


        if (
            Number.isNaN(id)
        ) {
            return null;
        }


        return id;
    };


export const getCurrentOwner =
    (): Customer | null => {

        const ownerId =
            getOwnerIdFromUrl();


        if (
            ownerId === null
        ) {
            return customers[0]
                ?? null;
        }


        return customers.find(
            (owner) =>
                owner.id
                === ownerId
        ) ?? null;
    };


/* =====================================
   OWNER VISITS
===================================== */

export const getOwnerVisits = (
    ownerId: number
): OwnerVisitSummary[] => {

    return ownerVisits
        .filter(
            (visit) =>
                visit.ownerId
                === ownerId
        )
        .sort(
            (a, b) => {

                const [
                    aDay,
                    aMonth,
                    aYear
                ] = a.date
                    .split(".")
                    .map(Number);


                const [
                    bDay,
                    bMonth,
                    bYear
                ] = b.date
                    .split(".")
                    .map(Number);


                const aTime =
                    new Date(
                        aYear,
                        aMonth - 1,
                        aDay
                    ).getTime();


                const bTime =
                    new Date(
                        bYear,
                        bMonth - 1,
                        bDay
                    ).getTime();


                return bTime - aTime;
            }
        );
};


/* =====================================
   INVOICES
===================================== */

export const getOwnerInvoices = (
    ownerId: number
): OwnerInvoice[] => {

    return ownerInvoices.filter(
        (invoice) =>
            invoice.ownerId
            === ownerId
    );
};


export const getOwnerPayments = (
    ownerId: number
): OwnerPayment[] => {

    return ownerPayments.filter(
        (payment) =>
            payment.ownerId
            === ownerId
    );
};


/* =====================================
   BILLING SUMMARY
===================================== */

export const getOwnerOpenBalance = (
    ownerId: number
): number => {

    return getOwnerInvoices(
        ownerId
    )
        .filter(
            (invoice) =>
                invoice.status
                !== "paid"
        )
        .reduce(
            (
                total,
                invoice
            ) =>
                total
                + invoice.total,
            0
        );
};


export const getOwnerOverdueBalance = (
    ownerId: number
): number => {

    return getOwnerInvoices(
        ownerId
    )
        .filter(
            (invoice) =>
                invoice.status
                === "overdue"
        )
        .reduce(
            (
                total,
                invoice
            ) =>
                total
                + invoice.total,
            0
        );
};


export const getLatestOwnerPayment = (
    ownerId: number
): OwnerPayment | null => {

    const payments =
        getOwnerPayments(
            ownerId
        );


    if (
        payments.length === 0
    ) {
        return null;
    }


    return payments[
        payments.length - 1
    ];
};


/* =====================================
   LABELS
===================================== */

export const getInvoiceStatusLabel = (
    status: InvoiceStatus
): string => {

    const labels:
        Record<
            InvoiceStatus,
            string
        > = {

        open:
            "Avoin",

        paid:
            "Maksettu",

        overdue:
            "Erääntynyt"
    };


    return labels[
        status
    ];
};


export const formatEuro = (
    value: number
): string => {

    return new Intl.NumberFormat(
        "fi-FI",
        {
            style:
                "currency",

            currency:
                "EUR"
        }
    ).format(
        value
    );
};