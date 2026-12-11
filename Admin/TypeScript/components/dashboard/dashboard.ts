/*
    ADMIN DASHBOARD

    Luo Adminin hallintapaneelin sisällön.

    Nykyiset luvut ovat placeholder-arvoja.
    Myöhemmin tiedot haetaan backendistä.
*/


interface DashboardStat {
    label: string;
    value: string;
    description: string;
}


interface QuickAction {
    title: string;
    description: string;
    symbol: string;
    href: string;
}


const dashboardStats: DashboardStat[] = [
    {
        label: "Tänään",
        value: "0",
        description: "ajanvarausta"
    },
    {
        label: "Reseptit",
        value: "0",
        description: "käsittelemätöntä pyyntöä"
    },
    {
        label: "Potilaskortisto",
        value: "–",
        description: "rekisteröityä lemmikkiä"
    },
    {
        label: "Käyntikertomukset",
        value: "0",
        description: "tänään kirjattua"
    }
];


const quickActions: QuickAction[] = [
    {
        title: "Uusi käyntikertomus",
        description:
            "Hae omistaja ja valitse lemmikki.",
        symbol: "+",
        href: "../Visit/visit.html"
    },
    {
        title: "Potilaskortisto",
        description:
            "Hae omistaja tai lemmikki.",
        symbol: "⌕",
        href: "../Customers/customers.html"
    },
    {
        title: "Uusi asiakas",
        description:
            "Lisää omistaja ja lemmikki.",
        symbol: "+",
        href: "../Customers/customers.html"
    },
    {
        title: "Ajanvaraukset",
        description:
            "Tarkastele ajanvarauksia.",
        symbol: "◷",
        href: "../Appointments/appointments.html"
    },
    {
        title: "Reseptipyynnöt",
        description:
            "Tarkista käsittelyä odottavat pyynnöt.",
        symbol: "Rx",
        href: "../Prescriptions/prescriptions.html"
    }
];


const createVisitAction = (): HTMLElement => {
    const section =
        document.createElement("section");


    section.className =
        "visit-action";


    const content =
        document.createElement("div");


    const eyebrow =
        document.createElement("p");


    eyebrow.className =
        "admin-eyebrow";

    eyebrow.textContent =
        "Käyntikertomus";


    const heading =
        document.createElement("h2");


    heading.textContent =
        "Aloita uusi käyntikertomus";


    const description =
        document.createElement("p");


    description.textContent =
        "Hae omistaja potilaskortistosta, valitse oikea lemmikki ja aloita kirjaaminen.";


    content.append(
        eyebrow,
        heading,
        description
    );


    const button =
        document.createElement("a");


    button.href =
        "../Visit/visit.html";

    button.className =
        "admin-button admin-button-primary visit-action-button";

    button.textContent =
        "+ Uusi käyntikertomus";


    section.append(
        content,
        button
    );


    return section;
};


const createStats = (): HTMLElement => {
    const section =
        document.createElement("section");


    section.className =
        "admin-stats";

    section.setAttribute(
        "aria-label",
        "Yhteenveto"
    );


    dashboardStats.forEach(
        (stat) => {

            const card =
                document.createElement("article");


            card.className =
                "stat-card";


            const label =
                document.createElement("span");


            label.className =
                "stat-label";

            label.textContent =
                stat.label;


            const value =
                document.createElement("strong");


            value.className =
                "stat-value";

            value.textContent =
                stat.value;


            const description =
                document.createElement("p");


            description.textContent =
                stat.description;


            card.append(
                label,
                value,
                description
            );


            section.appendChild(
                card
            );

        }
    );


    return section;
};


