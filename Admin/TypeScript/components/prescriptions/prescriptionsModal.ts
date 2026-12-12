/*
    PRESCRIPTIONS MODAL

    Näyttää reseptipyynnön tiedot
    ja käsittelee hyväksynnän,
    hylkäyksen sekä valmiiksi merkitsemisen.
*/


import type {
    PrescriptionRequest
} from "./prescriptionsData.js";


import {
    getCurrentDateTime,
    getDecisionLabel,
    getPrescriptionTypeLabel,
    getStatusLabel,
    PRESCRIPTION_FEE
} from "./prescriptionsData.js";


type UpdateHandler =
    () => void;


/* =====================================
   HELPERS
===================================== */

const createCloseButton = (
    onClose: () => void
): HTMLButtonElement => {

    const button =
        document.createElement(
            "button"
        );


    button.type =
        "button";


    button.className =
        "prescription-modal-close";


    button.setAttribute(
        "aria-label",
        "Sulje"
    );


    button.textContent =
        "×";


    button.addEventListener(
        "click",
        onClose
    );


    return button;
};


const createDetail = (
    labelText: string,
    valueText: string,
    fullWidth = false
): HTMLDivElement => {

    const detail =
        document.createElement(
            "div"
        );


    detail.className =
        "prescription-detail";


    if (
        fullWidth
    ) {
        detail.classList.add(
            "prescription-detail-full"
        );
    }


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


    detail.append(
        label,
        value
    );


    return detail;
};


const createSummaryItem = (
    labelText: string,
    valueText: string,
    className: string
): HTMLDivElement => {

    const item =
        document.createElement(
            "div"
        );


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


    value.className =
        className;


    value.textContent =
        valueText;


    item.append(
        label,
        value
    );


    return item;
};


const createTimelineItem = (
    labelText: string,
    valueText:
        string | null
): HTMLDivElement => {

    const item =
        document.createElement(
            "div"
        );


    item.className =
        "prescription-timeline-item";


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
        valueText
        ?? "-";


    item.append(
        label,
        value
    );


    return item;
};


/* =====================================
   REJECTION MODAL
===================================== */

