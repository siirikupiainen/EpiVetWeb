/*
    OWNER PAGE

    Omistajan oma korttinäkymä.

    Rakenne perustuu vanhaan
    EpiVet Admin owner.html -sivuun.
*/


import {
    getCurrentOwner
} from "./ownerData.js";


import type {
    Customer,
    PetSummary
} from "./customersData.js";


import {
    openAddPetModal,
    openEditOwnerModal
} from "./ownerModal.js";


/* =====================================
   INFO CARD
===================================== */

const createInfoCard = (
    labelText: string,
    valueText: string
): HTMLDivElement => {

    const card =
        document.createElement(
            "div"
        );


    card.className =
        "admin-info-card";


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
        valueText || "-";


    card.append(
        label,
        value
    );


    return card;
};


/* =====================================
   SECTION HEADER
===================================== */

const createSectionHeader = (
    eyebrowText: string,
    headingText: string
): {
    element: HTMLDivElement;
    actions: HTMLDivElement;
} => {

    const header =
        document.createElement(
            "div"
        );


    header.className =
        "admin-section-header";


    const heading =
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
        eyebrowText;


    const title =
        document.createElement(
            "h2"
        );


    title.textContent =
        headingText;


    heading.append(
        eyebrow,
        title
    );


    const actions =
        document.createElement(
            "div"
        );


    actions.className =
        "owner-section-actions";


    header.append(
        heading,
        actions
    );


    return {
        element:
            header,

        actions:
            actions
    };
};


/* =====================================
   PET CARD
===================================== */

const createPetCard = (
    pet: PetSummary
): HTMLAnchorElement => {

    const card =
        document.createElement(
            "a"
        );


    card.className =
        "owner-pet-card";


    card.href =
        `patient.html?patientId=${pet.id}`;


    const icon =
        document.createElement(
            "span"
        );


    icon.className =
        "owner-pet-symbol";


    icon.textContent =
        "♡";


    icon.setAttribute(
        "aria-hidden",
        "true"
    );


    const content =
        document.createElement(
            "div"
        );


    const name =
        document.createElement(
            "strong"
        );


    name.textContent =
        pet.name;


    const information =
        document.createElement(
            "p"
        );


    const details =
        [
            pet.species,
            pet.breed
        ].filter(
            (value) =>
                value !== ""
        );


    const firstLine =
        details.join(
            " · "
        );


    information.textContent =
        firstLine;


    if (
        pet.birthDate
    ) {

        const birthDate =
            document.createElement(
                "span"
            );


        birthDate.textContent =
            pet.birthDate;


        content.append(
            name,
            information,
            birthDate
        );

    } else {

        content.append(
            name,
            information
        );
    }


    const action =
        document.createElement(
            "span"
        );


    action.className =
        "owner-pet-open";


    action.textContent =
        "Avaa potilaskortti →";


    card.append(
        icon,
        content,
        action
    );


    return card;
};


/* =====================================
   PAGE CONTENT
===================================== */

const renderOwnerContent = (
    page: HTMLElement,
    owner: Customer
): void => {

    page.replaceChildren();


    /* BACK */

    const back =
        document.createElement(
            "a"
        );


    back.href =
        "customers.html";


    back.className =
        "admin-text-link owner-back-link";


    back.textContent =
        "← Takaisin asiakkaisiin";


    page.appendChild(
        back
    );


    /* =====================================
       OWNER INFORMATION
    ===================================== */

    const ownerSection =
        document.createElement(
            "section"
        );


    ownerSection.className =
        "admin-section";


    const ownerHeader =
        createSectionHeader(
            "Omistajan tiedot",
            owner.name
        );


    const editButton =
        document.createElement(
            "button"
        );


    editButton.type =
        "button";


    editButton.className =
        "admin-button admin-button-secondary";


    editButton.textContent =
        "Muokkaa tietoja";


    editButton.addEventListener(
        "click",
        () => {

            openEditOwnerModal(
                owner,
                () => {

                    renderOwnerContent(
                        page,
                        owner
                    );
                }
            );
        }
    );


    ownerHeader.actions.appendChild(
        editButton
    );


    ownerSection.appendChild(
        ownerHeader.element
    );


    const ownerGrid =
        document.createElement(
            "div"
        );


    ownerGrid.className =
        "admin-info-grid";


    ownerGrid.append(
        createInfoCard(
            "Puhelin",
            owner.phone
        ),

        createInfoCard(
            "Sähköposti",
            owner.email
        ),

        createInfoCard(
            "Osoite",
            owner.address
        )
    );


    ownerSection.appendChild(
        ownerGrid
    );


    /* =====================================
       PETS
    ===================================== */

    const petsSection =
        document.createElement(
            "section"
        );


    petsSection.className =
        "admin-section";


    const petsHeader =
        createSectionHeader(
            "Lemmikit",
            "Omistajan lemmikit"
        );


    const addPet =
        document.createElement(
            "button"
        );


    addPet.type =
        "button";


    addPet.className =
        "admin-button admin-button-primary";


    addPet.textContent =
        "+ Lisää lemmikki";


    addPet.addEventListener(
        "click",
        () => {

            openAddPetModal(
                owner,
                () => {

                    renderOwnerContent(
                        page,
                        owner
                    );
                }
            );
        }
    );


    petsHeader.actions.appendChild(
        addPet
    );


    petsSection.appendChild(
        petsHeader.element
    );


    const pets =
        document.createElement(
            "div"
        );


    pets.className =
        "owner-pets-grid";


    owner.pets.forEach(
        (pet) => {

            pets.appendChild(
                createPetCard(
                    pet
                )
            );
        }
    );


    if (
        owner.pets.length === 0
    ) {

        const empty =
            document.createElement(
                "div"
            );


        empty.className =
            "owner-empty-pets";


        empty.textContent =
            "Omistajalle ei ole vielä lisätty lemmikkejä.";


        pets.appendChild(
            empty
        );
    }


    petsSection.appendChild(
        pets
    );


    /* DEVELOPMENT WARNING */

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
        "Testidata";


    const warningText =
        document.createElement(
            "p"
        );


    warningText.textContent =
        "Omistajan tai lemmikin muutokset säilyvät vain nykyisen sivuistunnon ajan. Tietokantatallennus lisätään backend-vaiheessa.";


    warning.append(
        warningHeading,
        warningText
    );


    page.append(
        ownerSection,
        petsSection,
        warning
    );
};


/* =====================================
   RENDER PAGE
===================================== */

export const renderOwner =
    (): void => {

        const page =
            document.getElementById(
                "ownerPage"
            );


        if (
            !page
        ) {
            return;
        }


        const owner =
            getCurrentOwner();


        if (
            !owner
        ) {

            const notFound =
                document.createElement(
                    "div"
                );


            notFound.className =
                "owner-not-found";


            const heading =
                document.createElement(
                    "h2"
                );


            heading.textContent =
                "Omistajaa ei löytynyt";


            const text =
                document.createElement(
                    "p"
                );


            text.textContent =
                "Tarkista omistaja-ID tai palaa potilaskortistoon.";


            const back =
                document.createElement(
                    "a"
                );


            back.href =
                "customers.html";


            back.className =
                "admin-button admin-button-primary";


            back.textContent =
                "Takaisin potilaskortistoon";


            notFound.append(
                heading,
                text,
                back
            );


            page.appendChild(
                notFound
            );


            return;
        }


        renderOwnerContent(
            page,
            owner
        );
    };