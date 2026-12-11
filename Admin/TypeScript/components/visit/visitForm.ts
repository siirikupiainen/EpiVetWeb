/*
    VISIT FORM

    Rakentaa käyntikertomuksen lomakkeen
    ja hallitsee valitun omistajan sekä
    potilaan automaattisesti täyttyviä tietoja.
*/


import type {
    Customer,
    PetSummary
} from "../customers/customersData.js";


export interface VisitDraft {
    date: string;
    veterinarian: string;

    ownerName: string;
    ownerPhone: string;
    ownerAddress: string;
    ownerEmail: string;

    petName: string;
    species: string;
    birthDate: string;
    weight: string;
    breed: string;
    sex: string;
    insurance: string;

    reason: string;
    report: string;
    medicines: string;
}


interface VisitFormOptions {
    onPreview:
        (
            draft: VisitDraft
        ) => void;

    onPrint:
        (
            draft: VisitDraft
        ) => void;

    onSubmit:
        (
            draft: VisitDraft
        ) => void;
}


export interface VisitFormController {
    element: HTMLFormElement;

    fillSelection:
        (
            owner: Customer,
            pet: PetSummary
        ) => void;

    reset:
        () => void;

    getDraft:
        () => VisitDraft | null;

    setStatus:
        (
            message: string,
            type?: "info" | "success" | "error"
        ) => void;
}


/* =====================================
   DATE
===================================== */

const getTodayISODate = (): string => {

    const today =
        new Date();


    const year =
        today.getFullYear();


    const month =
        String(
            today.getMonth() + 1
        ).padStart(
            2,
            "0"
        );


    const day =
        String(
            today.getDate()
        ).padStart(
            2,
            "0"
        );


    return `${year}-${month}-${day}`;
};


/* =====================================
   FIELD HELPERS
===================================== */

const createInputField = (
    labelText: string,
    id: string,
    options?: {
        type?: string;
        readonly?: boolean;
        required?: boolean;
        helpText?: string;
        fullWidth?: boolean;
    }
): {
    wrapper: HTMLDivElement;
    input: HTMLInputElement;
} => {

    const wrapper =
        document.createElement(
            "div"
        );


    wrapper.className =
        "form-field";


    if (
        options?.fullWidth
    ) {
        wrapper.classList.add(
            "form-field-full"
        );
    }


    const label =
        document.createElement(
            "label"
        );


    label.htmlFor =
        id;


    label.textContent =
        labelText;


    const input =
        document.createElement(
            "input"
        );


    input.id =
        id;


    input.name =
        id;


    input.type =
        options?.type
        ?? "text";


    input.readOnly =
        options?.readonly
        ?? false;


    input.required =
        options?.required
        ?? false;


    wrapper.append(
        label,
        input
    );


    if (
        options?.helpText
    ) {

        const help =
            document.createElement(
                "small"
            );


        help.className =
            "field-help";


        help.textContent =
            options.helpText;


        wrapper.appendChild(
            help
        );

    }


    return {
        wrapper,
        input
    };
};


const createTextareaField = (
    labelText: string,
    id: string,
    required: boolean,
    className?: string
): {
    wrapper: HTMLDivElement;
    textarea: HTMLTextAreaElement;
} => {

    const wrapper =
        document.createElement(
            "div"
        );


    wrapper.className =
        "form-field";


    const label =
        document.createElement(
            "label"
        );


    label.htmlFor =
        id;


    label.textContent =
        labelText;


    const textarea =
        document.createElement(
            "textarea"
        );


    textarea.id =
        id;


    textarea.name =
        id;


    textarea.required =
        required;


    if (
        className
    ) {
        textarea.className =
            className;
    }


    wrapper.append(
        label,
        textarea
    );


    return {
        wrapper,
        textarea
    };
};


const createSectionHeading = (
    title: string,
    badge?: string
): HTMLDivElement => {

    const heading =
        document.createElement(
            "div"
        );


    heading.className =
        "visit-form-section-heading";


    const titleElement =
        document.createElement(
            "h4"
        );


    titleElement.textContent =
        title;


    heading.appendChild(
        titleElement
    );


    if (
        badge
    ) {

        const badgeElement =
            document.createElement(
                "span"
            );


        badgeElement.className =
            "auto-filled-label";


        badgeElement.textContent =
            badge;


        heading.appendChild(
            badgeElement
        );

    }


    return heading;
};


/* =====================================
   FORM
===================================== */