const createEmptyPanel = (
    eyebrowText: string,
    headingText: string,
    linkText: string,
    href: string,
    emptyTitle: string,
    emptyDescription: string
): HTMLDivElement => {

    const panel =
        document.createElement("div");


    panel.className =
        "admin-panel";


    const header =
        document.createElement("div");


    header.className =
        "admin-panel-header";


    const headingContainer =
        document.createElement("div");


    const eyebrow =
        document.createElement("p");


    eyebrow.className =
        "admin-eyebrow";

    eyebrow.textContent =
        eyebrowText;


    const heading =
        document.createElement("h2");


    heading.textContent =
        headingText;


    headingContainer.append(
        eyebrow,
        heading
    );


    const link =
        document.createElement("a");


    link.className =
        "admin-text-link";

    link.href =
        href;

    link.textContent =
        linkText;


    header.append(
        headingContainer,
        link
    );


    const empty =
        document.createElement("div");


    empty.className =
        "empty-state";


    const emptyHeading =
        document.createElement("strong");


    emptyHeading.textContent =
        emptyTitle;


    const description =
        document.createElement("p");


    description.textContent =
        emptyDescription;


    empty.append(
        emptyHeading,
        description
    );


    panel.append(
        header,
        empty
    );


    return panel;
};


const createQuickActions = (): HTMLDivElement => {
    const panel =
        document.createElement("div");


    panel.className =
        "admin-panel dashboard-actions-panel";


    const header =
        document.createElement("div");


    header.className =
        "admin-panel-header";


    const headingContainer =
        document.createElement("div");


    const eyebrow =
        document.createElement("p");


    eyebrow.className =
        "admin-eyebrow";

    eyebrow.textContent =
        "Pikatoiminnot";


    const heading =
        document.createElement("h2");


    heading.textContent =
        "Mitä haluat tehdä?";


    headingContainer.append(
        eyebrow,
        heading
    );


    header.appendChild(
        headingContainer
    );


    const actions =
        document.createElement("div");


    actions.className =
        "quick-actions";


    quickActions.forEach(
        (action) => {

            const link =
                document.createElement("a");


            link.className =
                "admin-action-card";

            link.href =
                action.href;


            const symbol =
                document.createElement("span");


            symbol.className =
                "action-symbol";

            symbol.textContent =
                action.symbol;

            symbol.setAttribute(
                "aria-hidden",
                "true"
            );


            const content =
                document.createElement("div");


            const title =
                document.createElement("strong");


            title.textContent =
                action.title;


            const description =
                document.createElement("p");


            description.textContent =
                action.description;


            content.append(
                title,
                description
            );


            link.append(
                symbol,
                content
            );


            actions.appendChild(
                link
            );

        }
    );


    panel.append(
        header,
        actions
    );


    return panel;
};


const createDashboardGrid = (): HTMLElement => {
    const section =
        document.createElement("section");


    section.className =
        "dashboard-grid";


    const appointments =
        createEmptyPanel(
            "Tänään",
            "Ajanvaraukset",
            "Näytä kaikki →",
            "../Appointments/appointments.html",
            "Ei ajanvarauksia",
            "Ajanvaraukset näkyvät tässä, kun järjestelmä yhdistetään tietokantaan."
        );


    const prescriptions =
        createEmptyPanel(
            "Reseptit",
            "Uudet pyynnöt",
            "Näytä kaikki →",
            "../Prescriptions/prescriptions.html",
            "Ei uusia reseptipyyntöjä",
            "Verkkosivulta saapuneet reseptipyynnöt näkyvät myöhemmin tässä."
        );


    section.append(
        appointments,
        prescriptions,
        createQuickActions()
    );


    return section;
};


const createDemoWarning = (): HTMLDivElement => {
    const warning =
        document.createElement("div");


    warning.className =
        "admin-demo-warning";


    const heading =
        document.createElement("strong");


    heading.textContent =
        "Kehitysversio";


    const description =
        document.createElement("p");


    description.textContent =
        "Oikeaa tietokantaa ja käyttäjätunnistusta ei ole vielä käytössä. Älä lisää järjestelmään oikeita potilas- tai asiakastietoja.";


    warning.append(
        heading,
        description
    );


    return warning;
};


export const renderDashboard = (): void => {
    const dashboardPage =
        document.getElementById(
            "dashboardPage"
        );


    if (!dashboardPage) {
        return;
    }


    dashboardPage.append(
        createVisitAction(),
        createStats(),
        createDashboardGrid(),
        createDemoWarning()
    );
};