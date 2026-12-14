/*
    APPOINTMENTS FORM

    Uuden ajanvarauksen pääkomponentti.

    Vastaa:
    - lomakkeen kokoamisesta
    - päivämäärästä ja kellonajasta
    - käynnin syystä
    - validoinnista
    - ajanvarauksen muodostamisesta
    - tallennuksesta frontend-testidataan

    Omistaja-, lemmikki-, palvelu- ja
    aikatoiminnot ovat omissa moduuleissaan.
*/


import {
    appointments
} from "./appointmentsData.js";


import type {
    AppointmentStatus
} from "./appointmentsData.js";


import {
    dateToISO
} from "./appointmentsUtils.js";


import {
    createCustomerSelector
} from "./appointmentsFormCustomer.js";


import {
    createPetsSelector
} from "./appointmentsFormPets.js";


import {
    createServicesSelector
} from "./appointmentsFormServices.js";


import {
    addMinutesToTime,
    calculateServiceDuration,
    formatTimeRange,
    parseTimeRange,
    timeToMinutes
} from "./appointmentsFormTime.js";


import type {
    AppointmentWithDetails,
    NewAppointmentDefaults,
    SelectedPet,
    SelectedService,
    UpdateHandler
} from "./appointmentsFormTypes.js";


/* =====================================
   ID
===================================== */

const getNextAppointmentId =
    (): number => {

        if (
            appointments.length === 0
        ) {
            return 1;
        }


        return Math.max(
            ...appointments.map(
                (appointment) =>
                    appointment.id
            )
        ) + 1;
    };


/* =====================================
   SIMPLE FIELD
===================================== */

const createField = (
    labelText: string
): {
    wrapper: HTMLDivElement;
    label: HTMLLabelElement;
} => {

    const wrapper =
        document.createElement(
            "div"
        );


    wrapper.className =
        "appointment-edit-field";


    const label =
        document.createElement(
            "label"
        );


    label.textContent =
        labelText;


    wrapper.appendChild(
        label
    );


    return {
        wrapper,
        label
    };
};


/* =====================================
   CLOSE BUTTON
===================================== */

const createCloseButton = (
    close: () => void
): HTMLButtonElement => {

    const button =
        document.createElement(
            "button"
        );


    button.type =
        "button";


    button.className =
        "appointment-modal-close";


    button.textContent =
        "×";


    button.setAttribute(
        "aria-label",
        "Sulje"
    );


    button.addEventListener(
        "click",
        close
    );


    return button;
};


/* =====================================
   OPEN FORM
===================================== */

