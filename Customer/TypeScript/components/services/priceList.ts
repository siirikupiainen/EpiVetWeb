/*
    PRICE LIST COMPONENT

    Luo Palvelut & Hinnasto -sivun hinnaston.
    Hinnat on ryhmitelty kategorioihin priceCategories-taulukossa.

    Hinnastossa on hakutoiminto, joka suodattaa näkyviin
    hakusanaa vastaavat kategoriat ja palvelut.
*/


interface PriceItem {
    name: string;
    price: string;
}


interface PriceLink {
    text: string;
    href: string;
}


interface PriceCategory {
    title: string;
    items: PriceItem[];
    note?: string;
    externalLink?: PriceLink;
    openByDefault?: boolean;
}


const priceCategories: PriceCategory[] = [
    {
        title: "Vastaanotto",
        openByDefault: true,
        items: [
            {
                name: "Käynti (sairauden hoito ja diagnosointi)",
                price: "100 €",
            },
            {
                name: "Etäkäynti (Teams tai puhelu), kesto 15 min",
                price: "60 €",
            },
        ],
    },

    {
        title: "Suunhoito",
        items: [
            {
                name: "Maitokulmahampaiden poisto",
                price: "290 €",
            },
            {
                name: "Maitohampaat seuraavat samalla käynnillä",
                price: "80 €",
            },
            {
                name: "Etuhampaat i1–i3",
                price: "35 €",
            },
            {
                name: "Ylä M1-hampaan poisto",
                price: "350 €",
            },
            {
                name: "P1-hampaanpoisto",
                price: "35 €",
            },
            {
                name: "P2-hampaanpoisto",
                price: "45 €",
            },
            {
                name: "P3-hampaanpoisto",
                price: "65 €",
            },
            {
                name: "Ala M2-hampaanpoisto",
                price: "170 €",
            },
            {
                name: "Ylä M2-hampaanpoisto",
                price: "150 €",
            },
            {
                name: "Ala M1-hampaan kirurginen poisto",
                price: "650 €",
            },
            {
                name: "Ylä P4-hampaan kirurginen poisto",
                price: "690 €",
            },
            {
                name: "Yläkulmahampaan kirurginen poisto",
                price: "650 €",
            },
            {
                name: "Alakulmahampaan kirurginen poisto",
                price: "690 €",
            },
            {
                name: "Massiivisen epuliksen poisto",
                price: "450 €",
            },
            {
                name: "Muut epulikset hinnoitellaan muun toimenpiteen yhteydessä, maksimissaan",
                price: "100 €",
            },
            {
                name: "Hammaskiven puhdistus, koira",
                price: "260 €",
            },
            {
                name: "Hammaskiven puhdistus, kissa",
                price: "230 €",
            },
            {
                name: "Hammastodistukset Kennelliitolle",
                price: "40 €",
            },
            {
                name: "Inhalaatioanestesiassa hoito kissa/koira",
                price: "150 €",
            },
            {
                name: "Kirurginen hammashoitolisä sis. tarvittavat suun röntgenkuvat, sekä kontrollikuvat, hammasporayksikön käyttö, kirurginen suunnittelu",
                price: "180 €",
            },
        ],
    },

    {
        title: "Laboratorio",
        items: [
            {
                name: "Verikokeet: kliininen kemia ja elinarvot (tulokset heti, sis. käyntimaksun)",
                price: "190 €",
            },
            {
                name: "Verikokeet: kliininen kemia ja elinarvot (tulokset heti) käynnin yhteydessä",
                price: "90 €",
            },
            {
                name: "Verikokeet: CRP käynnin yhteydessä",
                price: "60 €",
            },
            {
                name: "Verikokeet: haimalipaasi käynnin yhteydessä",
                price: "60 €",
            },
            {
                name: "Progesteroni-näyte",
                price: "90 €",
            },
            {
                name: "Laaja virtsa-analyysi sis. käyntimaksun",
                price: "130 €",
            },
            {
                name: "Laaja virtsa-analyysi käynnin yhteydessä",
                price: "45 €",
            },
        ],
    },

    {
        title: "Yleisleikkaukset – narttukoira",
        items: [
            {
                name: "Sterilisaatio, alle 10 kg",
                price: "460 €",
            },
            {
                name: "Sterilisaatio, 10–20 kg",
                price: "480 €",
            },
            {
                name: "Sterilisaatio, 20–30 kg",
                price: "500 €",
            },
            {
                name: "Sterilisaatio, 30–40 kg",
                price: "540 €",
            },
            {
                name: "Sterilisaatio, yli 40 kg",
                price: "580 €",
            },
            {
                name: "Pyometra",
                price: "720 €",
            },
            {
                name: "Sektio",
                price: "750 €",
            },
            {
                name: "Sektio, isot rodut",
                price: "850 €",
            },
        ],
    },

    {
        title: "Yleisleikkaukset – uroskoira",
        items: [
            {
                name: "Kastraatio",
                price: "310 €",
            },
            {
                name: "Kastraatio, isot rodut",
                price: "360 €",
            },
            {
                name: "Nivuspiilokives, toisen kiveksen poisto sisältyy hintaan",
                price: "380 €",
            },
            {
                name: "Vatsaontelopiilokives, toisen kiveksen poisto sisältyy hintaan",
                price: "520 €",
            },
            {
                name: "Vatsaontelopiilokives, isot rodut, toisen kiveksen poisto sisältyy hintaan",
                price: "560 €",
            },
            {
                name: "Kiveskasvain",
                price: "500 €",
            },
            {
                name: "Vatsaontelon piilokiveskasvain",
                price: "700 €",
            },
        ],
    },

    {
        title: "Muut yleisleikkaukset",
        items: [
            {
                name: "Virtsakivet, alkaen",
                price: "500 €",
            },
            {
                name: "Anaalirauhasten poistoleikkaus",
                price: "720 €",
            },
            {
                name: "Kasvaimet, alkaen",
                price: "300 €",
            },
            {
                name: "Verikorva",
                price: "350 €",
            },
        ],
    },

    {
        title: "Erikoisleikkaukset",
        items: [
            {
                name: "Sappirakon poistoleikkaus",
                price: "1 450 €",
            },
            {
                name: "Kuivasilmäisyyden kirurginen korjaus sylkikanava-siirrolla, yksipuolinen",
                price: "800 €",
            },
            {
                name: "Kuivasilmäisyyden kirurginen korjaus sylkikanava-siirrolla, molemminpuolinen",
                price: "1 200 €",
            },
            {
                name: "Sylkirauhasen poistoleikkaus",
                price: "950 €",
            },
            {
                name: "Nielurisojen poisto",
                price: "450 €",
            },
            {
                name: "Varvasamputaatio, koira",
                price: "600 €",
            },
            {
                name: "Varvasamputaatio, koira, isot rodut",
                price: "650 €",
            },
            {
                name: "Häntäamputaatio",
                price: "580 €",
            },
            {
                name: "Vatsalaukun laajentuma / kiertymä",
                price: "850 €",
            },
            {
                name: "Vierasesineleikkaus, alkaen",
                price: "600 €",
            },
            {
                name: "Lonkkaluksaation luonnollinen kiinnitysleikkaus / toggle pin",
                price: "1 750 €",
            },
            {
                name: "Akillesjänteen korjausleikkaus",
                price: "1 650 €",
            },
        ],
    },

    {
        title: "Yleisleikkaukset – kissa",
        items: [
            {
                name: "Sterilisaatio naaras, rokotus ja mikrosirutus",
                price: "300 €",
            },
            {
                name: "Sterilisaatio naaras",
                price: "250 €",
            },
            {
                name: "Pyometra",
                price: "440 €",
            },
            {
                name: "Sektio",
                price: "460 €",
            },
            {
                name: "Kastraatio kolli, rokotus ja mikrosirutus",
                price: "210 €",
            },
            {
                name: "Kastraatio kolli",
                price: "150 €",
            },
            {
                name: "Piilokives, toisen kiveksen poisto sisältyy hintaan",
                price: "350 €",
            },
        ],
    },

    {
        title: "Pään alueen pehmytkirurgiset leikkaukset",
        items: [
            {
                name: "Silmäluomen entropium / extropium",
                price: "400 €",
            },
            {
                name: "Silmäluomen entropium / extropium, molemminpuolinen",
                price: "500 €",
            },
            {
                name: "Silmän poistoleikkaus",
                price: "550 €",
            },
            {
                name: "Kirsikkasilmä taskutusmenetelmä (Morgan’s)",
                price: "750 €",
            },
            {
                name: "Kirsikkasilmä taskutusmenetelmä (Morgan’s), molemmat silmät",
                price: "950 €",
            },
            {
                name: "Korvan syväpuhdistus narkoosissa",
                price: "360 €",
            },
            {
                name: "Korvan syväpuhdistus narkoosissa, molemmat korvat",
                price: "420 €",
            },
            {
                name: "Korvakäytävän laajennus",
                price: "800 €",
            },
            {
                name: "Korvakäytävän laajennus, molemmat korvat",
                price: "1 200 €",
            },
            {
                name: "Sieraimen laajennusleikkaus ylähengitysteiden avartamiseksi, molemminpuolinen",
                price: "550 €",
            },
            {
                name: "Pehmytkitalaen lyhennysleikkaus",
                price: "650 €",
            },
            {
                name: "Evertuneiden sakkulidien – nielussa äänihuulten takana olevat kuopat mitkä voivat lyttykuonoisilla evertoitua – poistoleikkaus",
                price: "350 €",
            },
            {
                name: "Sieraimen laajennusleikkaus + pehmytkitalaen lyhennysleikkaus + evertuneiden sakkulidien poistoleikkaus yhdellä kertaa, yhteishinta",
                price: "1 200 €",
            },
        ],
    },

    {
        title: "Ortopediset leikkaukset",
        items: [
            {
                name: "Reisiluunpäänpoistoleikkaus",
                price: "950 €",
            },
            {
                name: "Jänteenkorjaukset, riippuen vaikeusasteesta, alkaen",
                price: "400 €",
            },
            {
                name: "Luumurtumien korjaukset, riippuen vaikeusasteesta, alkaen",
                price: "1 200 €",
            },
            {
                name: "Polvilumpioleikkaus eli luksaatio, alle 20 kg",
                price: "700 €",
            },
            {
                name: "Polvilumpioleikkaus eli luksaatio, yli 20 kg",
                price: "920 €",
            },
            {
                name: "Sääriluun harjanteen siirto",
                price: "250 €",
            },
            {
                name: "Sääriluun harjanteen siirto, molemminpuolinen",
                price: "2 000 €",
            },
            {
                name: "Eturistisiteen ruptura, modifioitu Paatsama-menetelmä",
                price: "920 €",
            },
            {
                name: "Lateraalinen suture-menetelmä alle 10 kg",
                price: "840 €",
            },
            {
                name: "Lateraalinen suture-menetelmä yli 10 kg",
                price: "910 €",
            },
            {
                name: "Lateraalinen suture-menetelmä yli 20 kg",
                price: "1 020 €",
            },
            {
                name: "Lateraalinen suture-menetelmä yli 30 kg",
                price: "1 250 €",
            },
            {
                name: "Nivelkapselin kiristys, pienet koirat ja kissat (alle 10 kg)",
                price: "620 €",
            },
        ],
    },

    {
        title: "Tyräleikkaukset",
        items: [
            {
                name: "Napatyrä, pentu",
                price: "280 €",
            },
            {
                name: "Napatyrä, aikuinen, alkaen",
                price: "360 €",
            },
            {
                name: "Nivustyrä, pentu",
                price: "320 €",
            },
            {
                name: "Nivustyrä, aikuinen",
                price: "420–620 €",
            },
            {
                name: "Nivustyrä molemminpuolinen",
                price: "650 €",
            },
            {
                name: "Komplisoitu tyrä eli suolinekroosi",
                price: "850 €",
            },
            {
                name: "Perineaalityrä",
                price: "850 €",
            },
        ],
        note:
            "Muut tyrät hinnoitellaan vaikeusasteen mukaan.",
    },

    {
        title: "Keinosiemennykset – koira",
        items: [
            {
                name: "Tuoresperma, intravaginaalisesti, sisältää laaduntarkastuksen",
                price: "250 €",
            },
            {
                name: "Kirurginen siemennys kohtuun ovulaation aikaan",
                price: "500 €",
            },
        ],
    },

    {
        title: "Synnytyspäivystys",
        items: [
            {
                name: "Maksetaan ennakkoon ja päivystys sovitaan erikseen, maksua ei peritä, mikäli päädytään sektioon",
                price: "150 € / 24 h",
            },
        ],
        note:
            "Sektio- ja pyometraleikkaukset kello 22.00–8.00: listahinta + korotus 100 %, sekä sunnuntaisin ja pyhäpäivisin listahinta + korotus 40 %.",
    },

    {
        title: "Yleisleikkaukset – kani",
        items: [
            {
                name: "Kastraatio",
                price: "290 €",
            },
            {
                name: "Sterilisaatio",
                price: "350 €",
            },
        ],
    },

    {
        title: "Yleisleikkaukset – marsu",
        items: [
            {
                name: "Kastraatio",
                price: "290 €",
            },
        ],
    },

    {
        title: "ID-merkintä ja EU-passi",
        items: [
            {
                name: "Mikrosiru, muun toimenpiteen yhteydessä",
                price: "40 €",
            },
            {
                name: "EU-passi",
                price: "100 €",
            },
            {
                name: "EU-passi, muun toimenpiteen yhteydessä",
                price: "60 €",
            },
        ],
    },

    {
        title: "Todistukset",
        items: [
            {
                name: "Virallinen polvitarkastus",
                price: "120 €",
            },
            {
                name: "Virallinen polvitarkastus muun toimenpiteen yhteydessä",
                price: "35 €",
            },
        ],
    },

    {
        title: "Ultraäänitutkimukset",
        items: [
            {
                name: "Vatsaontelon laaja ultraäänitutkimus",
                price: "200 €",
            },
            {
                name: "Vatsaontelon laaja ultraäänitutkimus muun käynnin yhteydessä",
                price: "100 €",
            },
            {
                name: "Eturauhasen ultraäänitutkimus",
                price: "120 €",
            },
            {
                name: "Eturauhasen ultraäänitutkimus muun toimenpiteen yhteydessä",
                price: "40 €",
            },
            {
                name: "Tiineysultra",
                price: "80 €",
            },
            {
                name: "Sappirakon ultraäänitutkimus ilman rauhoitetta",
                price: "150 €",
            },
            {
                name: "Sappirakon ultraäänitutkimus rauhoitteella, sisältää käyntimaksun",
                price: "190 €",
            },
        ],
    },

    {
        title: "Röntgentutkimukset",
        items: [
            {
                name: "Tiineysröntgen",
                price: "80 €",
            },
            {
                name: "Viralliset lonkka- ja kyynärkuvat, sisältää kolme kuvaa",
                price: "250 €",
            },
            {
                name: "Viralliset lonkka- ja kyynärkuvat, lisäkuvat",
                price: "30 € / kpl",
            },
            {
                name: "Joukkokuvaukset, vähintään neljä koiraa, hinta per koira",
                price: "220 €",
            },
            {
                name: "Ontumatutkimukset, sisältää rauhoituksen, alkaen",
                price: "180 €",
            },
            {
                name: "Omistajalle lähetettävät kuvat sähköpostitse, per lähetys",
                price: "10 €",
            },
        ],
    },

    {
        title: "Eutanasia",
        items: [
            {
                name: "Koira",
                price: "140 €",
            },
            {
                name: "Kissa",
                price: "100 €",
            },
        ],
        externalLink: {
            text: "Tuhkausmaksuhinnasto →",
            href: "https://www.lemmikkilehto.fi/tuhkaus-ja-hautaus",
        },
    },
];


