/*
    INSTRUCTIONS LIST COMPONENT

    Luo Ohjeet-sivun avattavat ohjeosiot.
    Ohjeiden sisältö tulee instructions-taulukosta,
    jotta ohjeita voidaan lisätä ja päivittää helposti.
*/


interface InstructionSection {
    heading?: string;
    paragraphs: string[];
}


interface InstructionNotice {
    type: "notice" | "warning";
    title: string;
    text: string;
}


interface InstructionItem {
    number: string;
    title: string;
    summary: string;
    sections: InstructionSection[];
    notice?: InstructionNotice;
    contactLink?: boolean;
}


const instructions: InstructionItem[] = [
    {
        number: "01",
        title: "Leikkaukseen valmistautuminen",
        summary:
            "Ohjeita ennen leikkaustoimenpidettä.",
        sections: [
            {
                paragraphs: [
                    "Leikkaustoimenpiteeseen valmistautuminen riippuu tehtävästä toimenpiteestä.",

                    "Saat tarvittaessa EpiVetiltä tarkemmat valmistautumisohjeet ennen leikkausta.",
                ],
            },
        ],
        notice: {
            type: "notice",
            title:
                "Jos et ole saanut valmistautumisohjeita,",
            text:
                "ota yhteyttä klinikalle ennen toimenpidepäivää.",
        },
    },

    {
        number: "02",
        title: "Koiran kastraatio",
        summary:
            "Valmistautuminen ja kotihoito.",
        sections: [
            {
                heading:
                    "Ennen toimenpidettä",
                paragraphs: [
                    "Ennen kastraatiokäyntiä koiran tulee olla ruokapaastolla 8 tunnin ajan.",
                ],
            },
            {
                heading:
                    "Toimenpiteen jälkeen",
                paragraphs: [
                    "Kastraatiossa käytettävät tikit ovat sulavat.",

                    "Koiralla tulee olla kauluri haavan nuolemisen ehkäisemiseksi 7–10 vuorokauden ajan.",

                    "Rajua liikuntaa ja hyppimistä tulisi välttää 7 vuorokauden ajan.",
                ],
            },
            {
                heading:
                    "Haavan hoito",
                paragraphs: [
                    "Haavaa ei normaalisti tarvitse puhdistaa tai huuhdella.",

                    "Jos haava likaantuu näkyvästi esimerkiksi kuraisella kelillä, ensisijainen vaihtoehto on huuhtelu suolaliuoksella. Jos sitä ei ole saatavilla, voidaan käyttää vettä haavan päältä.",
                ],
            },
        ],
        notice: {
            type: "warning",
            title:
                "Ota yhteyttä eläinlääkäriin,",
            text:
                "jos haavassa esiintyy voimakasta turvotusta, punoitusta, eritettä tai koiralla ilmenee kipua.",
        },
    },

    {
        number: "03",
        title: "Hammashoito",
        summary:
            "Valmistautuminen hammashoitoon.",
        sections: [
            {
                paragraphs: [
                    "Hammashoidon tarkat valmistautumisohjeet riippuvat suunnitellusta toimenpiteestä.",

                    "Jos lemmikille on suunnitteilla hampaanpoisto, ota ensin yhteyttä klinikalle, jotta tarvittavan ajan ja toimenpiteen laajuus voidaan arvioida.",
                ],
            },
        ],
        contactLink: true,
    },

    {
        number: "04",
        title: "Laboratorio ja näytteenotto",
        summary:
            "Valmistautuminen laboratoriotutkimuksiin.",
        sections: [
            {
                paragraphs: [
                    "EpiVetissä voidaan ottaa muun muassa verinäytteitä, geenitestejä ja muita laboratorionäytteitä.",

                    "Näytteet pyritään ottamaan lähtökohtaisesti eläimen ollessa hereillä.",

                    "Näytteenottoon mahdollisesti liittyvistä valmistautumisohjeista kerrotaan ennen käyntiä.",
                ],
            },
        ],
    },

    {
        number: "05",
        title: "Ultraäänitutkimus",
        summary:
            "Ohjeita ennen ultraäänitutkimusta.",
        sections: [
            {
                paragraphs: [
                    "Ultraäänitutkimukseen valmistautuminen voi vaihdella sen mukaan, mitä aluetta tutkitaan.",

                    "Noudata klinikalta saamiasi tutkimuskohtaisia ohjeita.",

                    "Jos et ole saanut ohjeita, varmista valmistautuminen klinikalta ennen käyntiä.",
                ],
            },
        ],
    },

    {
        number: "06",
        title: "Röntgentutkimus",
        summary:
            "Ohjeita kuvantamistutkimukseen.",
        sections: [
            {
                paragraphs: [
                    "Röntgentutkimuksen kulku riippuu kuvattavasta alueesta ja tutkimuksen tarkoituksesta.",

                    "Joissakin tutkimuksissa eläimen rauhoittaminen voi olla tarpeen.",

                    "Saat tarvittaessa tarkemmat ohjeet ennen tutkimusta.",
                ],
            },
        ],
    },

    {
        number: "07",
        title: "Kotihoito toimenpiteen jälkeen",
        summary:
            "Noudata aina eläinlääkäriltä saamiasi ohjeita.",
        sections: [
            {
                paragraphs: [
                    "Toimenpiteen jälkeen saat eläinkohtaiset kotihoito-ohjeet.",

                    "Noudata annettuja lääkitys-, haavanhoito-, ruokinta- ja liikuntaohjeita.",
                ],
            },
        ],
        notice: {
            type: "warning",
            title:
                "Jos lemmikin vointi huolestuttaa,",
            text:
                "ota yhteyttä hoitaneeseen eläinlääkäriin.",
        },
    },
];


