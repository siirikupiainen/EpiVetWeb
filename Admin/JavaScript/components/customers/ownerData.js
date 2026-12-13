/*
    OWNER DATA

    Omistajakortin nykyisen omistajan
    hakeminen URL-parametrin perusteella.

    Sisältää lisäksi omistajan yhteisen
    käyntihistorian ja laskutuksen testidataa.

    TODO:
    Korvaa testidata myöhemmin backendin API-datalla.
*/
import { customers } from "./customersData.js";
/* =====================================
   TEST VISITS
===================================== */
const ownerVisits = [
    {
        id: 1,
        ownerId: 1,
        patientId: 101,
        patientName: "Hertta",
        date: "24.09.2026",
        reason: "Kontrollikäynti",
        veterinarian: "Erno Miettinen"
    },
    {
        id: 2,
        ownerId: 1,
        patientId: 101,
        patientName: "Hertta",
        date: "12.06.2026",
        reason: "Rokotus",
        veterinarian: "Erno Miettinen"
    },
    {
        id: 3,
        ownerId: 1,
        patientId: 102,
        patientName: "Misu",
        date: "13.12.2026",
        reason: "Hammastarkastus",
        veterinarian: "Erno Miettinen"
    },
    {
        id: 4,
        ownerId: 2,
        patientId: 201,
        patientName: "Roki",
        date: "15.08.2026",
        reason: "Vastaanotto",
        veterinarian: "Erno Miettinen"
    }
];
/* =====================================
   TEST INVOICES
===================================== */
const ownerInvoices = [
    {
        id: 1,
        ownerId: 1,
        invoiceNumber: "1042",
        patientId: 102,
        patientName: "Misu",
        visitId: 3,
        issueDate: "13.12.2026",
        dueDate: "27.12.2026",
        total: 125,
        status: "open"
    },
    {
        id: 2,
        ownerId: 1,
        invoiceNumber: "1031",
        patientId: 101,
        patientName: "Hertta",
        visitId: 1,
        issueDate: "24.09.2026",
        dueDate: "08.10.2026",
        total: 89,
        status: "paid"
    }
];
/* =====================================
   TEST PAYMENTS
===================================== */
const ownerPayments = [
    {
        id: 1,
        ownerId: 1,
        invoiceId: 2,
        paidAt: "10.10.2026",
        amount: 89,
        method: "Korttimaksu"
    }
];
/* =====================================
   OWNER
===================================== */
const getOwnerIdFromUrl = () => {
    const parameters = new URLSearchParams(window.location.search);
    const value = parameters.get("ownerId");
    if (value === null) {
        return null;
    }
    const id = Number(value);
    if (Number.isNaN(id)) {
        return null;
    }
    return id;
};
export const getCurrentOwner = () => {
    const ownerId = getOwnerIdFromUrl();
    if (ownerId === null) {
        return customers[0]
            ?? null;
    }
    return customers.find((owner) => owner.id
        === ownerId) ?? null;
};
/* =====================================
   OWNER VISITS
===================================== */
export const getOwnerVisits = (ownerId) => {
    return ownerVisits
        .filter((visit) => visit.ownerId
        === ownerId)
        .sort((a, b) => {
        const [aDay, aMonth, aYear] = a.date
            .split(".")
            .map(Number);
        const [bDay, bMonth, bYear] = b.date
            .split(".")
            .map(Number);
        const aTime = new Date(aYear, aMonth - 1, aDay).getTime();
        const bTime = new Date(bYear, bMonth - 1, bDay).getTime();
        return bTime - aTime;
    });
};
/* =====================================
   INVOICES
===================================== */
export const getOwnerInvoices = (ownerId) => {
    return ownerInvoices.filter((invoice) => invoice.ownerId
        === ownerId);
};
export const getOwnerPayments = (ownerId) => {
    return ownerPayments.filter((payment) => payment.ownerId
        === ownerId);
};
/* =====================================
   BILLING SUMMARY
===================================== */
export const getOwnerOpenBalance = (ownerId) => {
    return getOwnerInvoices(ownerId)
        .filter((invoice) => invoice.status
        !== "paid")
        .reduce((total, invoice) => total
        + invoice.total, 0);
};
export const getOwnerOverdueBalance = (ownerId) => {
    return getOwnerInvoices(ownerId)
        .filter((invoice) => invoice.status
        === "overdue")
        .reduce((total, invoice) => total
        + invoice.total, 0);
};
export const getLatestOwnerPayment = (ownerId) => {
    const payments = getOwnerPayments(ownerId);
    if (payments.length === 0) {
        return null;
    }
    return payments[payments.length - 1];
};
/* =====================================
   LABELS
===================================== */
export const getInvoiceStatusLabel = (status) => {
    const labels = {
        open: "Avoin",
        paid: "Maksettu",
        overdue: "Erääntynyt"
    };
    return labels[status];
};
export const formatEuro = (value) => {
    return new Intl.NumberFormat("fi-FI", {
        style: "currency",
        currency: "EUR"
    }).format(value);
};