const createPriceRow = (
    item: PriceItem
): HTMLDivElement => {
    const row =
        document.createElement("div");

    row.className =
        "price-row";

    row.dataset.searchText =
        `${item.name} ${item.price}`.toLowerCase();


    const name =
        document.createElement("span");

    name.textContent =
        item.name;


    const price =
        document.createElement("strong");

    price.textContent =
        item.price;


    row.append(
        name,
        price
    );

    return row;
};


const createPriceCategory = (
    category: PriceCategory
): HTMLDetailsElement => {
    const details =
        document.createElement("details");

    details.className =
        "price-category";

    details.dataset.categoryTitle =
        category.title.toLowerCase();

    details.open =
        category.openByDefault ?? false;


    /* SUMMARY */

    const summary =
        document.createElement("summary");


    const title =
        document.createElement("span");

    title.textContent =
        category.title;


    const icon =
        document.createElement("span");

    icon.className =
        "detail-icon";

    icon.textContent =
        "+";


    summary.append(
        title,
        icon
    );


    /* CONTENT */

    const content =
        document.createElement("div");

    content.className =
        "price-category-content";


    category.items.forEach((item) => {
        content.appendChild(
            createPriceRow(item)
        );
    });


    if (category.note) {
        const note =
            document.createElement("p");

        note.className =
            "price-note";

        note.textContent =
            category.note;

        content.appendChild(
            note
        );
    }


    if (category.externalLink) {
        const link =
            document.createElement("a");

        link.className =
            "external-price-link";

        link.href =
            category.externalLink.href;

        link.target =
            "_blank";

        link.rel =
            "noopener noreferrer";

        link.textContent =
            category.externalLink.text;

        content.appendChild(
            link
        );
    }


    details.append(
        summary,
        content
    );

    return details;
};


