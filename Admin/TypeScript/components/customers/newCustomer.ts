/*
    NEW CUSTOMER PAGE

    Uuden asiakkaan ja ensimmäisen
    lemmikin lisääminen.

    TODO:
    Korvaa kehitysvaiheen muistissa oleva
    tallennus backendin API-kutsulla.
*/


import {
    customers,
    getNextCustomerId,
    getNextPetId
} from "./customersData.js";


import type {
    Customer,
    PetSummary
} from "./customersData.js";


/* =====================================
   FIELD HELPERS
===================================== */

const createInputField = (
    labelText: string,
    id: string,
    options?: {
        type?: string;
        required?: boolean;
        placeholder?: string;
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
        "new-customer-field";


    if (
        options?.fullWidth
    ) {
        wrapper.classList.add(
            "new-customer-field-full"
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


    input.required =
        options?.required
        ?? false;


    input.placeholder =
        options?.placeholder
        ?? "";


    wrapper.append(
        label,
        input
    );


    return {
        wrapper,
        input
    };
};


const createSectionHeading = (
    eyebrowText: string,
    titleText: string,
    descriptionText: string
): HTMLDivElement => {

    const heading =
        document.createElement(
            "div"
        );


    heading.className =
        "new-customer-section-heading";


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


    const description =
        document.createElement(
            "p"
        );


    description.textContent =
        descriptionText;


    heading.append(
        eyebrow,
        title,
        description
    );


    return heading;
};


/* =====================================
   PAGE
===================================== */

export const renderNewCustomer =
    (): void => {

        const page =
            document.getElementById(
                "newCustomerPage"
            );


        if (
            !page
        ) {
            return;
        }


        /* BACK */

        const back =
            document.createElement(
                "a"
            );


        back.href =
            "customers.html";


        back.className =
            "admin-text-link new-customer-back";


        back.textContent =
            "← Takaisin potilaskortistoon";


        /* FORM */

        const form =
            document.createElement(
                "form"
            );


        form.className =
            "new-customer-form";


        /* =====================================
           OWNER
        ===================================== */

        const ownerSection =
            document.createElement(
                "section"
            );


        ownerSection.className =
            "new-customer-section";


        ownerSection.appendChild(
            createSectionHeading(
                "Omistajan tiedot",
                "Asiakas",
                "Lisää asiakkaan yhteystiedot."
            )
        );


        const ownerGrid =
            document.createElement(
                "div"
            );


        ownerGrid.className =
            "new-customer-grid";


        const ownerName =
            createInputField(
                "Nimi *",
                "newCustomerName",
                {
                    required: true,
                    placeholder:
                        "Etunimi Sukunimi"
                }
            );


        const ownerPhone =
            createInputField(
                "Puhelin *",
                "newCustomerPhone",
                {
                    type: "tel",
                    required: true,
                    placeholder:
                        "040 123 4567"
                }
            );


        const ownerEmail =
            createInputField(
                "Sähköposti *",
                "newCustomerEmail",
                {
                    type: "email",
                    required: true,
                    placeholder:
                        "asiakas@example.com"
                }
            );


        const ownerAddress =
            createInputField(
                "Osoite *",
                "newCustomerAddress",
                {
                    required: true,
                    fullWidth: true,
                    placeholder:
                        "Katuosoite, postinumero ja kaupunki"
                }
            );


        ownerGrid.append(
            ownerName.wrapper,
            ownerPhone.wrapper,
            ownerEmail.wrapper,
            ownerAddress.wrapper
        );


        ownerSection.appendChild(
            ownerGrid
        );


        /* =====================================
           PET
        ===================================== */

        const petSection =
            document.createElement(
                "section"
            );


        petSection.className =
            "new-customer-section";


        petSection.appendChild(
            createSectionHeading(
                "Potilaan tiedot",
                "Lemmikki",
                "Lisää asiakkaan ensimmäinen lemmikki."
            )
        );


        const petGrid =
            document.createElement(
                "div"
            );


        petGrid.className =
            "new-customer-grid";


        const petName =
            createInputField(
                "Nimi *",
                "newPetName",
                {
                    required: true
                }
            );


        const petSpecies =
            createInputField(
                "Eläinlaji *",
                "newPetSpecies",
                {
                    required: true,
                    placeholder:
                        "Koira, kissa..."
                }
            );


        const petBreed =
            createInputField(
                "Rotu",
                "newPetBreed"
            );


        const petBirthDate =
            createInputField(
                "Syntymäaika",
                "newPetBirthDate",
                {
                    placeholder:
                        "pp.kk.vvvv"
                }
            );


        const petSex =
            createInputField(
                "Sukupuoli",
                "newPetSex",
                {
                    placeholder:
                        "Esim. leikattu narttu"
                }
            );


        const petWeight =
            createInputField(
                "Paino",
                "newPetWeight",
                {
                    placeholder:
                        "Esim. 7,1 kg"
                }
            );


        const petInsurance =
            createInputField(
                "Vakuutus",
                "newPetInsurance",
                {
                    fullWidth: true
                }
            );


        petGrid.append(
            petName.wrapper,
            petSpecies.wrapper,
            petBreed.wrapper,
            petBirthDate.wrapper,
            petSex.wrapper,
            petWeight.wrapper,
            petInsurance.wrapper
        );


        petSection.appendChild(
            petGrid
        );


        /* =====================================
           STATUS
        ===================================== */

        const status =
            document.createElement(
                "p"
            );


        status.className =
            "new-customer-status";


        status.setAttribute(
            "role",
            "status"
        );


        status.setAttribute(
            "aria-live",
            "polite"
        );


        /* =====================================
           ACTIONS
        ===================================== */

        const actions =
            document.createElement(
                "div"
            );


        actions.className =
            "new-customer-actions";


        const cancel =
            document.createElement(
                "a"
            );


        cancel.href =
            "customers.html";


        cancel.className =
            "admin-button admin-button-secondary";


        cancel.textContent =
            "Peruuta";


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
            ownerSection,
            petSection,
            actions,
            status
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


                const pet:
                    PetSummary = {

                    id:
                        getNextPetId(),

                    name:
                        petName.input.value
                            .trim(),

                    species:
                        petSpecies.input.value
                            .trim(),

                    breed:
                        petBreed.input.value
                            .trim(),

                    birthDate:
                        petBirthDate.input.value
                            .trim(),

                    sex:
                        petSex.input.value
                            .trim(),

                    weight:
                        petWeight.input.value
                            .trim(),

                    insurance:
                        petInsurance.input.value
                            .trim()
                };


                const customer:
                    Customer = {

                    id:
                        getNextCustomerId(),

                    name:
                        ownerName.input.value
                            .trim(),

                    phone:
                        ownerPhone.input.value
                            .trim(),

                    email:
                        ownerEmail.input.value
                            .trim(),

                    address:
                        ownerAddress.input.value
                            .trim(),

                    pets: [
                        pet
                    ]
                };


                customers.push(
                    customer
                );


                status.textContent =
                    "Asiakas luotu kehitysversioon. Tietokantatallennus otetaan käyttöön backend-vaiheessa.";


                status.className =
                    "new-customer-status new-customer-status-success";


                /*
                    Emme siirry automaattisesti toiselle sivulle,
                    koska frontendin testidata häviää
                    sivulatauksessa ennen backendin valmistumista.
                */
            }
        );


        page.append(
            back,
            form
        );
    };