const createInstructionNotice = (
    notice: InstructionNotice
): HTMLDivElement => {
    const container =
        document.createElement("div");

    container.className =
        notice.type === "warning"
            ? "instruction-warning"
            : "instruction-notice";


    const title =
        document.createElement("strong");

    title.textContent =
        notice.title;


    const text =
        document.createElement("p");

    text.textContent =
        notice.text;


    container.append(
        title,
        text
    );

    return container;
};


const createInstructionContent = (
    instruction: InstructionItem
): HTMLDivElement => {
    const content =
        document.createElement("div");

    content.className =
        "instruction-content";


    instruction.sections.forEach((section) => {
        if (section.heading) {
            const heading =
                document.createElement("h4");

            heading.textContent =
                section.heading;

            content.appendChild(
                heading
            );
        }

        section.paragraphs.forEach(
            (paragraphText) => {
                const paragraph =
                    document.createElement("p");

                paragraph.textContent =
                    paragraphText;

                content.appendChild(
                    paragraph
                );
            }
        );
    });


    if (instruction.contactLink) {
        const link =
            document.createElement("a");

        link.className =
            "text-link";

        link.href =
            "../Contact/contact.html";

        link.textContent =
            "Ota yhteyttä →";

        content.appendChild(
            link
        );
    }


    if (instruction.notice) {
        content.appendChild(
            createInstructionNotice(
                instruction.notice
            )
        );
    }


    return content;
};


const createInstructionItem = (
    instruction: InstructionItem
): HTMLDetailsElement => {
    const details =
        document.createElement("details");

    details.className =
        "instruction-item";


    const summary =
        document.createElement("summary");


    const summaryText =
        document.createElement("div");

    summaryText.className =
        "instruction-summary-text";


    const number =
        document.createElement("span");

    number.className =
        "instruction-number";

    number.textContent =
        instruction.number;


    const textContainer =
        document.createElement("div");


    const title =
        document.createElement("h3");

    title.textContent =
        instruction.title;


    const description =
        document.createElement("p");

    description.textContent =
        instruction.summary;


    textContainer.append(
        title,
        description
    );


    summaryText.append(
        number,
        textContainer
    );


    const icon =
        document.createElement("span");

    icon.className =
        "instruction-icon";

    icon.textContent =
        "+";


    summary.append(
        summaryText,
        icon
    );


    details.append(
        summary,
        createInstructionContent(
            instruction
        )
    );


    return details;
};


export const renderInstructionsList = (): void => {
    const instructionsPage =
        document.getElementById("instructionsPage");

    if (!instructionsPage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "instructions-list-section";


    /* LAYOUT */

    const container =
        document.createElement("div");

    container.className =
        "container";


    /* HEADER */

    const header =
        document.createElement("div");

    header.className =
        "section-header";


    const heading =
        document.createElement("div");


    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "Toimenpideohjeet";


    const title =
        document.createElement("h2");

    title.textContent =
        "Valitse ohje.";


    heading.append(
        eyebrow,
        title
    );

    header.appendChild(
        heading
    );


    /* INSTRUCTIONS */

    const list =
        document.createElement("div");

    list.className =
        "instructions-list";


    instructions.forEach((instruction) => {
        list.appendChild(
            createInstructionItem(
                instruction
            )
        );
    });


    /* BUILD SECTION */

    container.append(
        header,
        list
    );

    section.appendChild(
        container
    );

    instructionsPage.appendChild(
        section
    );
};