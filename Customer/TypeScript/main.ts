/*
    MAIN

    Käynnistää sivuston yhteiset komponentit ja
    renderöi sivukohtaiset komponentit vain sille sivulle,
    jolla käyttäjä parhaillaan on.
*/


/* SHARED COMPONENTS */

import {
    renderHeader
} from "./components/header.js";

import {
    renderFooter
} from "./components/footer.js";


/* HOMEPAGE COMPONENTS */

import {
    renderHero
} from "./components/homepage/hero.js";

import {
    renderQuickInfoSection
} from "./components/homepage/quickInfoSection.js";

import {
    renderAbout
} from "./components/homepage/about.js";

import {
    renderServicesSection
} from "./components/homepage/servicesSection.js";

import {
    renderStaffSection
} from "./components/homepage/staffSection.js";

import {
    renderInstructions
} from "./components/homepage/instructions.js";

import {
    renderContact
} from "./components/homepage/contact.js";

import {
    renderQuickInfo
} from "./components/quickInfo.js";

import {
    renderServiceList
} from "./components/serviceList.js";

import {
    renderStaffCards
} from "./components/staffCards.js";

import {
    updateOpeningHours
} from "./utils/openingHours.js";


/* ABOUT PAGE COMPONENTS */

import {
    renderAboutHero
} from "./components/about/aboutHero.js";

import {
    renderAboutIntro
} from "./components/about/aboutIntro.js";

import {
    renderAboutFeatures
} from "./components/about/aboutFeatures.js";

import {
    renderAboutTeam
} from "./components/about/aboutTeam.js";

import {
    renderAboutCta
} from "./components/about/aboutCta.js";


/* STAFF PAGE COMPONENTS */

import {
    renderStaffHero
} from "./components/staff/staffHero.js";

import {
    renderStaffIntro
} from "./components/staff/staffIntro.js";

import {
    renderStaffProfiles
} from "./components/staff/staffProfiles.js";

import {
    renderStaffValues
} from "./components/staff/staffValues.js";

import {
    renderStaffCta
} from "./components/staff/staffCta.js";


/* HOMEPAGE */

const renderHomepage = (): void => {
    const homepage =
        document.getElementById("homepage");

    if (!homepage) {
        return;
    }

    renderHero();

    renderQuickInfoSection();
    renderQuickInfo();

    renderAbout();

    renderServicesSection();
    renderServiceList();

    renderStaffSection();
    renderStaffCards();

    renderInstructions();

    renderContact();

    updateOpeningHours();
};


/* ABOUT PAGE */

const renderAboutPage = (): void => {
    const aboutPage =
        document.getElementById("aboutPage");

    if (!aboutPage) {
        return;
    }

    renderAboutHero();
    renderAboutIntro();
    renderAboutFeatures();
    renderAboutTeam();
    renderAboutCta();
};


/* STAFF PAGE */

const renderStaffPage = (): void => {
    const staffPage =
        document.getElementById("staffPage");

    if (!staffPage) {
        return;
    }

    renderStaffHero();
    renderStaffIntro();
    renderStaffProfiles();
    renderStaffValues();
    renderStaffCta();
};


/* APPLICATION */

const initializeApp = (): void => {
    renderHeader();

    renderHomepage();
    renderAboutPage();
    renderStaffPage();

    renderFooter();
};


initializeApp();