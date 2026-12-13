/*
    VISIT PAGE

    Koordinoi uuden käyntikertomuksen
    omistajahakua, potilasvalintaa,
    lomaketta ja tulostetta.

    Jos sivulle tullaan potilaskortilta
    patientId-parametrilla, omistaja ja
    potilas valitaan automaattisesti.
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
   URL PATIENT
===================================== */

interface PatientSelection {
    owner: Customer;
    pet: PetSummary;
}


const getPatientIdFromUrl =
    (): number | null => {

        const parameters =
            new URLSearchParams(
                window.location.search
            );


        const value =
            parameters.get(
                "patientId"
            );


        if (
            value === null
        ) {
            return null;
        }


        const patientId =
            Number(
                value
            );


        if (
            Number.isNaN(
                patientId
            )
        ) {
            return null;
        }


        return patientId;
    };


const getPatientSelectionFromUrl =
    (): PatientSelection | null => {

        const patientId =
            getPatientIdFromUrl();


        if (
            patientId === null
        ) {
            return null;
        }


        for (
            const owner
            of customers
        ) {

            const pet =
                owner.pets.find(
                    (currentPet) =>
                        currentPet.id
                        === patientId
                );


            if (
                pet
            ) {

                return {
                    owner:
                        owner,

                    pet:
                        pet
                };
            }
        }


        return null;
    };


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


    /* =====================================
       PAGE HEADING
    ===================================== */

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
        "Käyntikertomus";


    const heading =
        document.createElement(
            "h2"
        );


    heading.textContent =
        "Uusi käyntikertomus";


    const description =
        document.createElement(
            "p"
        );


    description.textContent =
        "Valitse potilas ja kirjaa käynnin tiedot.";


    pageHeading.append(
        eyebrow,
        heading,
        description
    );


    /* =====================================
       OWNER PANEL
    ===================================== */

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


    /* =====================================
       PET PANEL
    ===================================== */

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


    /* =====================================
       PRINT
    ===================================== */

    const printPreview =
        createVisitPrintPreview();


    /* =====================================
       FORM CONTROLLER
    ===================================== */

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

                        formController.setStatus(
                            "Käyntikertomus on valmis käyttöliittymässä. Tietokantatallennus lisätään backend-vaiheessa.",
                            "success"
                        );
                    }
            }
        );


    /* =====================================
       FORM PANEL
    ===================================== */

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


    /* =====================================
       OWNER SELECTION
    ===================================== */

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


    /* =====================================
       PET SELECTION
    ===================================== */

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
    };


    /* =====================================
       SEARCH
    ===================================== */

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


    /* =====================================
       PAGE
    ===================================== */

    page.append(
        pageHeading,
        ownerPanel,
        petPanel,
        formPanel,
        printPreview.element
    );


    /* =====================================
       AUTOMATIC PATIENT SELECTION
    ===================================== */

    const automaticSelection =
        getPatientSelectionFromUrl();


    if (
        automaticSelection
    ) {

        selectedOwner =
            automaticSelection.owner;


        selectedPet =
            automaticSelection.pet;


        searchInput.value =
            selectedOwner.name;


        renderSelectedOwner(
            ownerResults,
            selectedOwner
        );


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


        petPanel.classList.remove(
            "visit-hidden"
        );


        formPanel.classList.remove(
            "visit-hidden"
        );


        /*
            Potilaskortilta tullessa
            käyttäjä viedään suoraan
            käyntikertomuksen lomakkeeseen.
        */

        formPanel.scrollIntoView(
            {
                behavior:
                    "smooth",

                block:
                    "start"
            }
        );
    }
};