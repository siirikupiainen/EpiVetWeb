/*
    STAFF PROFILES COMPONENT

    Luo Henkilökunta-sivun henkilökuntaprofiilit.
    Profiilien sisältö tulee staffProfiles-taulukosta.

    Jokaiselle henkilölle voidaan määrittää kuva,
    profiilitekstit, henkilökohtainen osio sekä
    tarvittaessa vaihtoehtoinen asettelu.
*/


interface StaffProfile {
    id: string;
    name: string;
    eyebrow: string;
    role: string;
    paragraphs: string[];
    image?: string;
    imageAlt?: string;
    imageClass?: string;
    personalTitle?: string;
    personalParagraphs?: string[];
    highlight?: string;
    reverse?: boolean;
    alternate?: boolean;
    compact?: boolean;
}


const staffProfiles: StaffProfile[] = [
    {
        id: "erno-miettinen",
        name: "Erno Miettinen",
        eyebrow: "Eläinlääkäri",
        role: "Eläinlääkäri | perustaja | toimitusjohtaja",
        image: "../../../images/erno.png",
        imageAlt:
            "Eläinlääkäri Erno Miettinen tutkimassa koiraa",
        imageClass: "erno-image",
        paragraphs: [
            "Olen Erno Miettinen, eläinlääkäri, EpiVet Oy:n perustaja ja toimitusjohtaja. Valmistuin eläinlääkäriksi Helsingin yliopiston eläinlääketieteellisestä tiedekunnasta Viikistä, ja minulla on lähes yhdeksän vuoden kokemus pieneläinlääketieteestä.",

            "Erityisosaamiseni painottuu pieneläinkirurgiaan. Teen ortopedisia leikkauksia, pehmytkudoskirurgiaa sekä valikoidusti neurokirurgisia toimenpiteitä. Lisäksi teen useita silmäkirurgisia leikkauksia.",

            "Kirurginen työ on minulle erityinen intohimon kohde, ja kehitän osaamistani jatkuvasti kouluttautumalla ja seuraamalla alan uusinta tutkimusta.",

            "Perustin EpiVetin halusta tehdä eläinlääkärityötä itsenäisesti ja arvojeni mukaisesti. Halusin luoda klinikan, jossa hoitopäätöksiä ohjaavat ennen kaikkea eläimen etu, lääketieteellinen laatu ja eettisyys – ei ketjuohjattu toimintamalli tai hinnoittelu.",

            "Työskentelyssäni korostuvat rauhallinen ja eläinystävällinen käsittely, perusteellinen diagnostiikka sekä kokonaisvaltainen eläin- ja asiakaslähtöisyys.",

            "Pyrin aina löytämään jokaiselle potilaalle yksilöllisesti parhaan mahdollisen hoitoratkaisun. Minua kuvaillaan usein tarkaksi, suorapuheiseksi ja empaattiseksi eläinlääkäriksi, jolle ammattietiikka on työn tärkein perusta.",
        ],
        personalTitle:
            "Klinikan ulkopuolella",
        personalParagraphs: [
            "Vapaa-ajallani liikun mielelläni luonnossa ja lenkkeilen koirani Briannan kanssa. Harrastan myös lihaskuntoharjoittelua kotona ja käytän paljon aikaa ammatilliseen opiskeluun.",

            "Arjessa minulle tärkeää on perhe-elämä – vietän aikaa lasteni sekä puolisoni kanssa. Puolisoni on perustanut kanssani tämän klinikan.",
        ],
        highlight:
            "Olemme tiivis tiimi kaikkialla.",
    },

    {
        id: "venla-miettinen",
        name: "Venla Miettinen",
        eyebrow: "Klinikkaeläinhoitaja",
        role: "Klinikkaeläinhoitaja | perustaja | omistaja",
        image: "../../../images/venla.png",
        imageAlt:
            "Klinikkaeläinhoitaja Venla Miettinen koiran kanssa",
        imageClass: "venla-image",
        reverse: true,
        alternate: true,
        paragraphs: [
            "Olen Venla Miettinen, klinikkaeläinhoitaja sekä EpiVet Oy:n perustaja ja omistaja. Olen työskennellyt klinikkaeläinhoitajana vuodesta 2023 ja EpiVet-eläinlääkäriaseman perustimme yhdessä maaliskuussa 2025.",

            "Kouluttauduin klinikkaeläinhoitajaksi Helsingin Taitotalossa.",

            "Erityisosaamistani ovat laboratoriopuolen hallinta sekä hammashoito.",

            "Klinikan arjessa työni on monipuolista: vastaan asiakaspalvelusta ja ajanvarauksista, avustan toimenpiteissä ja teen pieniä toimenpiteitä, hoidan laboratorionäytteitä sekä vastaan klinikan hallinnoinnista.",

            "Pidän työssäni erityisesti siitä, että voimme aidosti auttaa eläimiä ja heidän omistajiaan. Minulle on tärkeää, että asiakkaat kokevat saavansa meiltä apua kaikkiin tilanteisiin.",

            "Eläinten käsittelijänä olen rauhallinen ja koen vahvuudekseni kyvyn lukea eläinten käytöstä ja lähestyä jokaista potilasta niiden yksilölliset tarpeet huomioiden.",

            "Vastaanotan jokaisen lemmikin ilolla vastaanotollemme.",
        ],
        personalTitle:
            "Klinikan ulkopuolella",
        personalParagraphs: [
            "Kotona arkeani ilahduttaa yhteinen koiramme Brianna. Koirat ovat erityisen lähellä sydäntäni, mutta pidän lähes kaikista eläimistä. Minulla on kokemusta myös hevosista sekä kaneista ja jyrsijöistä.",

            "Vapaa-ajallani keskityn perhe-elämään ja vietän aikaa kahden pienen lapseni kanssa sekä koko perheen kesken.",
        ],
        highlight:
            "Puolisoni kanssa olemme lyömätön tiimi!",
    },

    {
        id: "kirsi-kupiainen",
        name: "Kirsi Kupiainen",
        eyebrow: "Hoitaja",
        role: "Hoitaja",
        paragraphs: [
            "Lisätiedot Kirsistä tulossa.",
        ],
        compact: true,
    },
];