export const createVisitForm = (
    options: VisitFormOptions
): VisitFormController => {

    let selectedOwner:
        Customer | null =
        null;


    let selectedPet:
        PetSummary | null =
        null;


    const form =
        document.createElement(
            "form"
        );


    form.className =
        "visit-form";


    form.noValidate =
        false;


    /* VISIT INFORMATION */

    const visitInformationSection =
        document.createElement(
            "div"
        );


    visitInformationSection.className =
        "visit-form-section";


    visitInformationSection.appendChild(
        createSectionHeading(
            "Käynnin tiedot"
        )
    );


    const visitInformationGrid =
        document.createElement(
            "div"
        );


    visitInformationGrid.className =
        "visit-form-grid";


    const dateField =
        createInputField(
            "Päivämäärä",
            "visitDate",
            {
                type: "date",
                required: true
            }
        );


    dateField.input.value =
        getTodayISODate();


    const veterinarianField =
        createInputField(
            "Eläinlääkäri",
            "visitVeterinarian",
            {
                required: true
            }
        );


    veterinarianField.input.value =
        "Erno Miettinen";


    visitInformationGrid.append(
        dateField.wrapper,
        veterinarianField.wrapper
    );


    visitInformationSection.appendChild(
        visitInformationGrid
    );


    /* OWNER */

    const ownerSection =
        document.createElement(
            "div"
        );


    ownerSection.className =
        "visit-form-section";


    ownerSection.appendChild(
        createSectionHeading(
            "Omistajan tiedot",
            "Automaattinen"
        )
    );


    const ownerGrid =
        document.createElement(
            "div"
        );


    ownerGrid.className =
        "visit-form-grid";


    const ownerName =
        createInputField(
            "Nimi",
            "visitOwnerName",
            {
                readonly: true
            }
        );


    const ownerPhone =
        createInputField(
            "Puhelin",
            "visitOwnerPhone",
            {
                readonly: true
            }
        );


    const ownerAddress =
        createInputField(
            "Osoite",
            "visitOwnerAddress",
            {
                readonly: true,
                fullWidth: true
            }
        );


    const ownerEmail =
        createInputField(
            "Sähköposti",
            "visitOwnerEmail",
            {
                type: "email",
                readonly: true,
                fullWidth: true
            }
        );


    ownerGrid.append(
        ownerName.wrapper,
        ownerPhone.wrapper,
        ownerAddress.wrapper,
        ownerEmail.wrapper
    );


    ownerSection.appendChild(
        ownerGrid
    );


    /* PATIENT */

    const patientSection =
        document.createElement(
            "div"
        );


    patientSection.className =
        "visit-form-section";


    patientSection.appendChild(
        createSectionHeading(
            "Lemmikin tiedot",
            "Potilaskortista"
        )
    );


    const patientGrid =
        document.createElement(
            "div"
        );


    patientGrid.className =
        "visit-form-grid";


    const petName =
        createInputField(
            "Nimi",
            "visitPetName",
            {
                readonly: true
            }
        );


    const species =
        createInputField(
            "Laji",
            "visitSpecies",
            {
                readonly: true
            }
        );


    const birthDate =
        createInputField(
            "Syntymäaika",
            "visitBirthDate",
            {
                readonly: true
            }
        );


    const weight =
        createInputField(
            "Paino",
            "visitWeight",
            {
                helpText:
                    "Painon voi päivittää käynnillä."
            }
        );


    const breed =
        createInputField(
            "Rotu",
            "visitBreed",
            {
                readonly: true
            }
        );


    const sex =
        createInputField(
            "Sukupuoli",
            "visitSex",
            {
                readonly: true
            }
        );


    const insurance =
        createInputField(
            "Vakuutus",
            "visitInsurance",
            {
                fullWidth: true
            }
        );


    patientGrid.append(
        petName.wrapper,
        species.wrapper,
        birthDate.wrapper,
        weight.wrapper,
        breed.wrapper,
        sex.wrapper,
        insurance.wrapper
    );


    patientSection.appendChild(
        patientGrid
    );


    /* CONTENT */

    const contentSection =
        document.createElement(
            "div"
        );


    contentSection.className =
        "visit-form-section";


    contentSection.appendChild(
        createSectionHeading(
            "Käynnin sisältö"
        )
    );


    const reason =
        createTextareaField(
            "Käynnin syy *",
            "visitReason",
            true
        );


    const report =
        createTextareaField(
            "Käyntikertomus *",
            "visitReport",
            true,
            "visit-report-textarea"
        );


    const medicines =
        createTextareaField(
            "Käytetyt lääkkeet",
            "visitMedicines",
            false
        );


    contentSection.append(
        reason.wrapper,
        report.wrapper,
        medicines.wrapper
    );


    /* STATUS */

    const status =
        document.createElement(
            "p"
        );


    status.className =
        "visit-form-status";


    status.setAttribute(
        "role",
        "status"
    );


    status.setAttribute(
        "aria-live",
        "polite"
    );


    /* ACTIONS */

    const actions =
        document.createElement(
            "div"
        );


    actions.className =
        "visit-form-actions";


    const previewButton =
        document.createElement(
            "button"
        );


    previewButton.type =
        "button";


    previewButton.className =
        "admin-button admin-button-secondary";


    previewButton.textContent =
        "Esikatsele tulostetta";


    const printButton =
        document.createElement(
            "button"
        );


    printButton.type =
        "button";


    printButton.className =
        "admin-button admin-button-secondary";


    printButton.textContent =
        "Tulosta";


    const saveButton =
        document.createElement(
            "button"
        );


    saveButton.type =
        "submit";


    saveButton.className =
        "admin-button admin-button-primary";


    saveButton.textContent =
        "Tallenna käyntikertomus";


    actions.append(
        previewButton,
        printButton,
        saveButton
    );


    const developmentNote =
        document.createElement(
            "p"
        );


    developmentNote.className =
        "visit-development-note";


    developmentNote.textContent =
        "Kehitysversio: tallennusta tietokantaan ei ole vielä käytössä.";


    form.append(
        visitInformationSection,
        ownerSection,
        patientSection,
        contentSection,
        actions,
        status,
        developmentNote
    );


    /* DRAFT */

    const getDraft =
        (): VisitDraft | null => {

            if (
                !selectedOwner
                ||
                !selectedPet
            ) {
                return null;
            }


            return {
                date:
                    dateField.input.value,

                veterinarian:
                    veterinarianField.input.value
                        .trim(),

                ownerName:
                    ownerName.input.value,

                ownerPhone:
                    ownerPhone.input.value,

                ownerAddress:
                    ownerAddress.input.value,

                ownerEmail:
                    ownerEmail.input.value,

                petName:
                    petName.input.value,

                species:
                    species.input.value,

                birthDate:
                    birthDate.input.value,

                weight:
                    weight.input.value
                        .trim(),

                breed:
                    breed.input.value,

                sex:
                    sex.input.value,

                insurance:
                    insurance.input.value
                        .trim(),

                reason:
                    reason.textarea.value
                        .trim(),

                report:
                    report.textarea.value
                        .trim(),

                medicines:
                    medicines.textarea.value
                        .trim()
            };
        };


    /* STATUS */

    const setStatus = (
        message: string,
        type:
            "info"
            | "success"
            | "error" =
            "info"
    ): void => {

        status.textContent =
            message;


        status.className =
            `visit-form-status visit-form-status-${type}`;
    };


    const requirePatient =
        (): VisitDraft | null => {

            const draft =
                getDraft();


            if (
                !draft
            ) {
                setStatus(
                    "Valitse ensin omistaja ja lemmikki.",
                    "error"
                );


                return null;
            }


            return draft;
        };


    /* PREVIEW */

    previewButton.addEventListener(
        "click",
        () => {

            const draft =
                requirePatient();


            if (
                draft
            ) {
                options.onPreview(
                    draft
                );
            }

        }
    );


    /* PRINT */

    printButton.addEventListener(
        "click",
        () => {

            const draft =
                requirePatient();


            if (
                draft
            ) {
                options.onPrint(
                    draft
                );
            }

        }
    );


    /* SAVE */

    form.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();


            const draft =
                requirePatient();


            if (
                !draft
            ) {
                return;
            }


            if (
                !form.checkValidity()
            ) {
                form.reportValidity();

                return;
            }


            options.onSubmit(
                draft
            );

        }
    );


    /* CONTROLLER */

    return {
        element:
            form,

        fillSelection:
            (
                owner: Customer,
                pet: PetSummary
            ): void => {

                selectedOwner =
                    owner;


                selectedPet =
                    pet;


                ownerName.input.value =
                    owner.name;


                ownerPhone.input.value =
                    owner.phone;


                ownerAddress.input.value =
                    owner.address;


                ownerEmail.input.value =
                    owner.email;


                petName.input.value =
                    pet.name;


                species.input.value =
                    pet.species;


                birthDate.input.value =
                    pet.birthDate;


                weight.input.value =
                    pet.weight;


                breed.input.value =
                    pet.breed;


                sex.input.value =
                    pet.sex;


                insurance.input.value =
                    pet.insurance;


                setStatus(
                    "",
                    "info"
                );
            },

        reset:
            (): void => {

                selectedOwner =
                    null;


                selectedPet =
                    null;


                ownerName.input.value =
                    "";


                ownerPhone.input.value =
                    "";


                ownerAddress.input.value =
                    "";


                ownerEmail.input.value =
                    "";


                petName.input.value =
                    "";


                species.input.value =
                    "";


                birthDate.input.value =
                    "";


                weight.input.value =
                    "";


                breed.input.value =
                    "";


                sex.input.value =
                    "";


                insurance.input.value =
                    "";


                reason.textarea.value =
                    "";


                report.textarea.value =
                    "";


                medicines.textarea.value =
                    "";


                setStatus(
                    "",
                    "info"
                );
            },

        getDraft:
            getDraft,

        setStatus:
            setStatus
    };
};