/*
    OWNER MODALS

    Omistajan tietojen muokkaaminen
    ja uuden lemmikin lisääminen.

    Muutokset ovat vain muistissa.
    Backend-tallennus lisätään myöhemmin.
*/


import type {
    Customer,
    PetSummary
} from "./customersData.js";


import {
    getNextPetId
} from "./customersData.js";


type UpdateHandler =
    () => void;


/* =====================================
   FIELD
===================================== */

const createField = (
    labelText: string,
    id: string,
    value = "",
    type = "text",
    required = true,
    placeholder = ""
): {
    wrapper: HTMLDivElement;
    input: HTMLInputElement;
} => {

    const wrapper =
        document.createElement(
            "div"
        );


    wrapper.className =
        "owner-form-field";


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


    input.value =
        value;


    input.required =
        required;


    input.placeholder =
        placeholder;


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
   MODAL BASE
===================================== */

const createModal = (
    eyebrowText: string,
    titleText: string
): {
    backdrop: HTMLDivElement;
    modal: HTMLDivElement;
    content: HTMLDivElement;
    close: () => void;
} => {

    const backdrop =
        document.createElement(
            "div"
        );


    backdrop.className =
        "owner-modal-backdrop";


    const modal =
        document.createElement(
            "div"
        );


    modal.className =
        "owner-modal";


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
        "owner-modal-header";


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
        titleText;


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
        "owner-modal-close";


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


    const content =
        document.createElement(
            "div"
        );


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


    return {
        backdrop,
        modal,
        content,
        close
    };
};


/* =====================================
   EDIT OWNER
===================================== */

export const openEditOwnerModal = (
    owner: Customer,
    onUpdate: UpdateHandler
): void => {

    const {
        backdrop,
        content,
        close
    } = createModal(
        "Potilaskortisto",
        "Muokkaa omistajan tietoja"
    );


    const form =
        document.createElement(
            "form"
        );


    form.className =
        "owner-form";


    const name =
        createField(
            "Nimi",
            "editOwnerName",
            owner.name,
            "text",
            true,
            "Esim. Testi Asiakas"
        );


    const phone =
        createField(
            "Puhelin",
            "editOwnerPhone",
            owner.phone,
            "tel",
            true,
            "Esim. 050 123 4567"
        );


    const email =
        createField(
            "Sähköposti",
            "editOwnerEmail",
            owner.email,
            "email",
            true,
            "Esim. asiakas@example.com"
        );


    const address =
        createField(
            "Osoite",
            "editOwnerAddress",
            owner.address,
            "text",
            true,
            "Esim. Testitie 1, 02780 Espoo"
        );


    address.wrapper.classList.add(
        "owner-form-field-full"
    );


    const actions =
        document.createElement(
            "div"
        );


    actions.className =
        "owner-modal-actions owner-form-field-full";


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
        "Tallenna muutokset";


    actions.append(
        cancel,
        save
    );


    form.append(
        name.wrapper,
        phone.wrapper,
        email.wrapper,
        address.wrapper,
        actions
    );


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


            owner.name =
                name.input.value
                    .trim();


            owner.phone =
                phone.input.value
                    .trim();


            owner.email =
                email.input.value
                    .trim();


            owner.address =
                address.input.value
                    .trim();


            close();

            onUpdate();
        }
    );


    content.appendChild(
        form
    );


    document.body.appendChild(
        backdrop
    );
};


/* =====================================
   ADD PET
===================================== */

export const openAddPetModal = (
    owner: Customer,
    onUpdate: UpdateHandler
): void => {

    const {
        backdrop,
        content,
        close
    } = createModal(
        "Potilaskortisto",
        "Lisää lemmikki"
    );


    const form =
        document.createElement(
            "form"
        );


    form.className =
        "owner-form";


    const name =
        createField(
            "Nimi",
            "newPetName",
            "",
            "text",
            true,
            "Esim. Hertta"
        );


    const species =
        createField(
            "Eläinlaji",
            "newPetSpecies",
            "",
            "text",
            true,
            "Esim. Koira"
        );


    const breed =
        createField(
            "Rotu",
            "newPetBreed",
            "",
            "text",
            false,
            "Esim. Schipperke"
        );


    const birthDate =
        createField(
            "Syntymäaika",
            "newPetBirthDate",
            "",
            "text",
            false,
            "Esim. 28.11.2016"
        );


    const sex =
        createField(
            "Sukupuoli",
            "newPetSex",
            "",
            "text",
            false,
            "Esim. leikattu narttu"
        );


    const weight =
        createField(
            "Paino",
            "newPetWeight",
            "",
            "text",
            false,
            "Esim. 7,1 kg"
        );


    const insurance =
        createField(
            "Vakuutus",
            "newPetInsurance",
            "",
            "text",
            false,
            "Esim. Agria"
        );


    insurance.wrapper.classList.add(
        "owner-form-field-full"
    );


    const actions =
        document.createElement(
            "div"
        );


    actions.className =
        "owner-modal-actions owner-form-field-full";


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
        "Lisää lemmikki";


    actions.append(
        cancel,
        save
    );


    form.append(
        name.wrapper,
        species.wrapper,
        breed.wrapper,
        birthDate.wrapper,
        sex.wrapper,
        weight.wrapper,
        insurance.wrapper,
        actions
    );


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


            const pet:
                PetSummary = {

                id:
                    getNextPetId(),

                name:
                    name.input.value
                        .trim(),

                species:
                    species.input.value
                        .trim(),

                breed:
                    breed.input.value
                        .trim(),

                birthDate:
                    birthDate.input.value
                        .trim(),

                sex:
                    sex.input.value
                        .trim(),

                weight:
                    weight.input.value
                        .trim(),

                insurance:
                    insurance.input.value
                        .trim()
            };


            owner.pets.push(
                pet
            );


            close();

            onUpdate();
        }
    );


    content.appendChild(
        form
    );


    document.body.appendChild(
        backdrop
    );
};