/*
    APPOINTMENTS MODAL

    Ajanvarauksen tarkastelu
    ja uuden ajanvarauksen lisääminen.
*/


import {
    appointments,
    getNextAppointmentId
} from "./appointmentsData.js";


import type {
    Appointment,
    AppointmentService
} from "./appointmentsData.js";


import {
    getServiceLabel,
    getStatusLabel,
    getTodayISODate,
    isClinicClosedAt,
    isoToDate
} from "./appointmentsUtils.js";


type UpdateHandler = () => void;


const serviceOptions: AppointmentService[] = [
    "surgery",
    "reception",
    "dental",
    "vaccination",
    "laboratory",
    "control",
    "other"
];


/* =====================================
   MODAL BASE
===================================== */

const createModalBackdrop = (): HTMLDivElement => {
    const backdrop =
        document.createElement("div");

    backdrop.className =
        "appointment-modal-backdrop";

    return backdrop;
};


const createCloseButton = (
    onClose: () => void
): HTMLButtonElement => {
    const button =
        document.createElement("button");

    button.type = "button";

    button.className =
        "appointment-modal-close";

    button.setAttribute(
        "aria-label",
        "Sulje"
    );

    button.textContent = "×";

    button.addEventListener(
        "click",
        onClose
    );

    return button;
};


/* =====================================
   APPOINTMENT DETAILS
===================================== */

const createDetail = (
    labelText: string,
    valueText: string
): HTMLDivElement => {
    const detail =
        document.createElement("div");

    detail.className =
        "appointment-detail";


    const label =
        document.createElement("span");

    label.textContent =
        labelText;


    const value =
        document.createElement("strong");

    value.textContent =
        valueText;


    detail.append(
        label,
        value
    );

    return detail;
};


