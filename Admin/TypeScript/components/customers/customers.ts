/*
    CUSTOMERS PAGE

    Potilaskortiston asiakaslista,
    haku ja uuden asiakkaan lisääminen.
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


import {
    openNewCustomerModal
} from "./customersModal.js";


const openCustomerPreview = (
    customer: Customer
): void => {
    const backdrop =
        document.createElement(
            "div"
        );


    backdrop.className =
        "customer-modal-backdrop";


    const modal =
        document.createElement(
            "div"
        );


    modal.className =
        "customer-modal";


    const close = (): void => {
        backdrop.remove();
    };


    const header =
        document.createElement(
            "div"
        );


    header.className =
        "customer-modal-header";


    const headingContainer =
        document.createElement(
            "div"
        );


    const eyebrow =
        document.createElement(
            "p"
        );


    eyebrow.className =
        "admin-eyebrow";


    eyebrow.textContent =
        "Asiakas";


    const heading =
        document.createElement(
            "h2"
        );


    heading.textContent =
        customer.name;


    headingContainer.append(
        eyebrow,
        heading
    );


    const closeButton =
        document.createElement(
            "button"
        );


    closeButton.type =
        "button";


    closeButton.className =
        "customer-modal-close";


    closeButton.textContent =
        "×";


    closeButton.setAttribute(
        "aria-label",
        "Sulje"
    );


    closeButton.addEventListener(
        "click",
        close
    );


    header.append(
        headingContainer,
        closeButton
    );


    const information =
        document.createElement(
            "div"
        );


    information.className =
        "customer-preview-grid";


    const values = [
        [
            "Puhelin",
            customer.phone
        ],
        [
            "Sähköposti",
            customer.email
        ],
        [
            "Osoite",
            customer.address
        ],
        [
            "Lemmikkejä",
            String(
                customer.pets.length
            )
        ]
    ];


    values.forEach(
        ([labelText, valueText]) => {
            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "customer-preview-card";


            const label =
                document.createElement(
                    "span"
                );


            label.textContent =
                labelText;


            const value =
                document.createElement(
                    "strong"
                );


            value.textContent =
                valueText;


            card.append(
                label,
                value
            );


            information.appendChild(
                card
            );
        }
    );


    const petsHeading =
        document.createElement(
            "h3"
        );


    petsHeading.className =
        "customer-preview-pets-heading";


    petsHeading.textContent =
        "Lemmikit";


    const pets =
        document.createElement(
            "div"
        );


    pets.className =
        "customer-preview-pets";


    customer.pets.forEach(
        (pet) => {
            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "customer-preview-pet";


            const name =
                document.createElement(
                    "strong"
                );


            name.textContent =
                pet.name;


            const species =
                document.createElement(
                    "span"
                );


            species.textContent =
                pet.species;


            card.append(
                name,
                species
            );


            pets.appendChild(
                card
            );
        }
    );


    const notice =
        document.createElement(
            "p"
        );


    notice.className =
        "customer-preview-notice";


    notice.textContent =
        "Varsinainen omistajan ja potilaiden korttinäkymä rakennetaan seuraavaksi.";


    modal.append(
        header,
        information,
        petsHeading,
        pets,
        notice
    );


    backdrop.appendChild(
        modal
    );


    backdrop.addEventListener(
        "click",
        (event) => {
            if (
                event.target
                === backdrop
            ) {
                close();
            }
        }
    );


    document.body.appendChild(
        backdrop
    );
};


export const renderCustomers = (): void => {
    const page =
        document.getElementById(
            "customersPage"
        );


    if (!page) {
        return;
    }


    /* PAGE DESCRIPTION */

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


    /* TOOLBAR */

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
            "button"
        );


    addButton.type =
        "button";


    addButton.className =
        "admin-button admin-button-primary";


    addButton.textContent =
        "+ Uusi asiakas";


    toolbar.append(
        search,
        addButton
    );


    /* COLUMN HEADERS */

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


    /* LIST */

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


    const warning =
        document.createElement(
            "div"
        );


    warning.className =
        "admin-demo-warning";


    const warningHeading =
        document.createElement(
            "strong"
        );


    warningHeading.textContent =
        "Kehitysversio";


    const warningText =
        document.createElement(
            "p"
        );


    warningText.textContent =
        "Sivulla käytetään tällä hetkellä vain testitietoja. Tiedot eivät vielä tallennu tietokantaan.";


    warning.append(
        warningHeading,
        warningText
    );


    page.append(
        heading,
        toolbar,
        listHead,
        list,
        empty,
        warning
    );


    const refresh = (): void => {
        const filtered =
            filterCustomers(
                customers,
                searchInput.value
            );


        renderCustomerList(
            list,
            empty,
            filtered,
            openCustomerPreview
        );
    };


    searchInput.addEventListener(
        "input",
        refresh
    );


    addButton.addEventListener(
        "click",
        () => {
            openNewCustomerModal(
                refresh
            );
        }
    );


    refresh();
};