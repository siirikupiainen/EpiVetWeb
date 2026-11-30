/*
    BOOKING FORM COMPONENT

    Luo ajanvaraussivun varauspyyntölomakkeen.

    Lomake kerää asiakkaan, lemmikin ja ajanvarauksen tiedot
    yhteen BookingRequest-objektiin.

    Nykyisessä versiossa tietoja ei vielä tallenneta eikä
    lähetetä oikeaan tietokantaan. Rakenne on kuitenkin tehty
    valmiiksi myöhempää backend-API-yhteyttä varten.
*/


interface BookingRequest {
    customerName: string;
    phone: string;
    email: string;

    petName: string;
    species: string;
    breed: string;
    petAge: string;

    service: string;
    preferredDate: string;
    preferredTime: string;

    reason: string;
    additionalInfo: string;

    consent: boolean;
}


interface SelectOption {
    value: string;
    label: string;
}


const speciesOptions: SelectOption[] = [
    {
        value: "",
        label: "Valitse",
    },
    {
        value: "koira",
        label: "Koira",
    },
    {
        value: "kissa",
        label: "Kissa",
    },
    {
        value: "kani",
        label: "Kani",
    },
    {
        value: "marsu",
        label: "Marsu",
    },
    {
        value: "muu",
        label: "Muu",
    },
];


const serviceOptions: SelectOption[] = [
    {
        value: "",
        label: "Valitse palvelu",
    },
    {
        value: "vastaanotto",
        label: "Vastaanottokäynti",
    },
    {
        value: "rokotus",
        label: "Rokotus",
    },
    {
        value: "hammashoito",
        label: "Hammashoito",
    },
    {
        value: "laboratorio",
        label: "Laboratorio / näytteenotto",
    },
    {
        value: "ultraaani",
        label: "Ultraäänitutkimus",
    },
    {
        value: "rontgen",
        label: "Röntgentutkimus",
    },
    {
        value: "kirurgia",
        label: "Kirurgia / leikkausarvio",
    },
    {
        value: "muu",
        label: "Muu / en ole varma",
    },
];


const timeOptions: SelectOption[] = [
    {
        value: "",
        label: "Ei väliä",
    },
    {
        value: "aamu",
        label: "Aamupäivä",
    },
    {
        value: "paiva",
        label: "Päivä",
    },
];