const openRejectionModal = (
    prescription:
        PrescriptionRequest,
    onUpdate:
        UpdateHandler,
    onMainModalRefresh:
        () => void
): void => {

    const backdrop =
        document.createElement(
            "div"
        );


    backdrop.className =
        "prescription-modal-backdrop";


    const modal =
        document.createElement(
            "div"
        );


    modal.className =
        "rejection-modal";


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
        "prescription-modal-header";


    const headingWrapper =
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
        "Hylkää reseptipyyntö";


    const heading =
        document.createElement(
            "h2"
        );


    heading.textContent =
        "Hylkäyksen syy";


    headingWrapper.append(
        eyebrow,
        heading
    );


    header.append(
        headingWrapper,
        createCloseButton(
            close
        )
    );


    const label =
        document.createElement(
            "label"
        );


    label.className =
        "rejection-label";


    label.htmlFor =
        "rejectionReason";


    label.textContent =
        "Kirjaa syy pyynnön hylkäämiselle";


    const textarea =
        document.createElement(
            "textarea"
        );


    textarea.id =
        "rejectionReason";


    textarea.className =
        "rejection-textarea";


    textarea.rows =
        5;


    textarea.placeholder =
        "Esim. lääkitys vaatii eläinlääkärin tutkimuksen ennen reseptin uusimista...";


    const error =
        document.createElement(
            "p"
        );


    error.className =
        "rejection-error";


    error.setAttribute(
        "role",
        "alert"
    );


    const actions =
        document.createElement(
            "div"
        );


    actions.className =
        "prescription-modal-actions";


    const cancel =
        document.createElement(
            "button"
        );


    cancel.type =
        "button";


    cancel.className =
        "admin-button admin-button-secondary";


    cancel.textContent =
        "Peruuta";


    cancel.addEventListener(
        "click",
        close
    );


    const confirm =
        document.createElement(
            "button"
        );


    confirm.type =
        "button";


    confirm.className =
        "admin-button prescription-reject-confirm";


    confirm.textContent =
        "Hylkää pyyntö";


    confirm.addEventListener(
        "click",
        () => {

            const reason =
                textarea.value
                    .trim();


            if (
                reason === ""
            ) {

                error.textContent =
                    "Kirjaa hylkäyksen syy.";


                textarea.focus();


                return;
            }


            const now =
                getCurrentDateTime();


            prescription.decision =
                "rejected";


            prescription.status =
                "completed";


            prescription.decisionAt =
                now;


            prescription.completedAt =
                now;


            prescription.rejectionReason =
                reason;


            close();


            onUpdate();


            onMainModalRefresh();
        }
    );


    actions.append(
        cancel,
        confirm
    );


    modal.append(
        header,
        label,
        textarea,
        error,
        actions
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
   MAIN MODAL
===================================== */

export const openPrescriptionModal = (
    prescription:
        PrescriptionRequest,
    onUpdate:
        UpdateHandler
): void => {

    const backdrop =
        document.createElement(
            "div"
        );


    backdrop.className =
        "prescription-modal-backdrop";


    const modal =
        document.createElement(
            "div"
        );


    modal.className =
        "prescription-modal";


    modal.setAttribute(
        "role",
        "dialog"
    );


    modal.setAttribute(
        "aria-modal",
        "true"
    );


    modal.setAttribute(
        "aria-labelledby",
        "prescriptionModalTitle"
    );


    const close =
        (): void => {

            backdrop.remove();
        };


    const renderModal =
        (): void => {

            modal.replaceChildren();


            /* HEADER */

            const header =
                document.createElement(
                    "div"
                );


            header.className =
                "prescription-modal-header";


            const headingWrapper =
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
                "Reseptipyyntö";


            const heading =
                document.createElement(
                    "h2"
                );


            heading.id =
                "prescriptionModalTitle";


            heading.textContent =
                "Reseptipyynnön tiedot";


            headingWrapper.append(
                eyebrow,
                heading
            );


            header.append(
                headingWrapper,
                createCloseButton(
                    close
                )
            );


            /* SUMMARY */

            const summary =
                document.createElement(
                    "div"
                );


            summary.className =
                "prescription-summary";


            summary.append(
                createSummaryItem(
                    "Tila",
                    getStatusLabel(
                        prescription.status
                    ),
                    `prescription-status prescription-status-${prescription.status}`
                ),

                createSummaryItem(
                    "Päätös",
                    getDecisionLabel(
                        prescription.decision
                    ),
                    `prescription-decision prescription-decision-${prescription.decision}`
                )
            );


            /* TIMELINE */

            const timeline =
                document.createElement(
                    "section"
                );


            timeline.className =
                "prescription-timeline";


            timeline.append(
                createTimelineItem(
                    "Pyyntö vastaanotettu",
                    prescription.createdAt
                ),

                createTimelineItem(
                    "Päätös tehty",
                    prescription.decisionAt
                ),

                createTimelineItem(
                    "Käsitelty",
                    prescription.completedAt
                )
            );


            /* DETAILS */

            const grid =
                document.createElement(
                    "div"
                );


            grid.className =
                "prescription-modal-grid";


            grid.append(
                createDetail(
                    "Lemmikki",
                    prescription.pet
                ),

                createDetail(
                    "Laji",
                    prescription.species
                ),

                createDetail(
                    "Hakijan nimi",
                    prescription.applicant
                ),

                createDetail(
                    "Puhelinnumero",
                    prescription.phone
                ),

                createDetail(
                    "Kotiosoite",
                    prescription.address,
                    true
                ),

                createDetail(
                    "Apteekki",
                    prescription.pharmacy,
                    true
                ),

                createDetail(
                    "Lääke ja vahvuus",
                    prescription.medicine,
                    true
                ),

                createDetail(
                    "Käyttöaihe",
                    prescription.purpose,
                    true
                ),

                createDetail(
                    "Reseptin tyyppi",
                    getPrescriptionTypeLabel(
                        prescription.type
                    )
                )
            );


            /*
                Potilaskorttilinkki lisätään
                varsinaisesti käyttöön, kun
                Patient-sivu on rakennettu.
            */

            if (
                prescription.patientId
                !== null
            ) {

                const patientNotice =
                    document.createElement(
                        "div"
                    );


                patientNotice.className =
                    "prescription-patient-link-wrap";


                const label =
                    document.createElement(
                        "span"
                    );


                label.textContent =
                    `Potilaskortti yhdistettävissä · ID ${prescription.patientId}`;


                patientNotice.appendChild(
                    label
                );


                grid.appendChild(
                    patientNotice
                );
            }


            if (
                prescription.decision
                    === "rejected"
                &&
                prescription.rejectionReason
            ) {

                const rejection =
                    createDetail(
                        "Hylkäyksen syy",
                        prescription.rejectionReason,
                        true
                    );


                rejection.classList.add(
                    "prescription-rejection"
                );


                grid.appendChild(
                    rejection
                );
            }


            /* FEE */

            const fee =
                document.createElement(
                    "div"
                );


            fee.className =
                "prescription-fee-info";


            const feeHeading =
                document.createElement(
                    "strong"
                );


            feeHeading.textContent =
                "Puhelinreseptipalkkio";


            const feeText =
                document.createElement(
                    "p"
                );


            feeText.textContent =
                `${PRESCRIPTION_FEE}, joka veloitetaan asiakkaalta lääkettä hakiessa apteekista.`;


            const feeNotice =
                document.createElement(
                    "small"
                );


            feeNotice.textContent =
                "Hinta perustuu vanhaan EpiVet-versioon ja tulee varmistaa ennen tuotantokäyttöä.";


            fee.append(
                feeHeading,
                feeText,
                feeNotice
            );


            modal.append(
                header,
                summary,
                timeline,
                grid,
                fee
            );


            /* ACTIONS */

            if (
                prescription.status
                    === "pending"
            ) {

                const actions =
                    document.createElement(
                        "div"
                    );


                actions.className =
                    "prescription-modal-actions";


                const reject =
                    document.createElement(
                        "button"
                    );


                reject.type =
                    "button";


                reject.className =
                    "admin-button admin-button-secondary prescription-reject-button";


                reject.textContent =
                    "Hylkää pyyntö";


                reject.addEventListener(
                    "click",
                    () => {

                        openRejectionModal(
                            prescription,
                            onUpdate,
                            renderModal
                        );

                    }
                );


                const approve =
                    document.createElement(
                        "button"
                    );


                approve.type =
                    "button";


                approve.className =
                    "admin-button admin-button-primary";


                approve.textContent =
                    "Hyväksy pyyntö";


                approve.addEventListener(
                    "click",
                    () => {

                        prescription.decision =
                            "approved";


                        prescription.status =
                            "processing";


                        prescription.decisionAt =
                            getCurrentDateTime();


                        onUpdate();


                        renderModal();
                    }
                );


                actions.append(
                    reject,
                    approve
                );


                modal.appendChild(
                    actions
                );
            }


            if (
                prescription.status
                    === "processing"
                &&
                prescription.decision
                    === "approved"
            ) {

                const actions =
                    document.createElement(
                        "div"
                    );


                actions.className =
                    "prescription-modal-actions";


                const complete =
                    document.createElement(
                        "button"
                    );


                complete.type =
                    "button";


                complete.className =
                    "admin-button admin-button-primary";


                complete.textContent =
                    "Merkitse käsitellyksi";


                complete.addEventListener(
                    "click",
                    () => {

                        prescription.status =
                            "completed";


                        prescription.completedAt =
                            getCurrentDateTime();


                        onUpdate();


                        renderModal();
                    }
                );


                actions.appendChild(
                    complete
                );


                modal.appendChild(
                    actions
                );
            }
        };


    renderModal();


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