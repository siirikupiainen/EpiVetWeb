export const renderFooter = (): void => {
    const footerContainer =
        document.getElementById("siteFooter");

    if (!footerContainer) {
        return;
    }

    const footer =
        document.createElement("footer");

    footer.className = "site-footer";

    const footerGrid =
        document.createElement("div");

    footerGrid.className =
        "container footer-grid";

    const brand =
        document.createElement("div");

    brand.className = "footer-brand";

    const logo =
        document.createElement("img");

    logo.src =
        "../../../images/logo-white.png";

    logo.alt = "EpiVet logo";

    const brandName =
        document.createElement("h3");

    brandName.textContent = "EpiVet";

    const brandText =
        document.createElement("p");

    brandText.textContent =
        "Eläinlääkäripalvelut ammattitaidolla ja välittäen.";

    brand.append(
        logo,
        brandName,
        brandText
    );

    const pages =
        document.createElement("div");

    pages.className = "footer-column";

    const pagesTitle =
        document.createElement("h4");

    pagesTitle.textContent = "Sivut";

    pages.appendChild(pagesTitle);

    const pageLinks = [
        ["Meistä", "#"],
        [
            "Palvelut & Hinnasto",
            "../Services/services.html",
        ],
        [
            "Henkilökunta",
            "../Staff/staff.html",
        ],
        ["Ohjeet", "#"],
        [
            "Yhteystiedot",
            "../Contact/contact.html",
        ],
    ];

    pageLinks.forEach(
        ([label, href]) => {
            const link =
                document.createElement("a");

            link.textContent = label;
            link.href = href;

            pages.appendChild(link);
        }
    );

    const contact =
        document.createElement("div");

    contact.className = "footer-column";

    const contactTitle =
        document.createElement("h4");

    contactTitle.textContent =
        "Yhteystiedot";

    const contactText =
        document.createElement("p");

    contactText.innerHTML = `
        050 4787 291<br>
        toimisto@epivet.fi<br>
        Parittomilla viikoilla<br>
        Ma, Ke, Pe 9.15–14.00<br><br>
        Parillisilla viikoilla<br>
        Ma–To 9.15–14.00
    `;

    contact.append(
        contactTitle,
        contactText
    );

    const social =
        document.createElement("div");

    social.className = "footer-column";

    const socialTitle =
        document.createElement("h4");

    socialTitle.textContent = "Seuraa";

    const instagram =
        document.createElement("a");

    instagram.href = "#";
    instagram.textContent =
        "Instagram";

    const facebook =
        document.createElement("a");

    facebook.href = "#";
    facebook.textContent =
        "Facebook";

    social.append(
        socialTitle,
        instagram,
        facebook
    );

    footerGrid.append(
        brand,
        pages,
        contact,
        social
    );

    footer.appendChild(footerGrid);

    footerContainer.appendChild(footer);
};