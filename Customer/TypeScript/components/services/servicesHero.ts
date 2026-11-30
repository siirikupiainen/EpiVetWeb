/*
    SERVICES HERO COMPONENT

    Luo Palvelut & Hinnasto -sivun hero-osion.
    Osio sisältää eyebrow-tekstin, pääotsikon
    ja lyhyen esittelytekstin.
*/


export const renderServicesHero = (): void => {
    const servicesPage =
        document.getElementById("servicesPage");

    if (!servicesPage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "services-hero";


    /* OVERLAY */

    const overlay =
        document.createElement("div");

    overlay.className =
        "services-hero-overlay";


    /* CONTENT */

    const content =
        document.createElement("div");

    content.className =
        "container services-hero-content";


    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "Palvelut & Hinnasto";


    const title =
        document.createElement("h1");

    title.textContent =
        "Hoitoa lemmikkisi eri elämäntilanteisiin.";


    const text =
        document.createElement("p");

    text.className =
        "services-hero-text";

    text.textContent =
        "Tutustu klinikkamme palveluihin ja hinnastoon. Tarkemmat tiedot saat avaamalla haluamasi palvelun tai hinnastokategorian.";


    /* BUILD HERO */

    content.append(
        eyebrow,
        title,
        text
    );

    section.append(
        overlay,
        content
    );

    servicesPage.appendChild(
        section
    );
};