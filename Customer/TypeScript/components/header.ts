/*
    HEADER COMPONENT

    Luo sivuston yhteisen headerin, EpiVet-brändin,
    navigaation ja Varaa aika -painikkeen.
    Nykyinen sivu tunnistetaan URL-polusta ja
    aktiivinen navigaatiolinkki korostetaan.
*/


type PageId =
    | "homepage"
    | "about"
    | "services"
    | "staff"
    | "instructions"
    | "contact";


interface NavigationItem {
    label: string;
    href: string;
    page: PageId;
}


const navigationItems: NavigationItem[] = [
    {
        label: "Etusivu",
        href: "../Homepage/index.html",
        page: "homepage",
    },
    {
        label: "Meistä",
        href: "../About/about.html",
        page: "about",
    },
    {
        label: "Palvelut & Hinnasto",
        href: "../Services/services.html",
        page: "services",
    },
    {
        label: "Henkilökunta",
        href: "../Staff/staff.html",
        page: "staff",
    },
    {
        label: "Ohjeet",
        href: "#",
        page: "instructions",
    },
    {
        label: "Yhteystiedot",
        href: "../Contact/contact.html",
        page: "contact",
    },
];


const getCurrentPage = (): PageId | null => {
    const path =
        window.location.pathname.toLowerCase();

    if (path.includes("/homepage/")) {
        return "homepage";
    }

    if (path.includes("/about/")) {
        return "about";
    }

    if (path.includes("/services/")) {
        return "services";
    }

    if (path.includes("/staff/")) {
        return "staff";
    }

    if (path.includes("/instructions/")) {
        return "instructions";
    }

    if (path.includes("/contact/")) {
        return "contact";
    }

    return null;
};


const createNavigationLink = (
    item: NavigationItem,
    currentPage: PageId | null
): HTMLAnchorElement => {
    const link =
        document.createElement("a");

    link.href =
        item.href;

    link.textContent =
        item.label;

    if (item.page === currentPage) {
        link.classList.add("active");

        link.setAttribute(
            "aria-current",
            "page"
        );
    }

    return link;
};


export const renderHeader = (): void => {
    const headerContainer =
        document.getElementById("siteHeader");

    if (!headerContainer) {
        return;
    }

    const currentPage =
        getCurrentPage();


    /* HEADER */

    const header =
        document.createElement("header");

    header.className =
        "site-header";


    /* HEADER LAYOUT */

    const headerInner =
        document.createElement("div");

    headerInner.className =
        "header-inner";


    /* BRAND */

    const brand =
        document.createElement("a");

    brand.className =
        "brand";

    brand.href =
        "../Homepage/index.html";

    const logo =
        document.createElement("img");

    logo.className =
        "brand-logo";

    logo.src =
        "../../../images/logo-white.png";

    logo.alt =
        "EpiVet logo";

    const brandText =
        document.createElement("span");

    brandText.className =
        "brand-text";

    brandText.textContent =
        "EpiVet";

    brand.append(
        logo,
        brandText
    );


    /* NAVIGATION */

    const navigation =
        document.createElement("nav");

    navigation.className =
        "main-nav";

    navigation.setAttribute(
        "aria-label",
        "Päänavigaatio"
    );

    navigationItems.forEach((item) => {
        navigation.appendChild(
            createNavigationLink(
                item,
                currentPage
            )
        );
    });


    /* BOOKING BUTTON */

    const bookingButton =
        document.createElement("a");

    bookingButton.className =
        "button button-primary header-cta";

    bookingButton.href =
        "#";

    bookingButton.textContent =
        "Varaa aika";


    /* BUILD HEADER */

    headerInner.append(
        brand,
        navigation,
        bookingButton
    );

    header.appendChild(
        headerInner
    );

    headerContainer.appendChild(
        header
    );
};