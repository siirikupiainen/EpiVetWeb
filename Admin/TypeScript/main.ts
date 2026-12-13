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
    renderNewCustomer
} from "./components/customers/newCustomer.js";


import {
    renderOwner
} from "./components/customers/owner.js";


import {
    getCurrentOwner
} from "./components/customers/ownerData.js";


import {
    renderPatient
} from "./components/customers/patient.js";


import {
    getCurrentPatientContext
} from "./components/customers/patientData.js";


import {
    renderVisit
} from "./components/visit/visit.js";


import {
    renderPrescriptions
} from "./components/prescriptions/prescriptions.js";


/* =====================================
   SHARED LAYOUT
===================================== */

const renderAdminLayout =
    (): void => {

        const sidebar =
            document.getElementById(
                "adminSidebar"
            );


        if (
            !sidebar
        ) {
            return;
        }


        renderSidebar();
    };


/* =====================================
   DASHBOARD
===================================== */

const renderDashboardPage =
    (): void => {

        const page =
            document.getElementById(
                "dashboardPage"
            );


        if (
            !page
        ) {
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


/* =====================================
   APPOINTMENTS
===================================== */

const renderAppointmentsPage =
    (): void => {

        const page =
            document.getElementById(
                "appointmentsPage"
            );


        if (
            !page
        ) {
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


/* =====================================
   CUSTOMERS
===================================== */

const renderCustomersPage =
    (): void => {

        const page =
            document.getElementById(
                "customersPage"
            );


        if (
            !page
        ) {
            return;
        }


        renderTopbar(
            "Asiakkaat",
            "Potilaskortisto"
        );


        renderCustomers();
    };


/* =====================================
   NEW CUSTOMER
===================================== */

const renderNewCustomerPage =
    (): void => {

        const page =
            document.getElementById(
                "newCustomerPage"
            );


        if (
            !page
        ) {
            return;
        }


        renderTopbar(
            "Uusi asiakas",
            "Potilaskortisto"
        );


        renderNewCustomer();
    };


/* =====================================
   OWNER
===================================== */

const renderOwnerPage =
    (): void => {

        const page =
            document.getElementById(
                "ownerPage"
            );


        if (
            !page
        ) {
            return;
        }


        const owner =
            getCurrentOwner();


        renderTopbar(
            owner
                ? owner.name
                : "Omistajaa ei löytynyt",
            "Potilaskortisto"
        );


        renderOwner();
    };


/* =====================================
   PATIENT
===================================== */

const renderPatientPage =
    (): void => {

        const page =
            document.getElementById(
                "patientPage"
            );


        if (
            !page
        ) {
            return;
        }


        const context =
            getCurrentPatientContext();


        if (
            context
        ) {

            renderTopbar(
                context.patient.name,
                "Potilaskortti",
                {
                    action: {
                        id:
                            "newPatientVisitButton",

                        label:
                            "+ Uusi käyntikertomus"
                    }
                }
            );


            document
                .getElementById(
                    "newPatientVisitButton"
                )
                ?.addEventListener(
                    "click",
                    () => {

                        window.location.href =
                            `../Visit/visit.html?patientId=${context.patient.id}`;
                    }
                );

        } else {

            renderTopbar(
                "Potilasta ei löytynyt",
                "Potilaskortti"
            );
        }


        renderPatient();
    };


/* =====================================
   VISIT
===================================== */

const renderVisitPage =
    (): void => {

        const page =
            document.getElementById(
                "visitPage"
            );


        if (
            !page
        ) {
            return;
        }


        renderTopbar(
            "Uusi käyntikertomus",
            "Käyntikertomus"
        );


        renderVisit();
    };


/* =====================================
   PRESCRIPTIONS
===================================== */

const renderPrescriptionsPage =
    (): void => {

        const page =
            document.getElementById(
                "prescriptionsPage"
            );


        if (
            !page
        ) {
            return;
        }


        renderTopbar(
            "Reseptipyynnöt",
            "Reseptit"
        );


        renderPrescriptions();
    };


/* =====================================
   INITIALIZE
===================================== */

const initializeAdmin =
    (): void => {

        renderLogin();

        renderAdminLayout();

        renderDashboardPage();

        renderAppointmentsPage();

        renderCustomersPage();

        renderNewCustomerPage();

        renderOwnerPage();

        renderPatientPage();

        renderVisitPage();

        renderPrescriptionsPage();
    };


initializeAdmin();