const createParagraph = (
    text: string
): HTMLParagraphElement => {
    const paragraph =
        document.createElement("p");

    paragraph.textContent =
        text;

    return paragraph;
};


const createProfileImage = (
    member: StaffProfile
): HTMLDivElement => {
    const imageContainer =
        document.createElement("div");

    imageContainer.className =
        "staff-profile-image";

    if (member.imageClass) {
        imageContainer.classList.add(
            member.imageClass
        );
    }

    if (member.image) {
        const image =
            document.createElement("img");

        image.src =
            member.image;

        image.alt =
            member.imageAlt ?? member.name;

        imageContainer.appendChild(
            image
        );

        return imageContainer;
    }

    const placeholder =
        document.createElement("span");

    placeholder.className =
        "staff-image-placeholder";

    placeholder.textContent =
        "Kuva tulossa";

    imageContainer.appendChild(
        placeholder
    );

    return imageContainer;
};


const createPersonalSection = (
    member: StaffProfile
): HTMLDivElement | null => {
    if (
        !member.personalTitle ||
        !member.personalParagraphs
    ) {
        return null;
    }

    const personal =
        document.createElement("div");

    personal.className =
        "staff-personal";


    const title =
        document.createElement("h3");

    title.textContent =
        member.personalTitle;

    personal.appendChild(
        title
    );


    member.personalParagraphs.forEach(
        (paragraphText) => {
            personal.appendChild(
                createParagraph(
                    paragraphText
                )
            );
        }
    );


    if (member.highlight) {
        const highlight =
            document.createElement("p");

        highlight.className =
            "staff-highlight";

        highlight.textContent =
            member.highlight;

        personal.appendChild(
            highlight
        );
    }

    return personal;
};


const createProfileContent = (
    member: StaffProfile
): HTMLElement => {
    const content =
        document.createElement("article");

    content.className =
        "staff-profile-content";


    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        member.eyebrow;


    const title =
        document.createElement("h2");

    title.textContent =
        member.name;


    const role =
        document.createElement("p");

    role.className =
        "staff-role";

    role.textContent =
        member.role;


    content.append(
        eyebrow,
        title,
        role
    );


    member.paragraphs.forEach(
        (paragraphText) => {
            content.appendChild(
                createParagraph(
                    paragraphText
                )
            );
        }
    );


    const personalSection =
        createPersonalSection(member);

    if (personalSection) {
        content.appendChild(
            personalSection
        );
    }

    return content;
};


const createStaffProfile = (
    member: StaffProfile
): HTMLElement => {
    const section =
        document.createElement("section");

    section.id =
        member.id;

    section.className =
        "staff-profile-section";


    if (member.alternate) {
        section.classList.add(
            "staff-profile-alt"
        );
    }

    if (member.compact) {
        section.classList.add(
            "staff-profile-compact"
        );
    }


    const container =
        document.createElement("div");

    container.className =
        "container staff-profile-grid";


    if (member.reverse) {
        container.classList.add(
            "staff-profile-reverse"
        );
    }


    const image =
        createProfileImage(member);

    const content =
        createProfileContent(member);


    if (member.reverse) {
        container.append(
            content,
            image
        );
    } else {
        container.append(
            image,
            content
        );
    }


    section.appendChild(
        container
    );

    return section;
};


export const renderStaffProfiles = (): void => {
    const staffPage =
        document.getElementById("staffPage");

    if (!staffPage) {
        return;
    }

    staffProfiles.forEach((member) => {
        staffPage.appendChild(
            createStaffProfile(member)
        );
    });
};