export const openAppointmentDetails = (
    appointment: Appointment
): void => {
    const backdrop =
        createModalBackdrop();


    const modal =
        document.createElement("div");

    modal.className =
        "appointment-modal";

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
        "appointmentDetailsTitle"
    );


    const close = (): void => {
        backdrop.remove();
    };


    const header =
        document.createElement("div");

    header.className =
        "appointment-modal-header";


    const headingWrapper =
        document.createElement("div");


    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "admin-eyebrow";

    eyebrow.textContent =
        "Ajanvaraus";


    const heading =
        document.createElement("h2");

    heading.id =
        "appointmentDetailsTitle";

    heading.textContent =
        "Ajanvarauksen tiedot";


    headingWrapper.append(
        eyebrow,
        heading
    );


    header.append(
        headingWrapper,
        createCloseButton(close)
    );


    const content =
        document.createElement("div");

    content.className =
        "appointment-modal-content";


    content.append(
        createDetail(
            "Päivämäärä",
            appointment.date
        ),
        createDetail(
            "Aika",
            appointment.time
        ),
        createDetail(
            "Lemmikki",
            appointment.pet
        ),
        createDetail(
            "Omistaja",
            appointment.owner
        ),
        createDetail(
            "Palvelu",
            getServiceLabel(
                appointment.service
            )
        ),
        createDetail(
            "Käynnin syy",
            appointment.reason
        ),
        createDetail(
            "Tila",
            getStatusLabel(
                appointment.status
            )
        )
    );


    if (
        isClinicClosedAt(
            isoToDate(
                appointment.date
            ),
            appointment.time
        )
    ) {
        const warning =
            createDetail(
                "Huomio",
                "Ajanvaraus on klinikan normaalien aukioloaikojen ulkopuolella."
            );

        warning.classList.add(
            "appointment-detail-warning"
        );

        content.appendChild(
            warning
        );
    }


    modal.append(
        header,
        content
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
   FORM HELPERS
===================================== */

const createInputField = (
    labelText: string,
    type: string,
    id: string
): {
    wrapper: HTMLDivElement;
    input: HTMLInputElement;
} => {
    const wrapper =
        document.createElement("div");

    wrapper.className =
        "appointment-edit-field";


    const label =
        document.createElement("label");

    label.htmlFor = id;

    label.textContent =
        labelText;


    const input =
        document.createElement("input");

    input.type = type;

    input.id = id;

    input.name = id;

    input.required = true;


    wrapper.append(
        label,
        input
    );


    return {
        wrapper,
        input
    };
};


const createServiceField = (): {
    wrapper: HTMLDivElement;
    select: HTMLSelectElement;
} => {
    const wrapper =
        document.createElement("div");

    wrapper.className =
        "appointment-edit-field";


    const label =
        document.createElement("label");

    label.htmlFor =
        "newAppointmentService";

    label.textContent =
        "Palvelu";


    const select =
        document.createElement("select");

    select.id =
        "newAppointmentService";

    select.name =
        "newAppointmentService";

    select.required = true;


    serviceOptions.forEach(
        (service) => {
            const option =
                document.createElement("option");

            option.value =
                service;

            option.textContent =
                getServiceLabel(service);

            select.appendChild(
                option
            );
        }
    );


    wrapper.append(
        label,
        select
    );


    return {
        wrapper,
        select
    };
};


const createReasonField = (): {
    wrapper: HTMLDivElement;
    textarea: HTMLTextAreaElement;
} => {
    const wrapper =
        document.createElement("div");

    wrapper.className =
        "appointment-edit-field appointment-edit-field-full";


    const label =
        document.createElement("label");

    label.htmlFor =
        "newAppointmentReason";

    label.textContent =
        "Käynnin syy";


    const textarea =
        document.createElement("textarea");

    textarea.id =
        "newAppointmentReason";

    textarea.name =
        "newAppointmentReason";

    textarea.required = true;


    wrapper.append(
        label,
        textarea
    );


    return {
        wrapper,
        textarea
    };
};


const createOpeningHoursWarning =
    (): HTMLDivElement => {
        const warning =
            document.createElement("div");

        warning.className =
            "appointment-edit-warning appointment-hidden";


        const heading =
            document.createElement("strong");

        heading.textContent =
            "Aukioloaikojen ulkopuolinen ajanvaraus";


        const description =
            document.createElement("p");

        description.textContent =
            "Valittu aika on klinikan normaalien aukioloaikojen ulkopuolella. Admin-käyttäjä voi silti tallentaa ajanvarauksen.";


        warning.append(
            heading,
            description
        );


        return warning;
    };


const getSelectedService = (
    value: string
): AppointmentService => {
    const service =
        serviceOptions.find(
            (option) =>
                option === value
        );


    if (!service) {
        return "other";
    }


    return service;
};


/* =====================================
   NEW APPOINTMENT
===================================== */

export const openNewAppointmentModal = (
    onUpdate: UpdateHandler
): void => {
    const backdrop =
        createModalBackdrop();


    const modal =
        document.createElement("div");

    modal.className =
        "appointment-modal";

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
        "newAppointmentTitle"
    );


    const close = (): void => {
        backdrop.remove();
    };


    /* HEADER */

    const header =
        document.createElement("div");

    header.className =
        "appointment-modal-header";


    const headingWrapper =
        document.createElement("div");


    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "admin-eyebrow";

    eyebrow.textContent =
        "Ajanvaraus";


    const heading =
        document.createElement("h2");

    heading.id =
        "newAppointmentTitle";

    heading.textContent =
        "Uusi ajanvaraus";


    headingWrapper.append(
        eyebrow,
        heading
    );


    header.append(
        headingWrapper,
        createCloseButton(close)
    );


    /* FORM */

    const form =
        document.createElement("form");

    form.className =
        "appointment-edit-form";


    const dateField =
        createInputField(
            "Päivämäärä",
            "date",
            "newAppointmentDate"
        );

    dateField.input.value =
        getTodayISODate();


    const timeField =
        createInputField(
            "Kellonaika",
            "time",
            "newAppointmentTime"
        );

    timeField.input.value =
        "09:15";

    timeField.input.step =
        "900";


    const ownerField =
        createInputField(
            "Omistaja",
            "text",
            "newAppointmentOwner"
        );


    const petField =
        createInputField(
            "Lemmikki",
            "text",
            "newAppointmentPet"
        );


    const serviceField =
        createServiceField();


    const reasonField =
        createReasonField();


    const warning =
        createOpeningHoursWarning();


    /* OPENING HOURS CHECK */

    const updateWarning = (): void => {
        if (
            !dateField.input.value
            ||
            !timeField.input.value
        ) {
            return;
        }


        const closed =
            isClinicClosedAt(
                isoToDate(
                    dateField.input.value
                ),
                timeField.input.value
            );


        warning.classList.toggle(
            "appointment-hidden",
            !closed
        );
    };


    dateField.input.addEventListener(
        "change",
        updateWarning
    );


    timeField.input.addEventListener(
        "change",
        updateWarning
    );


    /* ACTION BUTTONS */

    const actions =
        document.createElement("div");

    actions.className =
        "appointment-modal-actions appointment-edit-field-full";


    const cancel =
        document.createElement("button");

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


    const save =
        document.createElement("button");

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


    form.append(
        dateField.wrapper,
        timeField.wrapper,
        ownerField.wrapper,
        petField.wrapper,
        serviceField.wrapper,
        reasonField.wrapper,
        warning,
        actions
    );


    /* SUBMIT */

    form.addEventListener(
        "submit",
        (event) => {
            event.preventDefault();


            if (
                !form.checkValidity()
            ) {
                form.reportValidity();

                return;
            }


            const selectedService =
                getSelectedService(
                    serviceField.select.value
                );


            const appointment: Appointment = {
                id:
                    getNextAppointmentId(),

                date:
                    dateField.input.value,

                time:
                    timeField.input.value,

                owner:
                    ownerField.input.value
                        .trim(),

                pet:
                    petField.input.value
                        .trim(),

                reason:
                    reasonField.textarea.value
                        .trim(),

                service:
                    selectedService,

                status:
                    "confirmed"
            };


            appointments.push(
                appointment
            );


            close();

            onUpdate();
        }
    );


    modal.append(
        header,
        form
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


    updateWarning();
};