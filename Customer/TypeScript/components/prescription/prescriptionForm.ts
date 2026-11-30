/*
    PRESCRIPTION FORM COMPONENT

    Luo reseptipyyntösivun lomakkeen.

    Lomake kerää reseptipyynnön tiedot yhteen
    PrescriptionRequest-objektiin.

    Nykyisessä versiossa tietoja ei vielä tallenneta
    eikä lähetetä oikeaan tietokantaan.
    Rakenne on tehty valmiiksi myöhempää backend-API-yhteyttä varten.
*/


type PrescriptionType =
    "renewal" |
    "new";


interface PrescriptionRequest {
    pharmacy: string;
    applicantName: string;
    address: string;
    petInfo: string;
    medicine: string;
    purpose: string;
    phone: string;
    prescriptionType: PrescriptionType;
}


const createInputField = (
    labelText: string,
    id: string,
    type: string,
    required = false,
    autocomplete?: HTMLInputElement["autocomplete"],
    placeholder?: string
): HTMLDivElement => {
    const field =
        document.createElement("div");

    field.className =
        "form-field";


    const label =
        document.createElement("label");

    label.htmlFor =
        id;

    label.textContent =
        required
            ? `${labelText} *`
            : labelText;


    const input =
        document.createElement("input");

    input.type =
        type;

    input.id =
        id;

    input.name =
        id;

    input.required =
        required;


    if (autocomplete) {
        input.autocomplete =
            autocomplete;
    }


    if (placeholder) {
        input.placeholder =
            placeholder;
    }


    field.append(
        label,
        input
    );


    return field;
};


const createRadioOption = (
    value: PrescriptionType,
    labelText: string
): HTMLLabelElement => {
    const label =
        document.createElement("label");

    label.className =
        "radio-option";


    const input =
        document.createElement("input");

    input.type =
        "radio";

    input.name =
        "prescriptionType";

    input.value =
        value;

    input.required =
        true;


    const text =
        document.createElement("span");

    text.textContent =
        labelText;


    label.append(
        input,
        text
    );


    return label;
};


const getInputValue = (
    id: string
): string => {
    const input =
        document.getElementById(id) as
        HTMLInputElement | null;


    return input?.value.trim() ?? "";
};


const getPrescriptionType =
    (): PrescriptionType | null => {
        const selected =
            document.querySelector<HTMLInputElement>(
                'input[name="prescriptionType"]:checked'
            );


        if (
            selected?.value === "renewal" ||
            selected?.value === "new"
        ) {
            return selected.value;
        }


        return null;
    };


const createPrescriptionRequest =
    (): PrescriptionRequest | null => {
        const prescriptionType =
            getPrescriptionType();


        if (!prescriptionType) {
            return null;
        }


        return {
            pharmacy:
                getInputValue("pharmacy"),

            applicantName:
                getInputValue("applicantName"),

            address:
                getInputValue("address"),

            petInfo:
                getInputValue("petInfo"),

            medicine:
                getInputValue("medicine"),

            purpose:
                getInputValue("purpose"),

            phone:
                getInputValue("phone"),

            prescriptionType,
        };
    };


const handlePrescriptionSubmit = (
    event: SubmitEvent
): void => {
    event.preventDefault();


    const form =
        event.currentTarget as HTMLFormElement;


    if (!form.checkValidity()) {
        form.reportValidity();

        return;
    }


    const prescriptionRequest =
        createPrescriptionRequest();


    if (!prescriptionRequest) {
        return;
    }


    /*
        BACKEND CONNECTION

        Myöhemmin prescriptionRequest lähetetään backendille
        esimerkiksi POST /api/prescriptions -rajapintaan.

        Tietoja ei tallenneta localStorageen.
    */


    console.log(
        "Prescription request ready for API:",
        prescriptionRequest
    );


    const status =
        document.getElementById(
            "prescriptionFormStatus"
        );


    if (status) {
        status.textContent =
            "Reseptipyyntö on valmis lähetettäväksi. Demo-versiossa tietoja ei vielä lähetetä klinikalle.";
    }
};