const filterPriceList = (
    searchTerm: string,
    priceList: HTMLElement,
    noResults: HTMLElement
): void => {
    const normalizedSearch =
        searchTerm
            .trim()
            .toLowerCase();

    const categories =
        priceList.querySelectorAll<HTMLDetailsElement>(
            ".price-category"
        );

    let visibleCategories =
        0;


    categories.forEach((category) => {
        const categoryTitle =
            category.dataset.categoryTitle ?? "";

        const rows =
            category.querySelectorAll<HTMLElement>(
                ".price-row"
            );

        const categoryMatches =
            categoryTitle.includes(
                normalizedSearch
            );

        let visibleRows =
            0;


        rows.forEach((row) => {
            const rowText =
                row.dataset.searchText ?? "";

            const rowMatches =
                normalizedSearch === "" ||
                categoryMatches ||
                rowText.includes(
                    normalizedSearch
                );

            row.hidden =
                !rowMatches;

            if (rowMatches) {
                visibleRows += 1;
            }
        });


        const categoryVisible =
            normalizedSearch === "" ||
            categoryMatches ||
            visibleRows > 0;

        category.hidden =
            !categoryVisible;


        if (categoryVisible) {
            visibleCategories += 1;
        }


        if (normalizedSearch !== "" && categoryVisible) {
            category.open =
                true;
        }

        if (
            normalizedSearch === "" &&
            !category.dataset.defaultOpen
        ) {
            category.open =
                false;
        }
    });


    noResults.hidden =
        visibleCategories > 0;
};