export const openNewAppointmentForm = (
    onUpdate:
        UpdateHandler,

    defaults:
        NewAppointmentDefaults = {}
): void => {

    const backdrop =
        document.createElement(
            "div"
        );


    backdrop.className =
        "appointment-modal-backdrop";


    const modal =
        document.createElement(
            "div"
        );


    modal.className =
        "appointment-modal appointment-form-modal";


    let customerSelector:
        ReturnType<
            typeof createCustomerSelector
        >;


    let petsSelector:
        ReturnType<
            typeof createPetsSelector
        >;


    let servicesSelector:
        ReturnType<
            typeof createServicesSelector
        >;


    const close =
        (): void => {

            customerSelector.destroy();

            petsSelector.destroy();

            servicesSelector.destroy();


            backdrop.remove();
        };


    /* =====================================
       HEADER
    ===================================== */

    const header =
        document.createElement(
            "div"
        );


    header.className =
        "appointment-modal-header";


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
        "Ajanvaraus";


    const title =
        document.createElement(
            "h2"
        );


    title.textContent =
        "Uusi ajanvaraus";


    heading.append(
        eyebrow,
        title
    );


    header.append(
        heading,
        createCloseButton(
            close
        )
    );


    /* =====================================
       FORM
    ===================================== */

    const form =
        document.createElement(
            "form"
        );


    form.className =
        "appointment-edit-form";


    /* =====================================
       DATE
    ===================================== */

    const dateField =
        createField(
            "Päivämäärä"
        );


    const dateInput =
        document.createElement(
            "input"
        );


    dateInput.type =
        "date";


    dateInput.required =
        true;


    dateInput.value =
        dateToISO(
            defaults.date
            ?? new Date()
        );


    dateField.wrapper.appendChild(
        dateInput
    );


    /* =====================================
       TIME
    ===================================== */

    const timeField =
        createField(
            "Kellonaika"
        );


    const timeInput =
        document.createElement(
            "input"
        );


    timeInput.type =
        "text";


    timeInput.required =
        true;


    const initialStartTime =
        defaults.time
        ?? "09:15";


    timeInput.value =
        formatTimeRange(
            initialStartTime,
            addMinutesToTime(
                initialStartTime,
                30
            )
        );


    timeInput.placeholder =
        "Esim. 13:00–14:00";


    timeField.wrapper.appendChild(
        timeInput
    );


    /* =====================================
       ERROR
    ===================================== */

    const error =
        document.createElement(
            "p"
        );


    error.className =
        "appointment-form-error appointment-edit-field-full";


    error.setAttribute(
        "role",
        "alert"
    );


    const setError = (
        message: string
    ): void => {

        error.textContent =
            message;
    };


    /* =====================================
       UPDATE TIME
    ===================================== */

    const updateTimeFromServices = (
        selectedServices:
            SelectedService[]
    ): void => {

        if (
            selectedServices.length
            === 0
        ) {
            return;
        }


        const currentRange =
            parseTimeRange(
                timeInput.value
            );


        const startTime =
            currentRange?.startTime
            ?? initialStartTime;


        const duration =
            calculateServiceDuration(
                selectedServices
            );


        timeInput.value =
            formatTimeRange(
                startTime,
                addMinutesToTime(
                    startTime,
                    duration
                )
            );
    };


    /* =====================================
       COMPONENTS
    ===================================== */

    customerSelector =
        createCustomerSelector(
            {
                onCustomerSelected:
                    () => {

                        petsSelector.reset();

                        servicesSelector.reset();

                        petsSelector.focus();
                    }
            }
        );


    servicesSelector =
        createServicesSelector(
            {
                getPets:
                    () =>
                        petsSelector
                            .getSelectedPets(),

                onChange:
                    (
                        services
                    ) => {

                        updateTimeFromServices(
                            services
                        );
                    }
            }
        );


    petsSelector =
        createPetsSelector(
            {
                getCustomer:
                    () =>
                        customerSelector
                            .getSelectedCustomer(),

                onChange:
                    (
                        pets:
                            SelectedPet[]
                    ) => {

                        servicesSelector.syncPets(
                            pets
                        );
                    },

                onMoveNext:
                    () => {

                        if (
                            servicesSelector
                                .getSelectedServices()
                                .length
                            === 0
                        ) {

                            servicesSelector.focus();
                        }
                    }
            }
        );


    /* =====================================
       REASON
    ===================================== */

    const reasonField =
        createField(
            "Käynnin syy"
        );


    reasonField.wrapper.classList.add(
        "appointment-edit-field-full"
    );


    const reasonInput =
        document.createElement(
            "textarea"
        );


    reasonInput.required =
        true;


    reasonInput.placeholder =
        "Esim. ontuminen oikeassa takajalassa, oireillut kaksi päivää...";


    reasonField.wrapper.appendChild(
        reasonInput
    );


    /* =====================================
       ACTIONS
    ===================================== */

    const actions =
        document.createElement(
            "div"
        );


    actions.className =
        "appointment-modal-actions appointment-edit-field-full";


    const cancel =
        document.createElement(
            "button"
        );


    cancel.type =
        "button";


    cancel.className =
        "admin-button admin-button-secondary appointment-cancel-button";


    cancel.textContent =
        "Peruuta";


    cancel.addEventListener(
        "click",
        close
    );


    const save =
        document.createElement(
            "button"
        );


    save.type =
        "submit";


    save.className =
        "admin-button admin-button-primary";


    save.textContent =
        "Tallenna ajanvaraus";


    actions.append(
        cancel,
        save
    );


    /* =====================================
       FORM CONTENT
    ===================================== */

    form.append(
        dateField.wrapper,
        timeField.wrapper,
        customerSelector.element,
        petsSelector.element,
        servicesSelector.element,
        reasonField.wrapper,
        error,
        actions
    );


    /* =====================================
       SUBMIT
    ===================================== */

    form.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();


            setError(
                ""
            );


            const timeRange =
                parseTimeRange(
                    timeInput.value
                );


            if (
                !timeRange
            ) {

                setError(
                    "Kirjoita kellonaika esimerkiksi muodossa 13:00–14:00."
                );


                timeInput.focus();

                return;
            }


            if (
                timeToMinutes(
                    timeRange.endTime
                )
                <=
                timeToMinutes(
                    timeRange.startTime
                )
            ) {

                setError(
                    "Loppuajan täytyy olla alkuajan jälkeen."
                );


                timeInput.focus();

                return;
            }


            const ownerName =
                customerSelector.input
                    .value
                    .trim();


            if (
                ownerName === ""
            ) {

                setError(
                    "Kirjoita omistaja."
                );


                customerSelector.input
                    .focus();

                return;
            }


            const selectedPets =
                petsSelector
                    .getSelectedPets();


            if (
                selectedPets.length
                === 0
            ) {

                setError(
                    "Valitse vähintään yksi lemmikki."
                );


                petsSelector.focus();

                return;
            }


            const selectedServices =
                servicesSelector
                    .getSelectedServices();


            if (
                selectedServices.length
                === 0
            ) {

                setError(
                    "Valitse vähintään yksi palvelu."
                );


                servicesSelector.focus();

                return;
            }


            const reason =
                reasonInput.value
                    .trim();


            if (
                reason === ""
            ) {

                setError(
                    "Kirjoita käynnin syy."
                );


                reasonInput.focus();

                return;
            }


            /* =====================================
               CREATE APPOINTMENT
            ===================================== */

            const primaryService =
                selectedServices[
                    0
                ];


            const petNames =
                selectedPets.map(
                    (pet) =>
                        pet.name
                );


            const calendarPetText =
                petNames.length === 1
                    ? petNames[0]
                    : `${petNames[0]} +${petNames.length - 1}`;


            const status:
                AppointmentStatus =
                "confirmed";


            const appointment:
                AppointmentWithDetails = {

                id:
                    getNextAppointmentId(),

                date:
                    dateInput.value,

                time:
                    timeRange.startTime,

                endTime:
                    timeRange.endTime,

                owner:
                    ownerName,

                pet:
                    calendarPetText,

                pets:
                    petNames,

                service:
                    primaryService
                        .service
                        .category,

                serviceDetail:
                    primaryService
                        .service
                        .id,

                serviceDetails:
                    selectedServices.map(
                        (selected) =>
                            selected.service.id
                    ),

                serviceAssignments:
                    selectedServices.map(
                        (selected) => {

                            return {
                                serviceId:
                                    selected.service.id,

                                petNames:
                                    [
                                        ...selected.petNames
                                    ]
                            };
                        }
                    ),

                reason:
                    reason,

                status:
                    status
            };


            appointments.push(
                appointment
            );


            close();

            onUpdate();
        }
    );


    /* =====================================
       RENDER
    ===================================== */

    modal.append(
        header,
        form
    );


    backdrop.appendChild(
        modal
    );


    document.body.appendChild(
        backdrop
    );
};