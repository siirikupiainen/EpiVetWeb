/*
    ABOUT TEAM COMPONENT

    Luo Meistä-sivun tiimiosion.
    Osio esittelee EpiVetin henkilökunnan lyhyesti
    ja sisältää linkin varsinaiselle Henkilökunta-sivulle.
*/


export const renderAboutTeam = (): void => {
    const aboutPage =
        document.getElementById("aboutPage");

    if (!aboutPage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "about-section about-team-section";


    /* LAYOUT */

    const container =
        document.createElement("div");

    container.className =
        "container about-team-grid";


    /* HEADING */

    const heading =
        document.createElement("div");


    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "Ammattilaiset EpiVetin takana";


    const title =
        document.createElement("h2");

    title.textContent =
        "Kokemusta, osaamista ja henkilökohtaista hoitoa.";


    heading.append(
        eyebrow,
        title
    );


    /* TEXT */

    const text =
        document.createElement("div");

    text.className =
        "about-team-text";


    const paragraph1 =
        document.createElement("p");

    paragraph1.textContent =
        "EpiVetin henkilökuntaan kuuluvat eläinlääkäri Erno Miettinen, klinikkaeläinhoitaja Venla Miettinen sekä hoitaja Kirsi Kupiainen.";


    const paragraph2 =
        document.createElement("p");

    paragraph2.textContent =
        "Henkilökuntaan ja heidän osaamiseensa voit tutustua tarkemmin omalla henkilökuntasivulla.";


    const button =
        document.createElement("a");

    button.className =
        "button button-primary";

    button.href =
        "../Staff/staff.html";

    button.textContent =
        "Tutustu henkilökuntaan";


    text.append(
        paragraph1,
        paragraph2,
        button
    );


    /* BUILD SECTION */

    container.append(
        heading,
        text
    );

    section.appendChild(
        container
    );

    aboutPage.appendChild(
        section
    );
};