export const renderPriceList = (): void => {
    const servicesPage =
        document.getElementById("servicesPage");

    if (!servicesPage) {
        return;
    }


    /* SECTION */

    const section =
        document.createElement("section");

    section.className =
        "price-section";


    /* LAYOUT */

    const container =
        document.createElement("div");

    container.className =
        "container";


    /* HEADING */

    const heading =
        document.createElement("div");

    heading.className =
        "price-heading";


    const headingContent =
        document.createElement("div");


    const eyebrow =
        document.createElement("p");

    eyebrow.className =
        "eyebrow";

    eyebrow.textContent =
        "Hinnasto";


    const title =
        document.createElement("h2");

    title.textContent =
        "Etsi palvelu tai selaa kategorioita.";


    headingContent.append(
        eyebrow,
        title
    );


    /* SEARCH */

    const searchContainer =
        document.createElement("div");

    searchContainer.className =
        "price-search";


    const label =
        document.createElement("label");

    label.htmlFor =
        "priceSearch";

    label.textContent =
        "Hae hinnastosta";


    const searchInput =
        document.createElement("input");

    searchInput.type =
        "search";

    searchInput.id =
        "priceSearch";

    searchInput.placeholder =
        "Esim. sterilisaatio, röntgen, hammashoito...";


    searchContainer.append(
        label,
        searchInput
    );


    heading.append(
        headingContent,
        searchContainer
    );


    /* PRICE LIST */

    const priceList =
        document.createElement("div");

    priceList.className =
        "price-list";

    priceList.id =
        "priceList";


    priceCategories.forEach((category) => {
        const categoryElement =
            createPriceCategory(category);

        if (category.openByDefault) {
            categoryElement.dataset.defaultOpen =
                "true";
        }

        priceList.appendChild(
            categoryElement
        );
    });


    /* NO RESULTS */

    const noResults =
        document.createElement("p");

    noResults.className =
        "no-results";

    noResults.id =
        "noPriceResults";

    noResults.textContent =
        "Hakusanalla ei löytynyt hinnastosta tuloksia.";

    noResults.hidden =
        true;


    /* SEARCH EVENT */

    searchInput.addEventListener(
        "input",
        () => {
            filterPriceList(
                searchInput.value,
                priceList,
                noResults
            );
        }
    );


    /* BUILD SECTION */

    container.append(
        heading,
        priceList,
        noResults
    );

    section.appendChild(
        container
    );

    servicesPage.appendChild(
        section
    );
};