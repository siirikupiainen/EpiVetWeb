import {
    renderHeader
} from "./components/header.js";

import {
    renderFooter
} from "./components/footer.js";


/* HOMEPAGE */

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


/* ABOUT PAGE */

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


/* SHARED */

renderHeader();


/* HOMEPAGE */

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


/* ABOUT PAGE */

renderAboutHero();
renderAboutIntro();
renderAboutFeatures();
renderAboutTeam();
renderAboutCta();


/* SHARED */

renderFooter();