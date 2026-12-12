/*
    PRESCRIPTIONS PAGE

    Koordinoi reseptipyyntöjen
    suodatusta, listaa ja modaleja.
*/


import {
    prescriptions
} from "./prescriptionsData.js";


import {
    filterPrescriptions,
    renderPrescriptionList
} from "./prescriptionsList.js";


import type {
    PrescriptionFilter
} from "./prescriptionsList.js";


import {
    openPrescriptionModal
} from "./prescriptionsModal.js";


export const renderPrescriptions =
    (): void => {

        const page =
            document.getElementById(
                "prescriptionsPage"
            );


        if (
            !page
        ) {
            return;
        }


        let currentFilter:
            PrescriptionFilter =
            "open";


        /* =====================================
           PAGE HEADING
        ===================================== */

        const heading =
            document.createElement(
                "section"
            );


        heading.className =
            "admin-page-heading";


        const headingContent =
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
            "Verkkolomake";


        const title =
            document.createElement(
                "h2"
            );


        title.textContent =
            "Saapuneet reseptipyynnöt";


        const description =
            document.createElement(
                "p"
            );


        description.textContent =
            "Klikkaa reseptipyyntöä nähdäksesi asiakkaan lähettämät tiedot ja käsittelyhistorian.";


        headingContent.append(
            eyebrow,
            title,
            description
        );


        heading.appendChild(
            headingContent
        );


        /* =====================================
           FILTERS
        ===================================== */

        const toolbar =
            document.createElement(
                "section"
            );


        toolbar.className =
            "prescription-toolbar";


        const filterButtons =
            document.createElement(
                "div"
            );


        filterButtons.className =
            "prescription-filter-buttons";


        const filters:
            {
                value:
                    PrescriptionFilter;
                label:
                    string;
            }[] = [

            {
                value:
                    "open",
                label:
                    "Avoimet"
            },
            {
                value:
                    "processing",
                label:
                    "Käsittelyssä"
            },
            {
                value:
                    "completed",
                label:
                    "Käsitellyt"
            },
            {
                value:
                    "all",
                label:
                    "Kaikki"
            }

        ];


        toolbar.appendChild(
            filterButtons
        );


        /* =====================================
           HEAD
        ===================================== */

        const listHead =
            document.createElement(
                "div"
            );


        listHead.className =
            "prescription-list-head";


        [
            "Lemmikki",
            "Hakija",
            "Lääke",
            "Tyyppi",
            "Tila",
            "Päätös"
        ].forEach(
            (labelText) => {

                const label =
                    document.createElement(
                        "span"
                    );


                label.textContent =
                    labelText;


                listHead.appendChild(
                    label
                );

            }
        );


        /* =====================================
           LIST
        ===================================== */

        const list =
            document.createElement(
                "section"
            );


        list.className =
            "prescription-list";


        const empty =
            document.createElement(
                "div"
            );


        empty.className =
            "prescription-empty prescription-hidden";


        const emptyHeading =
            document.createElement(
                "strong"
            );


        emptyHeading.textContent =
            "Ei reseptipyyntöjä";


        const emptyText =
            document.createElement(
                "p"
            );


        emptyText.textContent =
            "Valitussa näkymässä ei ole reseptipyyntöjä.";


        empty.append(
            emptyHeading,
            emptyText
        );


        /* =====================================
           DEVELOPMENT WARNING
        ===================================== */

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
            "Nämä ovat testitietoja. Customer-puolen reseptilomakkeen tietoja ei vielä tallenneta tähän järjestelmään.";


        warning.append(
            warningHeading,
            warningText
        );


        /* =====================================
           REFRESH
        ===================================== */

        const refresh =
            (): void => {

                const filtered =
                    filterPrescriptions(
                        prescriptions,
                        currentFilter
                    );


                renderPrescriptionList(
                    list,
                    empty,
                    filtered,
                    (prescription) => {

                        /*
                            Lukeminen voi poistaa
                            Uusi-merkinnän, joten
                            lista päivitetään myös
                            modalia avattaessa.
                        */

                        refresh();


                        openPrescriptionModal(
                            prescription,
                            refresh
                        );
                    }
                );
            };


        /* =====================================
           FILTER BUTTONS
        ===================================== */

        filters.forEach(
            (filter) => {

                const button =
                    document.createElement(
                        "button"
                    );


                button.type =
                    "button";


                button.className =
                    "prescription-filter-button";


                button.textContent =
                    filter.label;


                if (
                    filter.value
                    === currentFilter
                ) {

                    button.classList.add(
                        "active"
                    );

                }


                button.addEventListener(
                    "click",
                    () => {

                        currentFilter =
                            filter.value;


                        filterButtons
                            .querySelectorAll(
                                ".prescription-filter-button"
                            )
                            .forEach(
                                (element) => {

                                    element.classList.remove(
                                        "active"
                                    );

                                }
                            );


                        button.classList.add(
                            "active"
                        );


                        refresh();
                    }
                );


                filterButtons.appendChild(
                    button
                );

            }
        );


        /* =====================================
           PAGE
        ===================================== */

        page.append(
            heading,
            toolbar,
            listHead,
            list,
            empty,
            warning
        );


        refresh();
    };