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

import {
    renderWeather
} from "./weather/weather.js";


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


/* SERVICES PAGE COMPONENTS */

import {
    renderServicesHero
} from "./components/services/servicesHero.js";

import {
    renderServicesIntro
} from "./components/services/servicesIntro.js";

import {
    renderServicesList
} from "./components/services/servicesList.js";

import {
    renderPriceList
} from "./components/services/priceList.js";

import {
    renderServicesCta
} from "./components/services/servicesCta.js";


/* INSTRUCTIONS PAGE COMPONENTS */

import {
    renderInstructionsHero
} from "./components/instructions/instructionsHero.js";

import {
    renderInstructionsIntro
} from "./components/instructions/instructionsIntro.js";

import {
    renderInstructionsList
} from "./components/instructions/instructionsList.js";

import {
    renderInstructionsImportant
} from "./components/instructions/instructionsImportant.js";

import {
    renderInstructionsCta
} from "./components/instructions/instructionsCta.js";


/* CONTACT PAGE COMPONENTS */

import {
    renderContactHero
} from "./components/contact/contactHero.js";

import {
    renderContactInfo
} from "./components/contact/contactInfo.js";

import {
    renderContactMain
} from "./components/contact/contactMain.js";

import {
    renderContactCta
} from "./components/contact/contactCta.js";


/* BOOKING PAGE COMPONENTS */

import {
    renderBookingHero
} from "./components/booking/bookingHero.js";

import {
    renderBookingIntro
} from "./components/booking/bookingIntro.js";

import {
    renderBookingForm
} from "./components/booking/bookingForm.js";

import {
    renderBookingSidebar
} from "./components/booking/bookingSidebar.js";


/* PRESCRIPTION PAGE COMPONENTS */

import {
    renderPrescriptionHero
} from "./components/prescription/prescriptionHero.js";

import {
    renderPrescriptionIntro
} from "./components/prescription/prescriptionIntro.js";

import {
    renderPrescriptionForm
} from "./components/prescription/prescriptionForm.js";

import {
    renderPrescriptionSidebar
} from "./components/prescription/prescriptionSidebar.js";

import {
    renderPrescriptionCta
} from "./components/prescription/prescriptionCta.js";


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


    /*
        Open-Meteo API -sääkomponentti.
        Komponentti hakee Kauklahden nykyisen sään
        ulkoisesta rajapinnasta.
    */

    renderWeather();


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


/* SERVICES PAGE */

const renderServicesPage = (): void => {
    const servicesPage =
        document.getElementById("servicesPage");

    if (!servicesPage) {
        return;
    }


    renderServicesHero();
    renderServicesIntro();
    renderServicesList();
    renderPriceList();
    renderServicesCta();
};


/* INSTRUCTIONS PAGE */

const renderInstructionsPage = (): void => {
    const instructionsPage =
        document.getElementById("instructionsPage");

    if (!instructionsPage) {
        return;
    }


    renderInstructionsHero();
    renderInstructionsIntro();
    renderInstructionsList();
    renderInstructionsImportant();
    renderInstructionsCta();
};


/* CONTACT PAGE */

const renderContactPage = (): void => {
    const contactPage =
        document.getElementById("contactPage");

    if (!contactPage) {
        return;
    }


    renderContactHero();
    renderContactInfo();
    renderContactMain();
    renderContactCta();
};


/* BOOKING PAGE */

const renderBookingPage = (): void => {
    const bookingPage =
        document.getElementById("bookingPage");

    if (!bookingPage) {
        return;
    }


    renderBookingHero();
    renderBookingIntro();


    /*
        Lomake renderöidään ennen sidebaaria,
        koska bookingSidebar.ts etsii bookingGrid-elementin,
        jonka bookingForm.ts luo.
    */

    renderBookingForm();
    renderBookingSidebar();
};


/* PRESCRIPTION PAGE */

const renderPrescriptionPage = (): void => {
    const prescriptionPage =
        document.getElementById(
            "prescriptionPage"
        );

    if (!prescriptionPage) {
        return;
    }


    renderPrescriptionHero();
    renderPrescriptionIntro();


    /*
        Lomake renderöidään ennen sidebaaria,
        koska prescriptionSidebar.ts etsii
        prescriptionGrid-elementin,
        jonka prescriptionForm.ts luo.
    */

    renderPrescriptionForm();
    renderPrescriptionSidebar();
    renderPrescriptionCta();
};


/* APPLICATION */

const initializeApp = (): void => {
    renderHeader();

    renderHomepage();
    renderAboutPage();
    renderStaffPage();
    renderServicesPage();
    renderInstructionsPage();
    renderContactPage();
    renderBookingPage();
    renderPrescriptionPage();

    renderFooter();
};


initializeApp();