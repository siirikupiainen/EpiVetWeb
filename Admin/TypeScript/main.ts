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
        "Hallintapaneeli"
    );

    renderDashboard();
};


const initializeAdmin = (): void => {
    renderLogin();

    renderAdminLayout();

    renderDashboardPage();
};


initializeAdmin();