/*
    OWNER PAGE

    Omistajan oma korttinäkymä.

    Näyttää:
    - omistajan tiedot
    - lemmikit
    - kaikkien lemmikkien käyntihistorian
    - maksujen ja laskutuksen yhteenvedon
*/


import {
    getCurrentOwner,
    getInvoiceStatusLabel,
    getLatestOwnerPayment,
    getOwnerInvoices,
    getOwnerOpenBalance,
    getOwnerOverdueBalance,
    getOwnerVisits,
    formatEuro
} from "./ownerData.js";


import type {
    Customer,
    PetSummary
} from "./customersData.js";


import type {
    OwnerInvoice,
    OwnerVisitSummary
} from "./ownerData.js";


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


    card.setAttribute(
        "aria-label",
        `Avaa potilaskortti: ${pet.name}`
    );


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


    information.textContent =
        details.join(
            " · "
        );


    content.append(
        name,
        information
    );


    if (
        pet.birthDate
    ) {

        const birthDate =
            document.createElement(
                "span"
            );


        birthDate.textContent =
            pet.birthDate;


        content.appendChild(
            birthDate
        );
    }


    card.append(
        icon,
        content
    );


    return card;
};


/* =====================================
   VISIT HISTORY
===================================== */

const createVisitHistory = (
    ownerId: number
): HTMLElement => {

    const wrapper =
        document.createElement(
            "div"
        );


    wrapper.className =
        "owner-table-wrapper";


    const visits =
        getOwnerVisits(
            ownerId
        );


    if (
        visits.length === 0
    ) {

        const empty =
            document.createElement(
                "div"
            );


        empty.className =
            "owner-empty-state";


        empty.textContent =
            "Asiakkaalla ei ole vielä käyntihistoriaa.";


        wrapper.appendChild(
            empty
        );


        return wrapper;
    }


    const table =
        document.createElement(
            "table"
        );


    table.className =
        "owner-table";


    const head =
        document.createElement(
            "thead"
        );


    const headRow =
        document.createElement(
            "tr"
        );


    [
        "Päivämäärä",
        "Lemmikki",
        "Käynnin syy",
        "Eläinlääkäri"
    ].forEach(
        (text) => {

            const cell =
                document.createElement(
                    "th"
                );


            cell.textContent =
                text;


            headRow.appendChild(
                cell
            );
        }
    );


    head.appendChild(
        headRow
    );


    const body =
        document.createElement(
            "tbody"
        );


    visits.forEach(
        (
            visit:
                OwnerVisitSummary
        ) => {

            const row =
                document.createElement(
                    "tr"
                );


            row.className =
                "owner-table-row";


            row.tabIndex =
                0;


            const openPatient =
                (): void => {

                    window.location.href =
                        `patient.html?patientId=${visit.patientId}`;
                };


            row.addEventListener(
                "click",
                openPatient
            );


            row.addEventListener(
                "keydown",
                (event) => {

                    if (
                        event.key
                            === "Enter"
                        ||
                        event.key
                            === " "
                    ) {

                        event.preventDefault();

                        openPatient();
                    }
                }
            );


            [
                visit.date,
                visit.patientName,
                visit.reason,
                visit.veterinarian
            ].forEach(
                (text) => {

                    const cell =
                        document.createElement(
                            "td"
                        );


                    cell.textContent =
                        text;


                    row.appendChild(
                        cell
                    );
                }
            );


            body.appendChild(
                row
            );
        }
    );


    table.append(
        head,
        body
    );


    wrapper.appendChild(
        table
    );


    return wrapper;
};


/* =====================================
   INVOICE TABLE
===================================== */

