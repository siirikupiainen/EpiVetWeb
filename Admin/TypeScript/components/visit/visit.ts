/*
    VISIT PAGE

    Koordinoi uuden käyntikertomuksen
    omistajahakua, potilasvalintaa,
    lomaketta ja tulostetta.
*/


import {
    customers
} from "../customers/customersData.js";


import type {
    Customer,
    PetSummary
} from "../customers/customersData.js";


import {
    filterVisitOwners,
    renderOwnerResults,
    renderOwnerStartState,
    renderPetSelection,
    renderSelectedOwner
} from "./visitSearch.js";


import {
    createVisitForm
} from "./visitForm.js";


import type {
    VisitFormController
} from "./visitForm.js";


import {
    createVisitPrintPreview
} from "./visitPrint.js";


/* =====================================
   PANEL HELPERS
===================================== */

const createPanelHeader = (
    step: string,
    title: string,
    description: string
): HTMLDivElement => {

    const header =
        document.createElement(
            "div"
        );


    header.className =
        "visit-panel-header";


    const stepElement =
        document.createElement(
            "div"
        );


    stepElement.className =
        "visit-step";


    stepElement.textContent =
        step;


    const content =
        document.createElement(
            "div"
        );


    const heading =
        document.createElement(
            "h3"
        );


    heading.textContent =
        title;


    const text =
        document.createElement(
            "p"
        );


    text.textContent =
        description;


    content.append(
        heading,
        text
    );


    header.append(
        stepElement,
        content
    );


    return header;
};


/* =====================================
   PAGE
===================================== */

