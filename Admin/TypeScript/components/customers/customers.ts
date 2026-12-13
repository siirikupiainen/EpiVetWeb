/*
    CUSTOMERS PAGE

    Potilaskortiston asiakaslista ja haku.

    Asiakkaan klikkaaminen avaa suoraan
    omistajan oman korttinäkymän.
*/


import {
    customers
} from "./customersData.js";


import type {
    Customer
} from "./customersData.js";


import {
    filterCustomers,
    renderCustomerList
} from "./customersList.js";


/* =====================================
   OWNER NAVIGATION
===================================== */

const openOwner = (
    owner: Customer
): void => {

    window.location.href =
        `owner.html?ownerId=${owner.id}`;
};


/* =====================================
   PAGE
===================================== */

export const renderCustomers =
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


        /* =====================================
           PAGE HEADING
        ===================================== */

        const heading =
            document.createElement(
                "section"
            );


        heading.className =
            "customers-heading";


        const eyebrow =
            document.createElement(
                "p"
            );


        eyebrow.className =
            "admin-eyebrow";


        eyebrow.textContent =
            "Potilaskortisto";


        const title =
            document.createElement(
                "h2"
            );


        title.textContent =
            "Asiakkaat";


        const description =
            document.createElement(
                "p"
            );


        description.textContent =
            "Hae asiakas nimellä, puhelinnumerolla, sähköpostilla tai lemmikin nimellä.";


        heading.append(
            eyebrow,
            title,
            description
        );


        /* =====================================
           TOOLBAR
        ===================================== */

        const toolbar =
            document.createElement(
                "section"
            );


        toolbar.className =
            "customers-toolbar";


        const search =
            document.createElement(
                "div"
            );


        search.className =
            "customers-search";


        const searchLabel =
            document.createElement(
                "label"
            );


        searchLabel.htmlFor =
            "customerSearch";


        searchLabel.className =
            "customers-search-label";


        searchLabel.textContent =
            "Hae asiakasta";


        const searchInput =
            document.createElement(
                "input"
            );


        searchInput.type =
            "search";


        searchInput.id =
            "customerSearch";


        searchInput.className =
            "customers-search-input";


        searchInput.placeholder =
            "Nimi, puhelin, sähköposti tai lemmikin nimi...";


        searchInput.autocomplete =
            "off";


        search.append(
            searchLabel,
            searchInput
        );


        const addButton =
            document.createElement(
                "a"
            );


        addButton.href =
            "new-customer.html";


        addButton.className =
            "admin-button admin-button-primary";


        addButton.textContent =
            "+ Uusi asiakas";


        toolbar.append(
            search,
            addButton
        );


        /* =====================================
           COLUMN HEADERS
        ===================================== */

        const listHead =
            document.createElement(
                "div"
            );


        listHead.className =
            "customers-list-head";


        [
            "Omistaja",
            "Puhelin",
            "Sähköposti",
            "Lemmikit"
        ].forEach(
            (text) => {

                const span =
                    document.createElement(
                        "span"
                    );


                span.textContent =
                    text;


                listHead.appendChild(
                    span
                );
            }
        );


        /* =====================================
           LIST
        ===================================== */

        const list =
            document.createElement(
                "section"
            );


        list.className =
            "customers-list";


        const empty =
            document.createElement(
                "div"
            );


        empty.className =
            "customers-empty customers-hidden";


        const emptyHeading =
            document.createElement(
                "strong"
            );


        emptyHeading.textContent =
            "Asiakkaita ei löytynyt";


        const emptyText =
            document.createElement(
                "p"
            );


        emptyText.textContent =
            "Tarkista hakusana tai lisää uusi asiakas.";


        empty.append(
            emptyHeading,
            emptyText
        );


        page.append(
            heading,
            toolbar,
            listHead,
            list,
            empty
        );


        /* =====================================
           REFRESH
        ===================================== */

        const refresh =
            (): void => {

                const filtered =
                    filterCustomers(
                        customers,
                        searchInput.value
                    );


                renderCustomerList(
                    list,
                    empty,
                    filtered,
                    openOwner
                );
            };


        searchInput.addEventListener(
            "input",
            refresh
        );


        refresh();
    };