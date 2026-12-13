/*
    ADMIN LOGIN

    Rakentaa Admin-puolen kirjautumisnäkymän
    ja käsittelee väliaikaisen frontend-loginin.

    TODO:
    Korvaa demo-kirjautuminen myöhemmin
    backendin autentikoinnilla.
*/


const DEMO_USERNAME = "erno";
const DEMO_PASSWORD = "bria";


/* =====================================
   BRAND SECTION
===================================== */

const createBrandSection = (): HTMLElement => {
    const section =
        document.createElement(
            "section"
        );


    section.className =
        "login-brand";


    const content =
        document.createElement(
            "div"
        );


    content.className =
        "login-brand-content";


    const logo =
        document.createElement(
            "img"
        );


    logo.className =
        "login-logo";


    logo.src =
        "../../../images/logo-white.png";


    logo.alt =
        "EpiVet logo";


    const eyebrow =
        document.createElement(
            "p"
        );


    eyebrow.className =
        "admin-eyebrow";


    eyebrow.textContent =
        "EpiVet Admin";


    const heading =
        document.createElement(
            "h1"
        );


    heading.textContent =
        "Klinikan hallintapaneeli";


    const description =
        document.createElement(
            "p"
        );


    description.className =
        "login-brand-description";


    description.textContent =
        "Potilaskortisto, käyntikertomukset, ajanvaraukset ja reseptipyynnöt.";


    content.append(
        logo,
        eyebrow,
        heading,
        description
    );


    section.appendChild(
        content
    );


    return section;
};


/* =====================================
   FORM FIELD
===================================== */

const createFormField = (
    labelText: string,
    id: string,
    type: "text" | "password",
    autocomplete: HTMLInputElement["autocomplete"]
): HTMLDivElement => {
    const field =
        document.createElement(
            "div"
        );


    field.className =
        "form-field";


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


    input.type =
        type;


    input.id =
        id;


    input.name =
        id;


    input.required =
        true;


    input.autocomplete =
        autocomplete;


    field.append(
        label,
        input
    );


    return field;
};


/* =====================================
   ERROR HANDLING
===================================== */

const showLoginError = (
    errorElement: HTMLParagraphElement,
    usernameInput: HTMLInputElement,
    passwordInput: HTMLInputElement
): void => {
    errorElement.textContent =
        "Käyttäjätunnus tai salasana on väärin.";


    usernameInput.setAttribute(
        "aria-invalid",
        "true"
    );


    passwordInput.setAttribute(
        "aria-invalid",
        "true"
    );


    passwordInput.value =
        "";


    passwordInput.focus();
};


const clearLoginError = (
    errorElement: HTMLParagraphElement,
    usernameInput: HTMLInputElement,
    passwordInput: HTMLInputElement
): void => {
    errorElement.textContent =
        "";


    usernameInput.removeAttribute(
        "aria-invalid"
    );


    passwordInput.removeAttribute(
        "aria-invalid"
    );
};


/* =====================================
   LOGIN PANEL
===================================== */

const createLoginPanel = (): HTMLElement => {
    const section =
        document.createElement(
            "section"
        );


    section.className =
        "login-panel";


    const card =
        document.createElement(
            "div"
        );


    card.className =
        "login-card";


    const eyebrow =
        document.createElement(
            "p"
        );


    eyebrow.className =
        "admin-eyebrow";


    eyebrow.textContent =
        "Henkilökunta";


    const heading =
        document.createElement(
            "h2"
        );


    heading.textContent =
        "Kirjaudu sisään";


    const description =
        document.createElement(
            "p"
        );


    description.className =
        "login-description";


    description.textContent =
        "Kirjaudu EpiVetin hallintajärjestelmään";


    const form =
        document.createElement(
            "form"
        );


    form.className =
        "login-form";


    form.id =
        "adminLoginForm";


    const usernameField =
        createFormField(
            "Käyttäjätunnus",
            "username",
            "text",
            "username"
        );


    const passwordField =
        createFormField(
            "Salasana",
            "password",
            "password",
            "current-password"
        );


    const usernameInput =
        usernameField
            .querySelector<HTMLInputElement>(
                "input"
            );


    const passwordInput =
        passwordField
            .querySelector<HTMLInputElement>(
                "input"
            );


    const button =
        document.createElement(
            "button"
        );


    button.type =
        "submit";


    button.className =
        "admin-button admin-button-primary login-button";


    button.textContent =
        "Kirjaudu sisään";


    const error =
        document.createElement(
            "p"
        );


    error.className =
        "login-error";


    error.id =
        "loginError";


    error.setAttribute(
        "role",
        "alert"
    );


    error.setAttribute(
        "aria-live",
        "polite"
    );


    form.append(
        usernameField,
        passwordField,
        button,
        error
    );


    if (
        usernameInput
        &&
        passwordInput
    ) {
        usernameInput.addEventListener(
            "input",
            () => {
                clearLoginError(
                    error,
                    usernameInput,
                    passwordInput
                );
            }
        );


        passwordInput.addEventListener(
            "input",
            () => {
                clearLoginError(
                    error,
                    usernameInput,
                    passwordInput
                );
            }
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


                const username =
                    usernameInput.value
                        .trim()
                        .toLowerCase();


                const password =
                    passwordInput.value;


                if (
                    username
                    !== DEMO_USERNAME
                    ||
                    password
                    !== DEMO_PASSWORD
                ) {
                    showLoginError(
                        error,
                        usernameInput,
                        passwordInput
                    );


                    return;
                }


                window.location.href =
                    "../Dashboard/dashboard.html";
            }
        );
    }


    card.append(
        eyebrow,
        heading,
        description,
        form
    );


    section.appendChild(
        card
    );


    return section;
};


/* =====================================
   RENDER
===================================== */

export const renderLogin = (): void => {
    const loginPage =
        document.getElementById(
            "loginPage"
        );


    if (
        !loginPage
    ) {
        return;
    }


    const layout =
        document.createElement(
            "div"
        );


    layout.className =
        "login-layout";


    layout.append(
        createBrandSection(),
        createLoginPanel()
    );


    loginPage.appendChild(
        layout
    );
};