/*
    CUSTOMERS MODAL

    Uuden asiakkaan ja ensimmäisen
    lemmikin lisääminen kehitysversioon.

    TODO:
    Korvaa myöhemmin backendin API-kutsulla.
*/


import {
    customers,
    getNextCustomerId,
    getNextPetId
} from "./customersData.js";


import type {
    Customer
} from "./customersData.js";


type UpdateHandler =
    () => void;


/* =====================================
   FIELD HELPER
===================================== */

const createField = (
    labelText: string,
    id: string,
    type = "text"
): {
    wrapper: HTMLDivElement;
    input: HTMLInputElement;
} => {

    const wrapper =
        document.createElement(
            "div"
        );


    wrapper.className =
        "customer-form-field";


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
        type;


    input.required =
        true;


    wrapper.append(
        label,
        input
    );


    return {
        wrapper,
        input
    };
};


/* =====================================
   MODAL
===================================== */

export const openNewCustomerModal = (
    onUpdate: UpdateHandler
): void => {

    const backdrop =
        document.createElement(
            "div"
        );


    backdrop.className =
        "customer-modal-backdrop";


    const modal =
        document.createElement(
            "div"
        );


    modal.className =
        "customer-modal";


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
        "newCustomerTitle"
    );


    const close = (): void => {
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
        "customer-modal-header";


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
        "Potilaskortisto";


    const heading =
        document.createElement(
            "h2"
        );


    heading.id =
        "newCustomerTitle";


    heading.textContent =
        "Uusi asiakas";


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
        "customer-modal-close";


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
        headingContainer,
        closeButton
    );


    /* =====================================
       FORM
    ===================================== */

    const form =
        document.createElement(
            "form"
        );


    form.className =
        "customer-form";


    /* OWNER */

    const ownerHeading =
        document.createElement(
            "h3"
        );


    ownerHeading.className =
        "customer-form-section-title";


    ownerHeading.textContent =
        "Omistajan tiedot";


    const nameField =
        createField(
            "Nimi",
            "customerName"
        );


    const phoneField =
        createField(
            "Puhelin",
            "customerPhone",
            "tel"
        );


    const emailField =
        createField(
            "Sähköposti",
            "customerEmail",
            "email"
        );


    const addressField =
        createField(
            "Osoite",
            "customerAddress"
        );


    addressField.wrapper.classList.add(
        "customer-form-field-full"
    );


    /* PET */

    const petHeading =
        document.createElement(
            "h3"
        );


    petHeading.className =
        "customer-form-section-title customer-form-field-full";


    petHeading.textContent =
        "Lemmikin tiedot";


    const petNameField =
        createField(
            "Lemmikin nimi",
            "customerPetName"
        );


    const petSpeciesField =
        createField(
            "Eläinlaji",
            "customerPetSpecies"
        );


    /* =====================================
       ACTIONS
    ===================================== */

    const actions =
        document.createElement(
            "div"
        );


    actions.className =
        "customer-modal-actions customer-form-field-full";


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


    const save =
        document.createElement(
            "button"
        );


    save.type =
        "submit";


    save.className =
        "admin-button admin-button-primary";


    save.textContent =
        "Tallenna asiakas";


    actions.append(
        cancel,
        save
    );


    form.append(
        ownerHeading,
        nameField.wrapper,
        phoneField.wrapper,
        emailField.wrapper,
        addressField.wrapper,
        petHeading,
        petNameField.wrapper,
        petSpeciesField.wrapper,
        actions
    );


    /* =====================================
       SUBMIT
    ===================================== */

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


            const customer:
                Customer = {

                id:
                    getNextCustomerId(),

                name:
                    nameField.input.value
                        .trim(),

                phone:
                    phoneField.input.value
                        .trim(),

                email:
                    emailField.input.value
                        .trim(),

                address:
                    addressField.input.value
                        .trim(),

                pets: [
                    {
                        id:
                            getNextPetId(),

                        name:
                            petNameField.input.value
                                .trim(),

                        species:
                            petSpeciesField.input.value
                                .trim(),

                        birthDate:
                            "",

                        weight:
                            "",

                        breed:
                            "",

                        sex:
                            "",

                        insurance:
                            ""
                    }
                ]
            };


            customers.push(
                customer
            );


            close();


            onUpdate();
        }
    );


    /* =====================================
       MODAL
    ===================================== */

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
};