const createInvoiceTable = (
    ownerId: number
): HTMLElement => {

    const wrapper =
        document.createElement(
            "div"
        );


    wrapper.className =
        "owner-table-wrapper";


    const invoices =
        getOwnerInvoices(
            ownerId
        );


    if (
        invoices.length === 0
    ) {

        const empty =
            document.createElement(
                "div"
            );


        empty.className =
            "owner-empty-state";


        empty.textContent =
            "Asiakkaalla ei ole laskuja.";


        wrapper.appendChild(
            empty
        );


        return wrapper;
    }


    const table =
        document.createElement(
            "table"
        );


    table.className =
        "owner-table";


    const head =
        document.createElement(
            "thead"
        );


    const headRow =
        document.createElement(
            "tr"
        );


    [
        "Lasku",
        "Päivä",
        "Lemmikki",
        "Summa",
        "Eräpäivä",
        "Tila"
    ].forEach(
        (text) => {

            const cell =
                document.createElement(
                    "th"
                );


            cell.textContent =
                text;


            headRow.appendChild(
                cell
            );
        }
    );


    head.appendChild(
        headRow
    );


    const body =
        document.createElement(
            "tbody"
        );


    invoices.forEach(
        (
            invoice:
                OwnerInvoice
        ) => {

            const row =
                document.createElement(
                    "tr"
                );


            const values = [
                `#${invoice.invoiceNumber}`,
                invoice.issueDate,
                invoice.patientName,
                formatEuro(
                    invoice.total
                ),
                invoice.dueDate
            ];


            values.forEach(
                (text) => {

                    const cell =
                        document.createElement(
                            "td"
                        );


                    cell.textContent =
                        text;


                    row.appendChild(
                        cell
                    );
                }
            );


            const statusCell =
                document.createElement(
                    "td"
                );


            const status =
                document.createElement(
                    "span"
                );


            status.className =
                `invoice-status invoice-status-${invoice.status}`;


            status.textContent =
                getInvoiceStatusLabel(
                    invoice.status
                );


            statusCell.appendChild(
                status
            );


            row.appendChild(
                statusCell
            );


            body.appendChild(
                row
            );
        }
    );


    table.append(
        head,
        body
    );


    wrapper.appendChild(
        table
    );


    return wrapper;
};


/* =====================================
   PAGE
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
       OWNER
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
        "admin-button admin-button-secondary owner-edit-button";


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


    petsSection.appendChild(
        pets
    );


    /* =====================================
       VISIT HISTORY
    ===================================== */

    const visitSection =
        document.createElement(
            "section"
        );


    visitSection.className =
        "admin-section";


    const visitHeader =
        createSectionHeader(
            "Historia",
            "Käyntihistoria"
        );


    visitSection.append(
        visitHeader.element,
        createVisitHistory(
            owner.id
        )
    );


    /* =====================================
       BILLING
    ===================================== */

    const billingSection =
        document.createElement(
            "section"
        );


    billingSection.className =
        "admin-section";


    const billingHeader =
        createSectionHeader(
            "Laskutus",
            "Maksut ja laskutus"
        );


    billingSection.appendChild(
        billingHeader.element
    );


    const latestPayment =
        getLatestOwnerPayment(
            owner.id
        );


    const billingSummary =
        document.createElement(
            "div"
        );


    billingSummary.className =
        "billing-summary";


    billingSummary.append(
        createInfoCard(
            "Avoin saldo",
            formatEuro(
                getOwnerOpenBalance(
                    owner.id
                )
            )
        ),

        createInfoCard(
            "Erääntynyt",
            formatEuro(
                getOwnerOverdueBalance(
                    owner.id
                )
            )
        ),

        createInfoCard(
            "Viimeisin maksu",
            latestPayment
                ? `${formatEuro(latestPayment.amount)} · ${latestPayment.paidAt}`
                : "-"
        )
    );


    billingSection.append(
        billingSummary,
        createInvoiceTable(
            owner.id
        )
    );


    page.append(
        ownerSection,
        petsSection,
        visitSection,
        billingSection
    );
};


/* =====================================
   RENDER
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
            return;
        }


        renderOwnerContent(
            page,
            owner
        );
    };