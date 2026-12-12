/*
    PRESCRIPTIONS LIST

    Renderöi reseptipyyntöjen listan
    ja käsittelee suodatuksen.

    Toimintalogiikka vastaa vanhaa
    EpiVet Admin -versiota.
*/


import type {
    PrescriptionRequest
} from "./prescriptionsData.js";


import {
    getDecisionLabel,
    getPrescriptionTypeLabel,
    getStatusLabel
} from "./prescriptionsData.js";


export type PrescriptionFilter =
    | "open"
    | "processing"
    | "completed"
    | "all";


type SelectHandler =
    (
        prescription:
            PrescriptionRequest
    ) => void;


/* =====================================
   FILTER
===================================== */

export const filterPrescriptions = (
    items: PrescriptionRequest[],
    filter: PrescriptionFilter
): PrescriptionRequest[] => {

    /*
        Vanhan EpiVet Adminin logiikka:

        Avoimet sisältää:
        - päätöstä odottavat
        - käsittelyssä olevat

        Käsittelyssä näyttää vain processing.

        Käsitellyt näyttää vain completed.
    */


    if (
        filter === "all"
    ) {
        return items;
    }


    if (
        filter === "open"
    ) {

        return items.filter(
            (item) => {

                return (
                    item.status === "pending"
                    ||
                    item.status === "processing"
                );

            }
        );
    }


    return items.filter(
        (item) =>
            item.status === filter
    );
};


/* =====================================
   STATUS BADGE
===================================== */

const createStatusBadge = (
    prescription:
        PrescriptionRequest
): HTMLSpanElement => {

    const badge =
        document.createElement(
            "span"
        );


    badge.className =
        `prescription-status prescription-status-${prescription.status}`;


    badge.textContent =
        getStatusLabel(
            prescription.status
        );


    return badge;
};


/* =====================================
   DECISION BADGE
===================================== */

const createDecisionBadge = (
    prescription:
        PrescriptionRequest
): HTMLSpanElement => {

    const badge =
        document.createElement(
            "span"
        );


    badge.className =
        `prescription-decision prescription-decision-${prescription.decision}`;


    badge.textContent =
        getDecisionLabel(
            prescription.decision
        );


    return badge;
};


/* =====================================
   COLUMN
===================================== */

const createColumn = (
    mainText: string,
    subText?: string
): HTMLDivElement => {

    const column =
        document.createElement(
            "div"
        );


    column.className =
        "prescription-card-column";


    const main =
        document.createElement(
            "strong"
        );


    main.textContent =
        mainText;


    column.appendChild(
        main
    );


    if (
        subText
    ) {

        const sub =
            document.createElement(
                "span"
            );


        sub.className =
            "prescription-card-sub";


        sub.textContent =
            subText;


        column.appendChild(
            sub
        );
    }


    return column;
};


/* =====================================
   CARD
===================================== */

const createPrescriptionCard = (
    prescription:
        PrescriptionRequest,
    onSelect:
        SelectHandler
): HTMLButtonElement => {

    const card =
        document.createElement(
            "button"
        );


    card.type =
        "button";


    card.className =
        "prescription-list-card";


    /*
        Lukematon pyyntö saa vanhan
        version mukaisen UUSI-merkin.
    */

    if (
        !prescription.isRead
    ) {

        const newBadge =
            document.createElement(
                "span"
            );


        newBadge.className =
            "prescription-new-badge";


        newBadge.textContent =
            "Uusi";


        card.appendChild(
            newBadge
        );
    }


    /*
        Lemmikki

        Vanhan version mukaisesti
        eläinlaji näkyy pienempänä alla.
    */

    const pet =
        createColumn(
            prescription.pet,
            prescription.species
        );


    /*
        Hakija

        Vanhan version listassa
        puhelinnumeroa EI näytetty tässä.
        Se näkyy vasta modalissa.
    */

    const applicant =
        createColumn(
            prescription.applicant
        );


    /*
        Lääke
    */

    const medicine =
        createColumn(
            prescription.medicine
        );


    /*
        Tyyppi
    */

    const type =
        createColumn(
            getPrescriptionTypeLabel(
                prescription.type
            )
        );


    /*
        Tila
    */

    const status =
        document.createElement(
            "div"
        );


    status.className =
        "prescription-card-column";


    status.appendChild(
        createStatusBadge(
            prescription
        )
    );


    /*
        Päätös
    */

    const decision =
        document.createElement(
            "div"
        );


    decision.className =
        "prescription-card-column";


    decision.appendChild(
        createDecisionBadge(
            prescription
        )
    );


    card.append(
        pet,
        applicant,
        medicine,
        type,
        status,
        decision
    );


    card.addEventListener(
        "click",
        () => {

            /*
                Pyyntö merkitään luetuksi,
                kun se avataan.
            */

            prescription.isRead =
                true;


            onSelect(
                prescription
            );
        }
    );


    return card;
};


/* =====================================
   RENDER LIST
===================================== */

export const renderPrescriptionList = (
    target: HTMLElement,
    emptyState: HTMLElement,
    items: PrescriptionRequest[],
    onSelect: SelectHandler
): void => {

    target.replaceChildren();


    if (
        items.length === 0
    ) {

        emptyState.classList.remove(
            "prescription-hidden"
        );


        return;
    }


    emptyState.classList.add(
        "prescription-hidden"
    );


    items.forEach(
        (prescription) => {

            target.appendChild(
                createPrescriptionCard(
                    prescription,
                    onSelect
                )
            );

        }
    );
};