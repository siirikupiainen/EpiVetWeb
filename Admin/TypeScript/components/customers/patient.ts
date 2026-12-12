/*
    PATIENT PAGE

    Varsinaisen eläinpotilaan
    potilaskorttinäkymä.

    Potilaskortti kuuluu Customers-
    eli Potilaskortisto-kokonaisuuteen.
*/


import {
    getCurrentPatientContext,
    getPatientVisits
} from "./patientData.js";


import type {
    PatientVisitSummary
} from "./patientData.js";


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
        "patient-section-actions";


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
   VISIT DETAILS MODAL
===================================== */

const openVisitDetails = (
    visit: PatientVisitSummary
): void => {

    const backdrop =
        document.createElement(
            "div"
        );


    backdrop.className =
        "patient-modal-backdrop";


    const modal =
        document.createElement(
            "div"
        );


    modal.className =
        "patient-modal";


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
        "patient-modal-header";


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
        visit.date;


    const title =
        document.createElement(
            "h2"
        );


    title.textContent =
        visit.reason;


    heading.append(
        eyebrow,
        title
    );


    const closeButton =
        document.createElement(
            "button"
        );


    closeButton.type =
        "button";


    closeButton.className =
        "patient-modal-close";


    closeButton.setAttribute(
        "aria-label",
        "Sulje"
    );


    closeButton.textContent =
        "×";


    closeButton.addEventListener(
        "click",
        close
    );


    header.append(
        heading,
        closeButton
    );


    const information =
        document.createElement(
            "div"
        );


    information.className =
        "patient-visit-details";


    information.append(
        createInfoCard(
            "Päivämäärä",
            visit.date
        ),

        createInfoCard(
            "Eläinlääkäri",
            visit.veterinarian
        )
    );


    const report =
        document.createElement(
            "section"
        );


    report.className =
        "patient-visit-text";


    const reportHeading =
        document.createElement(
            "h3"
        );


    reportHeading.textContent =
        "Käyntikertomus";


    const reportText =
        document.createElement(
            "p"
        );


    reportText.textContent =
        visit.report;


    report.append(
        reportHeading,
        reportText
    );


    const medicines =
        document.createElement(
            "section"
        );


    medicines.className =
        "patient-visit-text";


    const medicinesHeading =
        document.createElement(
            "h3"
        );


    medicinesHeading.textContent =
        "Lääkkeet";


    const medicinesText =
        document.createElement(
            "p"
        );


    medicinesText.textContent =
        visit.medicines;


    medicines.append(
        medicinesHeading,
        medicinesText
    );


    modal.append(
        header,
        information,
        report,
        medicines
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
   VISIT HISTORY
===================================== */

const createVisitHistory = (
    patientId: number
): HTMLElement => {

    const wrapper =
        document.createElement(
            "div"
        );


    wrapper.className =
        "admin-table-wrapper";


    const visits =
        getPatientVisits(
            patientId
        );


    if (
        visits.length === 0
    ) {

        const empty =
            document.createElement(
                "div"
            );


        empty.className =
            "patient-empty-history";


        const heading =
            document.createElement(
                "strong"
            );


        heading.textContent =
            "Ei käyntikertomuksia";


        const text =
            document.createElement(
                "p"
            );


        text.textContent =
            "Potilaalle ei ole vielä kirjattu käyntikertomuksia.";


        empty.append(
            heading,
            text
        );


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
        "admin-table";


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
        "Käynnin syy",
        "Eläinlääkäri",
        ""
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
        (visit) => {

            const row =
                document.createElement(
                    "tr"
                );


            const date =
                document.createElement(
                    "td"
                );


            date.textContent =
                visit.date;


            const reason =
                document.createElement(
                    "td"
                );


            reason.textContent =
                visit.reason;


            const veterinarian =
                document.createElement(
                    "td"
                );


            veterinarian.textContent =
                visit.veterinarian;


            const actionCell =
                document.createElement(
                    "td"
                );


            const open =
                document.createElement(
                    "button"
                );


            open.type =
                "button";


            open.className =
                "patient-table-link";


            open.textContent =
                "Avaa →";


            open.addEventListener(
                "click",
                () => {

                    openVisitDetails(
                        visit
                    );
                }
            );


            actionCell.appendChild(
                open
            );


            row.append(
                date,
                reason,
                veterinarian,
                actionCell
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

export const renderPatient =
    (): void => {

        const page =
            document.getElementById(
                "patientPage"
            );


        if (
            !page
        ) {
            return;
        }


        const context =
            getCurrentPatientContext();


        if (
            !context
        ) {
            return;
        }


        const {
            owner,
            patient
        } = context;


        const back =
            document.createElement(
                "a"
            );


        back.href =
            `owner.html?ownerId=${owner.id}`;


        back.className =
            "admin-text-link patient-back-link";


        back.textContent =
            `← Takaisin omistajaan: ${owner.name}`;


        page.appendChild(
            back
        );


        const basicSection =
            document.createElement(
                "section"
            );


        basicSection.className =
            "admin-section";


        const basicHeader =
            createSectionHeader(
                "Perustiedot",
                patient.name
            );


        basicSection.appendChild(
            basicHeader.element
        );


        const basicGrid =
            document.createElement(
                "div"
            );


        basicGrid.className =
            "admin-info-grid";


        basicGrid.append(
            createInfoCard(
                "Laji",
                patient.species
            ),

            createInfoCard(
                "Rotu",
                patient.breed
            ),

            createInfoCard(
                "Syntymäaika",
                patient.birthDate
            ),

            createInfoCard(
                "Sukupuoli",
                patient.sex
            ),

            createInfoCard(
                "Paino",
                patient.weight
            ),

            createInfoCard(
                "Vakuutus",
                patient.insurance
                || "-"
            )
        );


        basicSection.appendChild(
            basicGrid
        );


        const ownerSection =
            document.createElement(
                "section"
            );


        ownerSection.className =
            "admin-section";


        const ownerHeader =
            createSectionHeader(
                "Omistaja",
                owner.name
            );


        const ownerLink =
            document.createElement(
                "a"
            );


        ownerLink.href =
            `owner.html?ownerId=${owner.id}`;


        ownerLink.className =
            "admin-text-link";


        ownerLink.textContent =
            "Avaa omistaja →";


        ownerHeader.actions.appendChild(
            ownerLink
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


        const historySection =
            document.createElement(
                "section"
            );


        historySection.className =
            "admin-section";


        const historyHeader =
            createSectionHeader(
                "Historia",
                "Käyntikertomukset"
            );


        const newVisit =
            document.createElement(
                "a"
            );


        newVisit.href =
            `../Visit/visit.html?patientId=${patient.id}`;


        newVisit.className =
            "admin-button admin-button-primary";


        newVisit.textContent =
            "+ Uusi käyntikertomus";


        historyHeader.actions.appendChild(
            newVisit
        );


        historySection.append(
            historyHeader.element,
            createVisitHistory(
                patient.id
            )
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
            "Testidata";


        const warningText =
            document.createElement(
                "p"
            );


        warningText.textContent =
            "Tämän sivun tiedot ovat vain käyttöliittymän kehittämistä varten eivätkä tallennu tietokantaan.";


        warning.append(
            warningHeading,
            warningText
        );


        page.append(
            basicSection,
            ownerSection,
            historySection,
            warning
        );
    };