export const renderVisit = (): void => {

    const page =
        document.getElementById(
            "visitPage"
        );


    if (
        !page
    ) {
        return;
    }


    let selectedOwner:
        Customer | null =
        null;


    let selectedPet:
        PetSummary | null =
        null;


    /* PAGE HEADING */

    const pageHeading =
        document.createElement(
            "section"
        );


    pageHeading.className =
        "visit-page-heading";


    const eyebrow =
        document.createElement(
            "p"
        );


    eyebrow.className =
        "admin-eyebrow";


    eyebrow.textContent =
        "Vaihe 1";


    const heading =
        document.createElement(
            "h2"
        );


    heading.textContent =
        "Valitse potilas";


    const description =
        document.createElement(
            "p"
        );


    description.textContent =
        "Hae omistaja ja valitse sen jälkeen oikea lemmikki.";


    pageHeading.append(
        eyebrow,
        heading,
        description
    );


    /* OWNER PANEL */

    const ownerPanel =
        document.createElement(
            "section"
        );


    ownerPanel.className =
        "visit-panel";


    ownerPanel.appendChild(
        createPanelHeader(
            "1",
            "Hae omistaja",
            "Hae nimellä tai puhelinnumerolla."
        )
    );


    const searchWrapper =
        document.createElement(
            "div"
        );


    searchWrapper.className =
        "owner-search-wrapper";


    const searchLabel =
        document.createElement(
            "label"
        );


    searchLabel.htmlFor =
        "visitOwnerSearch";


    searchLabel.textContent =
        "Omistajan haku";


    const searchInput =
        document.createElement(
            "input"
        );


    searchInput.type =
        "search";


    searchInput.id =
        "visitOwnerSearch";


    searchInput.placeholder =
        "Kirjoita omistajan nimi tai puhelinnumero...";


    searchInput.autocomplete =
        "off";


    searchWrapper.append(
        searchLabel,
        searchInput
    );


    const ownerResults =
        document.createElement(
            "div"
        );


    ownerResults.className =
        "owner-search-results";


    renderOwnerStartState(
        ownerResults
    );


    ownerPanel.append(
        searchWrapper,
        ownerResults
    );


    /* PET PANEL */

    const petPanel =
        document.createElement(
            "section"
        );


    petPanel.className =
        "visit-panel visit-hidden";


    petPanel.appendChild(
        createPanelHeader(
            "2",
            "Valitse lemmikki",
            "Valitun omistajan lemmikit näkyvät tässä."
        )
    );


    const petList =
        document.createElement(
            "div"
        );


    petList.className =
        "pet-selection-grid";


    petPanel.appendChild(
        petList
    );


    /* PRINT */

    const printPreview =
        createVisitPrintPreview();


    /* FORM CONTROLLER */

    let formController:
        VisitFormController;


    formController =
        createVisitForm(
            {
                onPreview:
                    (draft) => {

                        printPreview.show(
                            draft
                        );

                    },

                onPrint:
                    (draft) => {

                        printPreview.print(
                            draft
                        );

                    },

                onSubmit:
                    () => {

                        /*
                            Oikea tallennus tehdään
                            myöhemmin backendin kautta.
                        */

                        formController.setStatus(
                            "Käyntikertomus on valmis käyttöliittymässä. Tietokantatallennus lisätään backend-vaiheessa.",
                            "success"
                        );

                    }
            }
        );


    /* FORM PANEL */

    const formPanel =
        document.createElement(
            "section"
        );


    formPanel.className =
        "visit-panel visit-hidden";


    formPanel.appendChild(
        createPanelHeader(
            "3",
            "Käyntikertomus",
            "Omistajan ja potilaan tiedot täyttyvät automaattisesti."
        )
    );


    formPanel.appendChild(
        formController.element
    );


    /* OWNER SELECTION */

    const selectOwner = (
        owner: Customer
    ): void => {

        selectedOwner =
            owner;


        selectedPet =
            null;


        searchInput.value =
            owner.name;


        renderSelectedOwner(
            ownerResults,
            owner
        );


        renderPetSelection(
            petList,
            owner.pets,
            null,
            selectPet
        );


        petPanel.classList.remove(
            "visit-hidden"
        );


        formPanel.classList.add(
            "visit-hidden"
        );


        printPreview.hide();


        formController.reset();
    };


    /* PET SELECTION */

    const selectPet = (
        pet: PetSummary
    ): void => {

        if (
            !selectedOwner
        ) {
            return;
        }


        selectedPet =
            pet;


        renderPetSelection(
            petList,
            selectedOwner.pets,
            selectedPet.id,
            selectPet
        );


        formController.fillSelection(
            selectedOwner,
            selectedPet
        );


        formPanel.classList.remove(
            "visit-hidden"
        );


        formPanel.scrollIntoView(
            {
                behavior:
                    "smooth",

                block:
                    "start"
            }
        );
    };


    /* SEARCH */

    searchInput.addEventListener(
        "input",
        () => {

            const searchTerm =
                searchInput.value
                    .trim();


            selectedOwner =
                null;


            selectedPet =
                null;


            formController.reset();


            petPanel.classList.add(
                "visit-hidden"
            );


            formPanel.classList.add(
                "visit-hidden"
            );


            printPreview.hide();


            if (
                searchTerm === ""
            ) {

                renderOwnerStartState(
                    ownerResults
                );


                return;
            }


            const matches =
                filterVisitOwners(
                    customers,
                    searchTerm
                );


            renderOwnerResults(
                ownerResults,
                matches,
                selectOwner
            );
        }
    );


    /* DEVELOPMENT WARNING */

    const warning =
        document.createElement(
            "div"
        );


    warning.className =
        "admin-demo-warning";


    const warningTitle =
        document.createElement(
            "strong"
        );


    warningTitle.textContent =
        "Kehitysversio";


    const warningText =
        document.createElement(
            "p"
        );


    warningText.textContent =
        "Käyntikertomusta ei vielä tallenneta tietokantaan. Sivulla käytetään vain kuvitteellista testidataa.";


    warning.append(
        warningTitle,
        warningText
    );


    /* PAGE */

    page.append(
        pageHeading,
        ownerPanel,
        petPanel,
        formPanel,
        warning,
        printPreview.element
    );
};