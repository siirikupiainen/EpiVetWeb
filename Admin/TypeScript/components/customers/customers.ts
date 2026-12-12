/*
    CUSTOMERS PAGE

    Potilaskortiston asiakaslista,
    haku ja uuden asiakkaan lisääminen.
*/


import {
    customers
} from "./customersData.js";


import type {
    Customer,
    PetSummary
} from "./customersData.js";


import {
    filterCustomers,
    renderCustomerList
} from "./customersList.js";


import {
    openNewCustomerModal
} from "./customersModal.js";


/* =====================================
   NAVIGATION
===================================== */

const openOwner = (
    owner: Customer
): void => {

    window.location.href =
        `owner.html?ownerId=${owner.id}`;
};


const openPatient = (
    pet: PetSummary
): void => {

    window.location.href =
        `patient.html?patientId=${pet.id}`;
};


/* =====================================
   CUSTOMER PREVIEW
===================================== */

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


    modal.setAttribute(
        "role",
        "dialog"
    );


    modal.setAttribute(
        "aria-modal",
        "true"
    );


    const close =
        (): void => {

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
        (
            [
                labelText,
                valueText
            ]
        ) => {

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


    /* OWNER BUTTON */

    const ownerActions =
        document.createElement(
            "div"
        );


    ownerActions.className =
        "customer-preview-owner-actions";


    const openOwnerButton =
        document.createElement(
            "button"
        );


    openOwnerButton.type =
        "button";


    openOwnerButton.className =
        "admin-button admin-button-secondary";


    openOwnerButton.textContent =
        "Avaa omistajakortti";


    openOwnerButton.addEventListener(
        "click",
        () => {

            openOwner(
                customer
            );
        }
    );


    ownerActions.appendChild(
        openOwnerButton
    );


    /* PETS */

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
                    "button"
                );


            card.type =
                "button";


            card.className =
                "customer-preview-pet customer-preview-pet-button";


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


            const action =
                document.createElement(
                    "span"
                );


            action.className =
                "customer-preview-pet-action";


            action.textContent =
                "Avaa potilaskortti →";


            card.append(
                name,
                species,
                action
            );


            card.addEventListener(
                "click",
                () => {

                    openPatient(
                        pet
                    );
                }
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
        "Valitse omistajakortti tai lemmikin potilaskortti.";


    modal.append(
        header,
        information,
        ownerActions,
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