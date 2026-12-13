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
    href: string;
}


const dashboardStats: DashboardStat[] = [
    {
        label: "Reseptit",
        value: "0",
        description: "käsittelemätöntä pyyntöä",
        href: "../Prescriptions/prescriptions.html"
    },
    {
        label: "Potilaskortisto",
        value: "–",
        description: "rekisteröityä lemmikkiä",
        href: "../Customers/customers.html"
    },
    {
        label: "Käyntikertomukset",
        value: "0",
        description: "tänään kirjattua",
        href: "../Visit/visit.html"
    },
    {
        label: "Uusi asiakas",
        value: "+",
        description: "lisää asiakas ja lemmikki",
        href: "../Customers/new-customer.html"
    }
];


/* =====================================
   MAIN ACTION
===================================== */

const createVisitAction = (): HTMLElement => {
    const section =
        document.createElement(
            "section"
        );


    section.className =
        "visit-action";


    const content =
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
        "Käyntikertomus";


    const heading =
        document.createElement(
            "h2"
        );


    heading.textContent =
        "Aloita uusi käyntikertomus";


    const description =
        document.createElement(
            "p"
        );


    description.textContent =
        "Hae omistaja potilaskortistosta, valitse oikea lemmikki ja aloita kirjaaminen.";


    content.append(
        eyebrow,
        heading,
        description
    );


    const button =
        document.createElement(
            "a"
        );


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


/* =====================================
   STAT / NAVIGATION CARDS
===================================== */

const createStats = (): HTMLElement => {
    const section =
        document.createElement(
            "section"
        );


    section.className =
        "admin-stats";


    section.setAttribute(
        "aria-label",
        "Yhteenveto ja pikatoiminnot"
    );


    dashboardStats.forEach(
        (stat) => {

            const card =
                document.createElement(
                    "a"
                );


            card.className =
                "stat-card";


            card.href =
                stat.href;


            const label =
                document.createElement(
                    "span"
                );


            label.className =
                "stat-label";


            label.textContent =
                stat.label;


            const value =
                document.createElement(
                    "strong"
                );


            value.className =
                "stat-value";


            value.textContent =
                stat.value;


            const description =
                document.createElement(
                    "p"
                );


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


/* =====================================
   DASHBOARD PANEL
===================================== */

const createEmptyPanel = (
    eyebrowText: string,
    headingText: string,
    linkText: string,
    href: string,
    emptyTitle: string,
    emptyDescription: string,
    className?: string
): HTMLDivElement => {

    const panel =
        document.createElement(
            "div"
        );


    panel.className =
        "admin-panel";


    if (
        className
    ) {
        panel.classList.add(
            className
        );
    }


    const header =
        document.createElement(
            "div"
        );


    header.className =
        "admin-panel-header";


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
        eyebrowText;


    const heading =
        document.createElement(
            "h2"
        );


    heading.textContent =
        headingText;


    headingContainer.append(
        eyebrow,
        heading
    );


    const link =
        document.createElement(
            "a"
        );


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
        document.createElement(
            "div"
        );


    empty.className =
        "empty-state";


    const emptyHeading =
        document.createElement(
            "strong"
        );


    emptyHeading.textContent =
        emptyTitle;


    const description =
        document.createElement(
            "p"
        );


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


/* =====================================
   DASHBOARD GRID
===================================== */

const createDashboardGrid = (): HTMLElement => {
    const section =
        document.createElement(
            "section"
        );


    section.className =
        "dashboard-grid";


    const appointments =
        createEmptyPanel(
            "Tänään",
            "Ajanvaraukset",
            "Näytä kaikki →",
            "../Appointments/appointments.html",
            "Ei ajanvarauksia",
            "Ajanvaraukset näkyvät tässä, kun järjestelmä yhdistetään tietokantaan.",
            "dashboard-appointments-panel"
        );


    const prescriptions =
        createEmptyPanel(
            "Reseptipyynnöt",
            "Uudet pyynnöt",
            "Näytä kaikki →",
            "../Prescriptions/prescriptions.html",
            "Ei uusia reseptipyyntöjä",
            "Verkkosivulta saapuneet reseptipyynnöt näkyvät myöhemmin tässä.",
            "dashboard-prescriptions-panel"
        );


    section.append(
        appointments,
        prescriptions
    );


    return section;
};


/* =====================================
   RENDER
===================================== */

export const renderDashboard = (): void => {
    const dashboardPage =
        document.getElementById(
            "dashboardPage"
        );


    if (
        !dashboardPage
    ) {
        return;
    }


    dashboardPage.append(
        createVisitAction(),
        createStats(),
        createDashboardGrid()
    );
};