export const renderPrescriptionForm = (): void => {
    const prescriptionPage =
        document.getElementById(
            "prescriptionPage"
        );

    if (!prescriptionPage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "prescription-section";


    /* GRID */

    const container =
        document.createElement("div");

    container.className =
        "container prescription-grid";

    container.id =
        "prescriptionGrid";


    /* FORM CARD */

    const formCard =
        document.createElement("div");

    formCard.className =
        "prescription-form-card";


    /* HEADING */

    const heading =
        document.createElement("div");

    heading.className =
        "prescription-form-heading";


    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "Lomake";


    const title =
        document.createElement("h2");

    title.textContent =
        "Reseptipyyntö";


    const headingText =
        document.createElement("p");

    headingText.textContent =
        "Pakolliset kentät on merkitty tähdellä (*).";


    heading.append(
        eyebrow,
        title,
        headingText
    );


    /* FORM */

    const form =
        document.createElement("form");

    form.className =
        "prescription-form";

    form.id =
        "prescriptionForm";


    /* PRESCRIPTION DETAILS */

    const detailsFieldset =
        document.createElement("fieldset");


    const detailsLegend =
        document.createElement("legend");

    detailsLegend.textContent =
        "Reseptin tiedot";


    const detailsGrid =
        document.createElement("div");

    detailsGrid.className =
        "form-grid";


    detailsGrid.append(
        createInputField(
            "Apteekki, mihin haluat reseptin soitettavan?",
            "pharmacy",
            "text",
            true
        ),

        createInputField(
            "Lääkkeen hakijan etu- ja sukunimi",
            "applicantName",
            "text",
            true,
            "name"
        ),

        createInputField(
            "Lääkkeen hakijan kotiosoite",
            "address",
            "text",
            true,
            "street-address"
        ),

        createInputField(
            "Lemmikin laji, kutsumanimi ja paino",
            "petInfo",
            "text",
            true,
            undefined,
            "Esim. koira, Brianna, 24 kg"
        ),

        createInputField(
            "Lääke ja lääkkeen vahvuus, jos tiedossa etukäteen",
            "medicine",
            "text",
            true
        ),

        createInputField(
            "Käyttöaihe",
            "purpose",
            "text",
            true
        ),

        createInputField(
            "Puhelinnumero",
            "phone",
            "tel",
            true,
            "tel"
        )
    );


    detailsFieldset.append(
        detailsLegend,
        detailsGrid
    );


    /* PRESCRIPTION TYPE */

    const typeFieldset =
        document.createElement("fieldset");

    typeFieldset.className =
        "prescription-type-fieldset";


    const typeLegend =
        document.createElement("legend");

    typeLegend.textContent =
        "Onko kyseessä uusinta vai uusi resepti?";


    const radioOptions =
        document.createElement("div");

    radioOptions.className =
        "radio-options";


    radioOptions.append(
        createRadioOption(
            "renewal",
            "Uusinta reseptille"
        ),

        createRadioOption(
            "new",
            "Uusi resepti"
        )
    );


    typeFieldset.append(
        typeLegend,
        radioOptions
    );


    /* SUBMIT */

    const submitButton =
        document.createElement("button");

    submitButton.type =
        "submit";

    submitButton.className =
        "button button-primary prescription-submit";

    submitButton.textContent =
        "Lähetä reseptipyyntö";


    /* PRICE NOTICE */

    const priceNotice =
        document.createElement("div");

    priceNotice.className =
        "prescription-price-notice";


    const priceTitle =
        document.createElement("strong");

    priceTitle.textContent =
        "Puhelinreseptipalkkio on 40 €.";


    const priceText =
        document.createElement("p");

    priceText.textContent =
        "Maksu veloitetaan asiakkaalta lääkettä hakiessa apteekista.";


    priceNotice.append(
        priceTitle,
        priceText
    );


    /* STATUS */

    const status =
        document.createElement("p");

    status.id =
        "prescriptionFormStatus";

    status.className =
        "prescription-form-status";

    status.setAttribute(
        "aria-live",
        "polite"
    );


    /* BUILD FORM */

    form.append(
        detailsFieldset,
        typeFieldset,
        submitButton,
        priceNotice,
        status
    );


    form.addEventListener(
        "submit",
        handlePrescriptionSubmit
    );


    formCard.append(
        heading,
        form
    );


    container.appendChild(
        formCard
    );


    section.appendChild(
        container
    );


    prescriptionPage.appendChild(
        section
    );
};