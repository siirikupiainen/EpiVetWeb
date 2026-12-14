/*
    APPOINTMENT FORM SERVICES

    Ajanvarauslomakkeen palveluvalinta.

    Tukee:
    - palveluhakua
    - palveluryhmiä
    - useita palveluita
    - palvelun vaihtamista
    - palvelun poistamista
    - palvelun kohdistamista yhdelle
      tai kaikille valituille lemmikeille
    - saman palvelun estämistä samalle
      lemmikille useammin kuin kerran
    - palvelukohtaista ajastettua virheilmoitusta
*/


import type {
    AppointmentService
} from "./appointmentsData.js";


import {
    appointmentServiceOptions
} from "./appointmentsServices.js";


import type {
    AppointmentServiceOption
} from "./appointmentsServices.js";


import type {
    SelectedPet,
    SelectedService,
    ServiceSelectionTarget
} from "./appointmentsFormTypes.js";


export interface ServicesSelector {
    element: HTMLDivElement;

    getSelectedServices:
        () => SelectedService[];

    syncPets:
        (
            pets:
                SelectedPet[]
        ) => void;

    reset:
        () => void;

    focus:
        () => void;

    destroy:
        () => void;
}


interface ServicesSelectorOptions {
    getPets:
        () => SelectedPet[];

    onChange:
        (
            services:
                SelectedService[]
        ) => void;
}


/* =====================================
   CATEGORIES
===================================== */

const categoryOrder:
    AppointmentService[] = [

    "surgery",
    "reception",
    "dental",
    "vaccination",
    "laboratory",
    "control",
    "other"

];


const getCategoryLabel = (
    category:
        AppointmentService
): string => {

    const labels:
        Record<
            AppointmentService,
            string
        > = {

        surgery:
            "Leikkaukset",

        reception:
            "Vastaanotto",

        dental:
            "Hammashoito",

        vaccination:
            "Rokotukset",

        laboratory:
            "Laboratorio",

        control:
            "Kontrollit",

        other:
            "Muut"
    };


    return labels[
        category
    ];
};


/* =====================================
   SEARCH
===================================== */

const searchServices = (
    value: string
): AppointmentServiceOption[] => {

    const search =
        value
            .trim()
            .toLowerCase();


    if (
        search === ""
    ) {
        return appointmentServiceOptions;
    }


    return appointmentServiceOptions.filter(
        (service) => {

            return (
                service.label
                    .toLowerCase()
                    .includes(
                        search
                    )

                ||

                getCategoryLabel(
                    service.category
                )
                    .toLowerCase()
                    .includes(
                        search
                    )
            );
        }
    );
};


/* =====================================
   COMPONENT
===================================== */

