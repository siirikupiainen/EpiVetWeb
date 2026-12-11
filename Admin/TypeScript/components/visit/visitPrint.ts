/*
    VISIT PRINT

    Käyntikertomuksen tulosteen esikatselu
    ja tulostamista varten rakennettava dokumentti.
*/


import type {
    VisitDraft
} from "./visitForm.js";


export interface VisitPrintController {
    element: HTMLElement;

    show:
        (
            draft: VisitDraft
        ) => void;

    hide:
        () => void;

    print:
        (
            draft: VisitDraft
        ) => void;
}


/* =====================================
   DATE
===================================== */

const formatFinnishDate = (
    isoDate: string
): string => {

    if (
        !isoDate
    ) {
        return "-";
    }


    const [
        year,
        month,
        day
    ] = isoDate
        .split("-");


    return `${day}.${month}.${year}`;
};


/* =====================================
   HELPERS
===================================== */

const createInfoRow = (
    labelText: string
): {
    row: HTMLParagraphElement;
    value: HTMLSpanElement;
} => {

    const row =
        document.createElement(
            "p"
        );


    const label =
        document.createElement(
            "strong"
        );


    label.textContent =
        `${labelText}: `;


    const value =
        document.createElement(
            "span"
        );


    row.append(
        label,
        value
    );


    return {
        row,
        value
    };
};


const createTextSection = (
    title: string
): {
    section: HTMLElement;
    value: HTMLParagraphElement;
} => {

    const section =
        document.createElement(
            "section"
        );


    section.className =
        "print-text-block";


    const heading =
        document.createElement(
            "h3"
        );


    heading.textContent =
        `${title}:`;


    const value =
        document.createElement(
            "p"
        );


    section.append(
        heading,
        value
    );


    return {
        section,
        value
    };
};


/* =====================================
   PREVIEW
===================================== */

export const createVisitPrintPreview =
    (): VisitPrintController => {

        const section =
            document.createElement(
                "section"
            );


        section.className =
            "print-preview-section visit-hidden";


        const toolbar =
            document.createElement(
                "div"
            );


        toolbar.className =
            "print-preview-toolbar";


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
            "Tulosteen esikatselu";


        const heading =
            document.createElement(
                "h2"
            );


        heading.textContent =
            "Käyntikertomus";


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
            "admin-button admin-button-secondary";


        closeButton.textContent =
            "Sulje esikatselu";


        toolbar.append(
            headingContainer,
            closeButton
        );


        /* DOCUMENT */

        const documentElement =
            document.createElement(
                "article"
            );


        documentElement.className =
            "visit-print-document";


        const documentHeader =
            document.createElement(
                "header"
            );


        documentHeader.className =
            "print-document-header";


        const logo =
            document.createElement(
                "img"
            );


        logo.src =
            "../../../images/logo-black.png";


        logo.alt =
            "EpiVet logo";


        logo.className =
            "print-logo";


        const company =
            document.createElement(
                "div"
            );


        company.className =
            "print-company";


        const companyName =
            document.createElement(
                "strong"
            );


        companyName.textContent =
            "EpiVet Oy";


        const printDate =
            document.createElement(
                "span"
            );


        company.append(
            companyName,
            printDate
        );


        documentHeader.append(
            logo,
            company
        );


        /* OWNER */

        const ownerBlock =
            document.createElement(
                "section"
            );


        ownerBlock.className =
            "print-info-block";


        const ownerName =
            createInfoRow(
                "Omistajan nimi"
            );


        const ownerPhone =
            createInfoRow(
                "Puhelin"
            );


        const ownerAddress =
            createInfoRow(
                "Osoite"
            );


        const ownerEmail =
            createInfoRow(
                "Sähköposti"
            );


        ownerBlock.append(
            ownerName.row,
            ownerPhone.row,
            ownerAddress.row,
            ownerEmail.row
        );


        /* PATIENT */

        const patientBlock =
            document.createElement(
                "section"
            );


        patientBlock.className =
            "print-info-block print-pet-data";


        const patient =
            createInfoRow(
                "Lemmikin laji/nimi"
            );


        const birthDate =
            createInfoRow(
                "Synt.aika"
            );


        const weight =
            createInfoRow(
                "Paino"
            );


        const breed =
            createInfoRow(
                "Rotu"
            );


        const sex =
            createInfoRow(
                "Sukupuoli"
            );


        const insurance =
            createInfoRow(
                "Vakuutus"
            );


        patientBlock.append(
            patient.row,
            birthDate.row,
            weight.row,
            breed.row,
            sex.row,
            insurance.row
        );


        /* TEXT */

        const reason =
            createTextSection(
                "Käynnin syy"
            );


        const report =
            createTextSection(
                "Käyntikertomus"
            );


        const medicines =
            createTextSection(
                "Käytetyt lääkkeet"
            );


        /* FOOTER */

        const footer =
            document.createElement(
                "footer"
            );


        footer.className =
            "print-document-footer";


        const footerCompany =
            document.createElement(
                "p"
            );


        footerCompany.textContent =
            "EpiVet Oy";


        const veterinarian =
            document.createElement(
                "p"
            );


        footer.append(
            footerCompany,
            veterinarian
        );


        documentElement.append(
            documentHeader,
            ownerBlock,
            patientBlock,
            reason.section,
            report.section,
            medicines.section,
            footer
        );


        section.append(
            toolbar,
            documentElement
        );


        const update = (
            draft: VisitDraft
        ): void => {

            printDate.textContent =
                formatFinnishDate(
                    draft.date
                );


            ownerName.value.textContent =
                draft.ownerName
                || "-";


            ownerPhone.value.textContent =
                draft.ownerPhone
                || "-";


            ownerAddress.value.textContent =
                draft.ownerAddress
                || "-";


            ownerEmail.value.textContent =
                draft.ownerEmail
                || "-";


            patient.value.textContent =
                (
                    draft.species
                    &&
                    draft.petName
                )
                    ? `${draft.species}, ${draft.petName}`
                    : draft.species
                    || draft.petName
                    || "-";


            birthDate.value.textContent =
                draft.birthDate
                || "-";


            weight.value.textContent =
                draft.weight
                || "-";


            breed.value.textContent =
                draft.breed
                || "-";


            sex.value.textContent =
                draft.sex
                || "-";


            insurance.value.textContent =
                draft.insurance
                || "-";


            reason.value.textContent =
                draft.reason
                || "-";


            report.value.textContent =
                draft.report
                || "-";


            medicines.value.textContent =
                draft.medicines
                || "Ei kirjattuja lääkkeitä.";


            veterinarian.textContent =
                draft.veterinarian
                || "-";
        };


        const show = (
            draft: VisitDraft
        ): void => {

            update(
                draft
            );


            section.classList.remove(
                "visit-hidden"
            );


            section.scrollIntoView(
                {
                    behavior:
                        "smooth",

                    block:
                        "start"
                }
            );
        };


        const hide = (): void => {

            section.classList.add(
                "visit-hidden"
            );
        };


        const print = (
            draft: VisitDraft
        ): void => {

            update(
                draft
            );


            section.classList.remove(
                "visit-hidden"
            );


            window.print();
        };


        closeButton.addEventListener(
            "click",
            hide
        );


        return {
            element:
                section,

            show:
                show,

            hide:
                hide,

            print:
                print
        };
    };