const createInputField = (
    labelText: string,
    id: string,
    type: string,
    required = false,
    fullWidth = false,
    autocomplete?: HTMLInputElement["autocomplete"],
    placeholder?: string
): HTMLDivElement => {
    const field =
        document.createElement("div");

    field.className =
        fullWidth
            ? "form-field form-field-full"
            : "form-field";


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


const createSelectField = (
    labelText: string,
    id: string,
    options: SelectOption[],
    required = false,
    fullWidth = false
): HTMLDivElement => {
    const field =
        document.createElement("div");

    field.className =
        fullWidth
            ? "form-field form-field-full"
            : "form-field";


    const label =
        document.createElement("label");

    label.htmlFor =
        id;

    label.textContent =
        required
            ? `${labelText} *`
            : labelText;


    const select =
        document.createElement("select");

    select.id =
        id;

    select.name =
        id;

    select.required =
        required;


    options.forEach((optionData) => {
        const option =
            document.createElement("option");

        option.value =
            optionData.value;

        option.textContent =
            optionData.label;

        select.appendChild(
            option
        );
    });


    field.append(
        label,
        select
    );


    return field;
};


const createTextareaField = (
    labelText: string,
    id: string,
    rows: number,
    required = false,
    placeholder?: string
): HTMLDivElement => {
    const field =
        document.createElement("div");

    field.className =
        "form-field form-field-full";


    const label =
        document.createElement("label");

    label.htmlFor =
        id;

    label.textContent =
        required
            ? `${labelText} *`
            : labelText;


    const textarea =
        document.createElement("textarea");

    textarea.id =
        id;

    textarea.name =
        id;

    textarea.rows =
        rows;

    textarea.required =
        required;


    if (placeholder) {
        textarea.placeholder =
            placeholder;
    }


    field.append(
        label,
        textarea
    );


    return field;
};


const createFieldset = (
    legendText: string
): {
    fieldset: HTMLFieldSetElement;
    grid: HTMLDivElement;
} => {
    const fieldset =
        document.createElement("fieldset");


    const legend =
        document.createElement("legend");

    legend.textContent =
        legendText;


    const grid =
        document.createElement("div");

    grid.className =
        "form-grid";


    fieldset.append(
        legend,
        grid
    );


    return {
        fieldset,
        grid,
    };
};


const getInputValue = (
    id: string
): string => {
    const input =
        document.getElementById(id) as
        HTMLInputElement |
        HTMLSelectElement |
        HTMLTextAreaElement |
        null;

    return input?.value.trim() ?? "";
};


const createBookingRequest = (): BookingRequest => {
    const consent =
        document.getElementById("consent") as
        HTMLInputElement | null;


    return {
        customerName:
            getInputValue("customerName"),

        phone:
            getInputValue("phone"),

        email:
            getInputValue("email"),

        petName:
            getInputValue("petName"),

        species:
            getInputValue("species"),

        breed:
            getInputValue("breed"),

        petAge:
            getInputValue("petAge"),

        service:
            getInputValue("service"),

        preferredDate:
            getInputValue("preferredDate"),

        preferredTime:
            getInputValue("preferredTime"),

        reason:
            getInputValue("reason"),

        additionalInfo:
            getInputValue("additionalInfo"),

        consent:
            consent?.checked ?? false,
    };
};


const handleBookingSubmit = (
    event: SubmitEvent
): void => {
    event.preventDefault();


    const form =
        event.currentTarget as HTMLFormElement;


    if (!form.checkValidity()) {
        form.reportValidity();

        return;
    }


    const bookingRequest =
        createBookingRequest();


    /*
        BACKEND CONNECTION

        Myöhemmin bookingRequest lähetetään backendille
        esimerkiksi POST /api/bookings -rajapintaan.

        Tietoja ei tallenneta localStorageen.
    */


    console.log(
        "Booking request ready for API:",
        bookingRequest
    );


    const status =
        document.getElementById(
            "bookingFormStatus"
        );


    if (status) {
        status.textContent =
            "Varauspyyntö on valmis lähetettäväksi. Demo-versiossa tietoja ei vielä lähetetä klinikalle.";
    }
};


export const renderBookingForm = (): void => {
    const bookingPage =
        document.getElementById(
            "bookingPage"
        );

    if (!bookingPage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "booking-section";


    const container =
        document.createElement("div");

    container.className =
        "container booking-grid";

    container.id =
        "bookingGrid";


    /* FORM CARD */

    const formCard =
        document.createElement("div");

    formCard.className =
        "booking-form-card";


    /* HEADING */

    const heading =
        document.createElement("div");

    heading.className =
        "booking-form-heading";


    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "Varauspyyntö";


    const title =
        document.createElement("h2");

    title.textContent =
        "Täytä asiakkaan ja lemmikin tiedot.";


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
        "booking-form";

    form.id =
        "bookingForm";


    /* CUSTOMER */

    const customer =
        createFieldset(
            "Omistajan tiedot"
        );


    customer.grid.append(
        createInputField(
            "Nimi",
            "customerName",
            "text",
            true,
            false,
            "name"
        ),

        createInputField(
            "Puhelinnumero",
            "phone",
            "tel",
            true,
            false,
            "tel"
        ),

        createInputField(
            "Sähköposti",
            "email",
            "email",
            true,
            true,
            "email"
        )
    );


    /* PET */

    const pet =
        createFieldset(
            "Lemmikin tiedot"
        );


    pet.grid.append(
        createInputField(
            "Lemmikin nimi",
            "petName",
            "text",
            true
        ),

        createSelectField(
            "Eläinlaji",
            "species",
            speciesOptions,
            true
        ),

        createInputField(
            "Rotu",
            "breed",
            "text"
        ),

        createInputField(
            "Ikä",
            "petAge",
            "text",
            false,
            false,
            undefined,
            "Esim. 5 vuotta"
        )
    );


    /* APPOINTMENT */

    const appointment =
        createFieldset(
            "Ajanvarauksen tiedot"
        );


    appointment.grid.append(
        createSelectField(
            "Palvelu",
            "service",
            serviceOptions,
            true,
            true
        ),

        createInputField(
            "Toivottu päivä",
            "preferredDate",
            "date"
        ),

        createSelectField(
            "Toivottu kellonaika",
            "preferredTime",
            timeOptions
        ),

        createTextareaField(
            "Käynnin syy / oireet",
            "reason",
            6,
            true,
            "Kerro lyhyesti, miksi lemmikkisi tarvitsee ajan..."
        ),

        createTextareaField(
            "Lisätiedot",
            "additionalInfo",
            4,
            false,
            "Esimerkiksi lääkitykset, aikaisemmat tutkimukset tai muut huomioitavat asiat..."
        )
    );


    /* CONSENT */

    const consent =
        document.createElement("div");

    consent.className =
        "booking-consent";


    const consentInput =
        document.createElement("input");

    consentInput.type =
        "checkbox";

    consentInput.id =
        "consent";

    consentInput.name =
        "consent";

    consentInput.required =
        true;


    const consentLabel =
        document.createElement("label");

    consentLabel.htmlFor =
        "consent";

    consentLabel.textContent =
        "Hyväksyn, että antamiani tietoja käytetään ajanvarauspyyntöni käsittelyyn. *";


    consent.append(
        consentInput,
        consentLabel
    );


    /* SUBMIT */

    const submitButton =
        document.createElement("button");

    submitButton.type =
        "submit";

    submitButton.className =
        "button button-primary booking-submit";

    submitButton.textContent =
        "Lähetä varauspyyntö";


    const note =
        document.createElement("p");

    note.className =
        "booking-form-note";

    note.textContent =
        "Ajanvaraus ei ole vahvistettu ennen kuin klinikka on vahvistanut ajan.";


    const status =
        document.createElement("p");

    status.id =
        "bookingFormStatus";

    status.className =
        "booking-form-status";

    status.setAttribute(
        "aria-live",
        "polite"
    );


    /* BUILD FORM */

    form.append(
        customer.fieldset,
        pet.fieldset,
        appointment.fieldset,
        consent,
        submitButton,
        note,
        status
    );


    form.addEventListener(
        "submit",
        handleBookingSubmit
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


    bookingPage.appendChild(
        section
    );
};