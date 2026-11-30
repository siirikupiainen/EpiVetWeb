/*
    FOOTER COMPONENT

    Luo sivuston yhteisen footerin.
    Footer sisältää EpiVet-brändin, sivulinkit,
    yhteystiedot ja sosiaalisen median linkit.
*/


interface FooterLink {
    label: string;
    href: string;
}


const pageLinks: FooterLink[] = [
    {
        label: "Meistä",
        href: "../About/about.html",
    },
    {
        label: "Palvelut & Hinnasto",
        href: "../Services/services.html",
    },
    {
        label: "Henkilökunta",
        href: "../Staff/staff.html",
    },
    {
        label: "Ohjeet",
        href: "#",
    },
    {
        label: "Yhteystiedot",
        href: "../Contact/contact.html",
    },
];


const createFooterLink = (
    linkData: FooterLink
): HTMLAnchorElement => {
    const link =
        document.createElement("a");

    link.href =
        linkData.href;

    link.textContent =
        linkData.label;

    return link;
};


export const renderFooter = (): void => {
    const footerContainer =
        document.getElementById("siteFooter");

    if (!footerContainer) {
        return;
    }


    /* FOOTER */

    const footer =
        document.createElement("footer");

    footer.className =
        "site-footer";


    /* FOOTER GRID */

    const footerGrid =
        document.createElement("div");

    footerGrid.className =
        "container footer-grid";


    /* BRAND */

    const brand =
        document.createElement("div");

    brand.className =
        "footer-brand";

    const logo =
        document.createElement("img");

    logo.src =
        "../../../images/logo-white.png";

    logo.alt =
        "EpiVet logo";

    const brandName =
        document.createElement("h3");

    brandName.textContent =
        "EpiVet";

    const brandText =
        document.createElement("p");

    brandText.textContent =
        "Eläinlääkäripalvelut ammattitaidolla ja välittäen.";

    brand.append(
        logo,
        brandName,
        brandText
    );


    /* PAGE LINKS */

    const pages =
        document.createElement("div");

    pages.className =
        "footer-column";

    const pagesTitle =
        document.createElement("h4");

    pagesTitle.textContent =
        "Sivut";

    pages.appendChild(
        pagesTitle
    );

    pageLinks.forEach((pageLink) => {
        pages.appendChild(
            createFooterLink(pageLink)
        );
    });


    /* CONTACT */

    const contact =
        document.createElement("div");

    contact.className =
        "footer-column";

    const contactTitle =
        document.createElement("h4");

    contactTitle.textContent =
        "Yhteystiedot";

    const phone =
        document.createElement("p");

    phone.textContent =
        "050 4787 291";

    const email =
        document.createElement("p");

    email.textContent =
        "toimisto@epivet.fi";

    const oddWeekHours =
        document.createElement("p");

    oddWeekHours.textContent =
        "Parittomilla viikoilla\nMa, Ke, Pe 9.15–14.00";

    const evenWeekHours =
        document.createElement("p");

    evenWeekHours.textContent =
        "Parillisilla viikoilla\nMa–To 9.15–14.00";

    contact.append(
        contactTitle,
        phone,
        email,
        oddWeekHours,
        evenWeekHours
    );


    /* SOCIAL MEDIA */

    const social =
        document.createElement("div");

    social.className =
        "footer-column";

    const socialTitle =
        document.createElement("h4");

    socialTitle.textContent =
        "Seuraa";

    const instagram =
        document.createElement("a");

    instagram.href =
        "https://www.instagram.com/epivet_oy/";

    instagram.textContent =
        "Instagram";

    instagram.target =
        "_blank";

    instagram.rel =
        "noopener noreferrer";

    const facebook =
        document.createElement("a");

    facebook.href =
        "https://www.facebook.com/epivetoy/?locale=fi_FI";

    facebook.textContent =
        "Facebook";

    facebook.target =
        "_blank";

    facebook.rel =
        "noopener noreferrer";

    social.append(
        socialTitle,
        instagram,
        facebook
    );


    /* BUILD FOOTER */

    footerGrid.append(
        brand,
        pages,
        contact,
        social
    );

    footer.appendChild(
        footerGrid
    );

    footerContainer.appendChild(
        footer
    );
};