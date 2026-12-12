/*
    EPIVET ADMIN

    Admin-puolen TypeScript entry point.
*/


import {
    renderLogin
} from "./components/login/loginForm.js";


import {
    renderSidebar
} from "./components/sidebar.js";


import {
    renderTopbar
} from "./components/topbar.js";


import {
    renderDashboard
} from "./components/dashboard/dashboard.js";


import {
    renderAppointments
} from "./components/appointments/appointments.js";


import {
    renderCustomers
} from "./components/customers/customers.js";


import {
    renderVisit
} from "./components/visit/visit.js";


import {
    renderPrescriptions
} from "./components/prescriptions/prescriptions.js";


const renderAdminLayout = (): void => {
    const sidebar =
        document.getElementById(
            "adminSidebar"
        );


    if (!sidebar) {
        return;
    }


    renderSidebar();
};


const renderDashboardPage = (): void => {
    const dashboard =
        document.getElementById(
            "dashboardPage"
        );


    if (!dashboard) {
        return;
    }


    renderTopbar(
        "Hallintapaneeli",
        "EpiVet Admin",
        {
            showUser: true
        }
    );


    renderDashboard();
};


const renderAppointmentsPage = (): void => {
    const appointmentsPage =
        document.getElementById(
            "appointmentsPage"
        );


    if (!appointmentsPage) {
        return;
    }


    renderTopbar(
        "Ajanvaraukset",
        "Kalenteri",
        {
            action: {
                id:
                    "newAppointmentButton",

                label:
                    "+ Uusi ajanvaraus"
            }
        }
    );


    renderAppointments();
};


const renderCustomersPage = (): void => {
    const customersPage =
        document.getElementById(
            "customersPage"
        );


    if (!customersPage) {
        return;
    }


    renderTopbar(
        "Asiakkaat",
        "Potilaskortisto"
    );


    renderCustomers();
};


const renderVisitPage = (): void => {
    const visitPage =
        document.getElementById(
            "visitPage"
        );


    if (!visitPage) {
        return;
    }


    renderTopbar(
        "Uusi käyntikertomus",
        "Käyntikertomus"
    );


    renderVisit();
};


const renderPrescriptionsPage = (): void => {
    const prescriptionsPage =
        document.getElementById(
            "prescriptionsPage"
        );


    if (!prescriptionsPage) {
        return;
    }


    /*
        Vanhan EpiVet Adminin reseptisivulla
        topbarissa ei ollut käyttäjäkorttia.
    */

    renderTopbar(
        "Reseptipyynnöt",
        "Reseptit"
    );


    renderPrescriptions();
};


const initializeAdmin = (): void => {
    renderLogin();

    renderAdminLayout();

    renderDashboardPage();

    renderAppointmentsPage();

    renderCustomersPage();

    renderVisitPage();

    renderPrescriptionsPage();
};


initializeAdmin();