interface StaffProfile {
    id: string;
    name: string;
    eyebrow: string;
    role: string;
    image?: string;
    imageAlt?: string;
    paragraphs: string[];
    personalTitle?: string;
    personalParagraphs?: string[];
    highlight?: string;
    reverse?: boolean;
    alternate?: boolean;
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
        alternate: false,
        paragraphs: [
            "Lisätiedot Kirsistä tulossa.",
        ],
    },
];

const createParagraph =
    (text: string): HTMLParagraphElement => {
        const paragraph =
            document.createElement("p");

        paragraph.textContent =
            text;

        return paragraph;
    };

export const renderStaffProfiles = (): void => {
    const staffPage =
        document.getElementById("staffPage");

    if (!staffPage) {
        return;
    }

    staffProfiles.forEach((member) => {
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

        const container =
            document.createElement("div");

        container.className =
            "container staff-profile-grid";

        if (member.reverse) {
            container.classList.add(
                "staff-profile-reverse"
            );
        }

        const imageContainer =
            document.createElement("div");

        imageContainer.className =
            "staff-profile-image";

        if (member.id === "erno-miettinen") {
            imageContainer.classList.add(
                "erno-image"
            );
        }

        if (member.id === "venla-miettinen") {
            imageContainer.classList.add(
                "venla-image"
            );
        }

        if (member.image) {
            const image =
                document.createElement("img");

            image.src =
                member.image;

            image.alt =
                member.imageAlt ??
                member.name;

            imageContainer.appendChild(
                image
            );
        } else {
            const placeholder =
                document.createElement("span");

            placeholder.className =
                "staff-image-placeholder";

            placeholder.textContent =
                "Kuva tulossa";

            imageContainer.appendChild(
                placeholder
            );
        }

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

        if (
            member.personalTitle &&
            member.personalParagraphs
        ) {
            const personal =
                document.createElement("div");

            personal.className =
                "staff-personal";

            const personalTitle =
                document.createElement("h3");

            personalTitle.textContent =
                member.personalTitle;

            personal.appendChild(
                personalTitle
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

            content.appendChild(
                personal
            );
        }

        if (member.reverse) {
            container.append(
                content,
                imageContainer
            );
        } else {
            container.append(
                imageContainer,
                content
            );
        }

        section.appendChild(
            container
        );

        staffPage.appendChild(
            section
        );
    });
};