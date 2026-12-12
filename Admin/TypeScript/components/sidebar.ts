/*
    ADMIN SIDEBAR

    Luo Admin-puolen yhteisen
    sivupalkin ja navigaation.
*/


type AdminPage =
    | "dashboard"
    | "appointments"
    | "customers"
    | "visit"
    | "prescriptions";


interface NavigationItem {
    page: AdminPage;
    label: string;
    icon: string;
    href: string;
}


const navigationItems:
    NavigationItem[] = [

    {
        page: "dashboard",
        label: "Hallintapaneeli",
        icon: "⌂",
        href: "../Dashboard/dashboard.html"
    },

    {
        page: "appointments",
        label: "Ajanvaraukset",
        icon: "◷",
        href: "../Appointments/appointments.html"
    },

    {
        page: "customers",
        label: "Potilaskortisto",
        icon: "♡",
        href: "../Customers/customers.html"
    },

    {
        page: "visit",
        label: "Uusi käyntikertomus",
        icon: "+",
        href: "../Visit/visit.html"
    },

    {
        page: "prescriptions",
        label: "Reseptipyynnöt",
        icon: "Rx",
        href: "../Prescriptions/prescriptions.html"
    }

];


const getCurrentPage =
    (): AdminPage => {

        const path =
            window.location.pathname
                .toLowerCase();


        if (
            path.includes(
                "appointments"
            )
        ) {
            return "appointments";
        }


        if (
            path.includes(
                "customers"
            )
        ) {
            return "customers";
        }


        if (
            path.includes(
                "visit"
            )
        ) {
            return "visit";
        }


        if (
            path.includes(
                "prescriptions"
            )
        ) {
            return "prescriptions";
        }


        return "dashboard";
    };


const createBrand =
    (): HTMLAnchorElement => {

        const brand =
            document.createElement(
                "a"
            );


        brand.className =
            "admin-brand";


        brand.href =
            "../Dashboard/dashboard.html";


        const logo =
            document.createElement(
                "img"
            );


        logo.src =
            "../../../images/logo-white.png";


        logo.alt =
            "EpiVet logo";


        const text =
            document.createElement(
                "div"
            );


        const name =
            document.createElement(
                "strong"
            );


        name.textContent =
            "EpiVet";


        const admin =
            document.createElement(
                "span"
            );


        admin.textContent =
            "Admin";


        text.append(
            name,
            admin
        );


        brand.append(
            logo,
            text
        );


        return brand;
    };


const createNavigation =
    (): HTMLElement => {

        const navigation =
            document.createElement(
                "nav"
            );


        navigation.className =
            "admin-nav";


        navigation.setAttribute(
            "aria-label",
            "Admin navigaatio"
        );


        const currentPage =
            getCurrentPage();


        navigationItems.forEach(
            (item) => {

                const link =
                    document.createElement(
                        "a"
                    );


                link.href =
                    item.href;


                if (
                    item.page
                    === currentPage
                ) {

                    link.classList.add(
                        "active"
                    );


                    link.setAttribute(
                        "aria-current",
                        "page"
                    );
                }


                const icon =
                    document.createElement(
                        "span"
                    );


                icon.className =
                    "nav-icon";


                icon.textContent =
                    item.icon;


                icon.setAttribute(
                    "aria-hidden",
                    "true"
                );


                const label =
                    document.createElement(
                        "span"
                    );


                label.textContent =
                    item.label;


                link.append(
                    icon,
                    label
                );


                navigation.appendChild(
                    link
                );
            }
        );


        return navigation;
    };


const createSidebarBottom =
    (): HTMLDivElement => {

        const container =
            document.createElement(
                "div"
            );


        container.className =
            "admin-sidebar-bottom";


        const customerSite =
            document.createElement(
                "a"
            );


        customerSite.href =
            "../../../Customer/HTML/Homepage/index.html";


        customerSite.target =
            "_blank";


        customerSite.rel =
            "noopener noreferrer";


        customerSite.textContent =
            "Avaa verkkosivusto";


        const logout =
            document.createElement(
                "a"
            );


        logout.href =
            "../Login/login.html";


        logout.textContent =
            "Kirjaudu ulos";


        container.append(
            customerSite,
            logout
        );


        return container;
    };


export const renderSidebar =
    (): void => {

        const target =
            document.getElementById(
                "adminSidebar"
            );


        if (
            !target
        ) {
            return;
        }


        const sidebar =
            document.createElement(
                "aside"
            );


        sidebar.className =
            "admin-sidebar";


        sidebar.append(
            createBrand(),
            createNavigation(),
            createSidebarBottom()
        );


        target.appendChild(
            sidebar
        );
    };