export const createServicesSelector = (
    options:
        ServicesSelectorOptions
): ServicesSelector => {

    const selectedServices:
        SelectedService[] =
        [];


    let pendingService:
        AppointmentServiceOption | null =
        null;


    let selectionTarget:
        ServiceSelectionTarget = {
            type:
                "new"
        };


    let serviceErrorTimeout:
        number | null =
        null;


    /* =====================================
       ELEMENTS
    ===================================== */

    const wrapper =
        document.createElement(
            "div"
        );


    wrapper.className =
        "appointment-edit-field appointment-edit-field-full appointment-search-field";


    const label =
        document.createElement(
            "label"
        );


    label.textContent =
        "Palvelut";


    const selectedContainer =
        document.createElement(
            "div"
        );


    selectedContainer.className =
        "appointment-selected-services";


    const searchWrapper =
        document.createElement(
            "div"
        );


    searchWrapper.className =
        "appointment-service-search";


    const input =
        document.createElement(
            "input"
        );


    input.type =
        "text";


    input.autocomplete =
        "off";


    input.placeholder =
        "Hae palvelua, esim. penturokotus";


    const suggestions =
        document.createElement(
            "div"
        );


    suggestions.className =
        "appointment-suggestions appointment-service-suggestions";


    searchWrapper.append(
        input,
        suggestions
    );


    const serviceTarget =
        document.createElement(
            "div"
        );


    serviceTarget.className =
        "appointment-service-target appointment-service-target-hidden";


    const addButton =
        document.createElement(
            "button"
        );


    addButton.type =
        "button";


    addButton.className =
        "appointment-add-service";


    addButton.textContent =
        "+ Lisää palvelu";


    const serviceError =
        document.createElement(
            "p"
        );


    serviceError.className =
        "appointment-service-error";


    serviceError.setAttribute(
        "role",
        "alert"
    );


    serviceError.setAttribute(
        "aria-live",
        "polite"
    );


    wrapper.append(
        label,
        selectedContainer,
        searchWrapper,
        serviceTarget,
        addButton,
        serviceError
    );


    /* =====================================
       ERROR MESSAGE
    ===================================== */

    const clearServiceError =
        (): void => {

            if (
                serviceErrorTimeout
                !== null
            ) {

                window.clearTimeout(
                    serviceErrorTimeout
                );


                serviceErrorTimeout =
                    null;
            }


            serviceError.textContent =
                "";
        };


    const showServiceError = (
        message: string
    ): void => {

        clearServiceError();


        serviceError.textContent =
            message;


        serviceErrorTimeout =
            window.setTimeout(
                () => {

                    serviceError.textContent =
                        "";


                    serviceErrorTimeout =
                        null;
                },
                5000
            );
    };


    /* =====================================
       HELPERS
    ===================================== */

    const closeSuggestions =
        (): void => {

            suggestions
                .replaceChildren();
        };


    const hideSearch =
        (): void => {

            searchWrapper.classList.add(
                "appointment-service-search-hidden"
            );


            closeSuggestions();


            input.value =
                "";
        };


    const showSearch =
        (): void => {

            searchWrapper.classList.remove(
                "appointment-service-search-hidden"
            );


            serviceTarget.classList.add(
                "appointment-service-target-hidden"
            );


            serviceTarget
                .replaceChildren();


            input.value =
                "";


            closeSuggestions();


            clearServiceError();


            input.focus();
        };


    const notifyChange =
        (): void => {

            options.onChange(
                selectedServices.map(
                    (selected) => ({
                        service:
                            selected.service,

                        petNames:
                            [
                                ...selected.petNames
                            ]
                    })
                )
            );
        };


    /* =====================================
       DUPLICATE CHECK
    ===================================== */

    const getPetsWithExistingService = (
        serviceId: string,
        petNames: string[]
    ): string[] => {

        const ignoredIndex =
            selectionTarget.type
            === "change"
                ? selectionTarget.index
                : null;


        const duplicates:
            string[] =
            [];


        petNames.forEach(
            (petName) => {

                const alreadyExists =
                    selectedServices.some(
                        (
                            selected,
                            index
                        ) => {

                            if (
                                ignoredIndex !== null
                                &&
                                index === ignoredIndex
                            ) {
                                return false;
                            }


                            return (
                                selected.service.id
                                === serviceId

                                &&

                                selected.petNames.includes(
                                    petName
                                )
                            );
                        }
                    );


                if (
                    alreadyExists
                ) {

                    duplicates.push(
                        petName
                    );
                }
            }
        );


        return duplicates;
    };


    /* =====================================
       CARDS
    ===================================== */

    const renderSelectedServices =
        (): void => {

            selectedContainer
                .replaceChildren();


            selectedServices.forEach(
                (
                    selected,
                    index
                ) => {

                    const card =
                        document.createElement(
                            "div"
                        );


                    card.className =
                        "appointment-selected-service-card";


                    const content =
                        document.createElement(
                            "div"
                        );


                    content.className =
                        "appointment-selected-service-content";


                    const name =
                        document.createElement(
                            "strong"
                        );


                    name.textContent =
                        `${selected.service.label} · ${selected.service.defaultDurationMinutes} min`;


                    const pets =
                        document.createElement(
                            "span"
                        );


                    pets.className =
                        "appointment-service-pets";


                    const selectedPets =
                        options.getPets();


                    const allSelected =
                        selectedPets.length > 1
                        &&
                        selected.petNames.length
                        === selectedPets.length;


                    pets.textContent =
                        allSelected
                            ? "Kaikki valitut lemmikit"
                            : selected.petNames.join(
                                ", "
                            );


                    content.append(
                        name,
                        pets
                    );


                    const actions =
                        document.createElement(
                            "div"
                        );


                    actions.className =
                        "appointment-selected-service-actions";


                    const change =
                        document.createElement(
                            "button"
                        );


                    change.type =
                        "button";


                    change.className =
                        "appointment-change-service";


                    change.textContent =
                        "Vaihda";


                    change.addEventListener(
                        "click",
                        () => {

                            selectionTarget = {
                                type:
                                    "change",

                                index:
                                    index
                            };


                            showSearch();
                        }
                    );


                    const remove =
                        document.createElement(
                            "button"
                        );


                    remove.type =
                        "button";


                    remove.className =
                        "appointment-service-remove";


                    remove.textContent =
                        "×";


                    remove.setAttribute(
                        "aria-label",
                        `Poista ${selected.service.label}`
                    );


                    remove.addEventListener(
                        "click",
                        () => {

                            selectedServices.splice(
                                index,
                                1
                            );


                            clearServiceError();


                            renderSelectedServices();

                            notifyChange();


                            if (
                                selectedServices.length
                                === 0
                            ) {

                                showSearch();
                            }
                        }
                    );


                    actions.append(
                        change,
                        remove
                    );


                    card.append(
                        content,
                        actions
                    );


                    selectedContainer
                        .appendChild(
                            card
                        );
                }
            );
        };


    /* =====================================
       SAVE SERVICE TARGET
    ===================================== */

    const saveServiceForPets = (
        requestedPetNames:
            string[]
    ): void => {

        if (
            !pendingService
        ) {
            return;
        }


        const duplicatePets =
            getPetsWithExistingService(
                pendingService.id,
                requestedPetNames
            );


        const availablePetNames =
            requestedPetNames.filter(
                (petName) =>
                    !duplicatePets.includes(
                        petName
                    )
            );


        /*
            Kaikilla valituilla on jo
            sama palvelu.
        */

        if (
            availablePetNames.length
            === 0
        ) {

            showServiceError(
                `Palvelu "${pendingService.label}" on jo lisätty lemmikille ${duplicatePets.join(", ")}`
            );


            pendingService =
                null;


            serviceTarget
                .replaceChildren();


            serviceTarget.classList.add(
                "appointment-service-target-hidden"
            );


            hideSearch();


            return;
        }


        const selection:
            SelectedService = {

            service:
                pendingService,

            petNames:
                [
                    ...availablePetNames
                ]
        };


        if (
            selectionTarget.type
            === "change"
        ) {

            selectedServices[
                selectionTarget.index
            ] =
                selection;

        } else {

            selectedServices.push(
                selection
            );
        }


        /*
            Jos palvelu oli jo osalla
            valituista lemmikeistä.
        */

        if (
            duplicatePets.length > 0
        ) {

            showServiceError(
                `Palvelu oli jo lisätty: ${duplicatePets.join(", ")}. Palvelu lisättiin vain muille valituille lemmikeille.`
            );

        } else {

            clearServiceError();
        }


        pendingService =
            null;


        selectionTarget = {
            type:
                "new"
        };


        serviceTarget
            .replaceChildren();


        serviceTarget.classList.add(
            "appointment-service-target-hidden"
        );


        hideSearch();


        renderSelectedServices();

        notifyChange();
    };


    /* =====================================
       SERVICE TARGET
    ===================================== */

    const renderServiceTarget =
        (): void => {

            serviceTarget
                .replaceChildren();


            if (
                !pendingService
            ) {
                return;
            }


            const pets =
                options.getPets();


            if (
                pets.length === 1
            ) {

                saveServiceForPets(
                    [
                        pets[
                            0
                        ].name
                    ]
                );


                return;
            }


            serviceTarget.classList.remove(
                "appointment-service-target-hidden"
            );


            const heading =
                document.createElement(
                    "strong"
                );


            heading.textContent =
                `Kenelle "${pendingService.label}" tehdään?`;


            const targetOptions =
                document.createElement(
                    "div"
                );


            targetOptions.className =
                "appointment-service-target-options";


            const all =
                document.createElement(
                    "button"
                );


            all.type =
                "button";


            all.className =
                "appointment-service-target-button appointment-service-target-all";


            all.textContent =
                "Kaikki valitut lemmikit";


            all.addEventListener(
                "click",
                () => {

                    saveServiceForPets(
                        pets.map(
                            (pet) =>
                                pet.name
                        )
                    );
                }
            );


            targetOptions.appendChild(
                all
            );


            pets.forEach(
                (pet) => {

                    const button =
                        document.createElement(
                            "button"
                        );


                    button.type =
                        "button";


                    button.className =
                        "appointment-service-target-button";


                    button.textContent =
                        pet.name;


                    button.addEventListener(
                        "click",
                        () => {

                            saveServiceForPets(
                                [
                                    pet.name
                                ]
                            );
                        }
                    );


                    targetOptions
                        .appendChild(
                            button
                        );
                }
            );


            serviceTarget.append(
                heading,
                targetOptions
            );
        };


    /* =====================================
       SELECT SERVICE
    ===================================== */

    const selectService = (
        service:
            AppointmentServiceOption
    ): void => {

        const pets =
            options.getPets();


        if (
            pets.length === 0
        ) {

            showServiceError(
                "Valitse ensin vähintään yksi lemmikki."
            );


            closeSuggestions();


            return;
        }


        clearServiceError();


        pendingService =
            service;


        closeSuggestions();


        input.value =
            service.label;


        renderServiceTarget();
    };


    /* =====================================
       SUGGESTIONS
    ===================================== */

    const renderSuggestions = (
        services:
            AppointmentServiceOption[]
    ): void => {

        closeSuggestions();


        categoryOrder.forEach(
            (category) => {

                const categoryServices =
                    services.filter(
                        (service) =>
                            service.category
                            === category
                    );


                if (
                    categoryServices.length
                    === 0
                ) {
                    return;
                }


                const group =
                    document.createElement(
                        "section"
                    );


                group.className =
                    "appointment-service-group";


                const heading =
                    document.createElement(
                        "div"
                    );


                heading.className =
                    "appointment-service-group-title";


                heading.textContent =
                    getCategoryLabel(
                        category
                    );


                group.appendChild(
                    heading
                );


                categoryServices.forEach(
                    (service) => {

                        const button =
                            document.createElement(
                                "button"
                            );


                        button.type =
                            "button";


                        button.className =
                            "appointment-suggestion appointment-service-option";


                        const name =
                            document.createElement(
                                "strong"
                            );


                        name.textContent =
                            service.label;


                        const detail =
                            document.createElement(
                                "span"
                            );


                        detail.textContent =
                            `${service.defaultDurationMinutes} min`;


                        button.append(
                            name,
                            detail
                        );


                        button.addEventListener(
                            "click",
                            () => {

                                selectService(
                                    service
                                );
                            }
                        );


                        group.appendChild(
                            button
                        );
                    }
                );


                suggestions
                    .appendChild(
                        group
                    );
            }
        );
    };


    /* =====================================
       EVENTS
    ===================================== */

    input.addEventListener(
        "click",
        () => {

            renderSuggestions(
                searchServices(
                    input.value
                )
            );
        }
    );


    input.addEventListener(
        "input",
        () => {

            renderSuggestions(
                searchServices(
                    input.value
                )
            );
        }
    );


    addButton.addEventListener(
        "click",
        () => {

            selectionTarget = {
                type:
                    "new"
            };


            showSearch();
        }
    );


    /* =====================================
       CLICK OUTSIDE
    ===================================== */

    const handleOutsidePointer = (
        event:
            PointerEvent
    ): void => {

        const target =
            event.target;


        if (
            !(target instanceof Node)
        ) {
            return;
        }


        if (
            !searchWrapper.contains(
                target
            )
            &&
            !serviceTarget.contains(
                target
            )
        ) {

            closeSuggestions();
        }
    };


    document.addEventListener(
        "pointerdown",
        handleOutsidePointer
    );


    /* =====================================
       PUBLIC API
    ===================================== */

    return {
        element:
            wrapper,

        getSelectedServices:
            () => {

                return selectedServices.map(
                    (selected) => ({
                        service:
                            selected.service,

                        petNames:
                            [
                                ...selected.petNames
                            ]
                    })
                );
            },

        syncPets:
            (
                pets:
                    SelectedPet[]
            ) => {

                const existingNames =
                    new Set(
                        pets.map(
                            (pet) =>
                                pet.name
                        )
                    );


                selectedServices.forEach(
                    (selected) => {

                        selected.petNames =
                            selected.petNames.filter(
                                (name) =>
                                    existingNames.has(
                                        name
                                    )
                            );
                    }
                );


                for (
                    let index =
                        selectedServices.length - 1;

                    index >= 0;

                    index--
                ) {

                    if (
                        selectedServices[
                            index
                        ].petNames.length
                        === 0
                    ) {

                        selectedServices.splice(
                            index,
                            1
                        );
                    }
                }


                clearServiceError();


                renderSelectedServices();

                notifyChange();
            },

        reset:
            () => {

                selectedServices.splice(
                    0,
                    selectedServices.length
                );


                pendingService =
                    null;


                selectionTarget = {
                    type:
                        "new"
                };


                selectedContainer
                    .replaceChildren();


                serviceTarget
                    .replaceChildren();


                serviceTarget.classList.add(
                    "appointment-service-target-hidden"
                );


                clearServiceError();


                showSearch();


                notifyChange();
            },

        focus:
            showSearch,

        destroy:
            () => {

                if (
                    serviceErrorTimeout
                    !== null
                ) {

                    window.clearTimeout(
                        serviceErrorTimeout
                    );
                }


                document.removeEventListener(
                    "pointerdown",
                    handleOutsidePointer
                );
            }
    };
};