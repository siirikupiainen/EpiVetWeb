/*
    CUSTOMERS DATA

    Admin-puolen yhteinen asiakas- ja potilastestidata.

    Potilaskortisto ja käyntikertomus käyttävät
    samaa dataa, jotta tietoja ei kopioida
    useisiin eri moduuleihin.

    TODO:
    Korvaa testidata myöhemmin backendin API-datalla.

    Älä käytä tässä oikeita asiakas-
    tai potilastietoja kehitysvaiheessa.
*/


export interface PetSummary {
    id: number;
    name: string;
    species: string;
    birthDate: string;
    weight: string;
    breed: string;
    sex: string;
    insurance: string;
}


export interface Customer {
    id: number;
    name: string;
    phone: string;
    email: string;
    address: string;
    pets: PetSummary[];
}


export const customers: Customer[] = [
    {
        id: 1,

        name:
            "Testi Asiakas",

        phone:
            "050 123 4567",

        email:
            "testi@example.com",

        address:
            "Testitie 1, 02780 Espoo",

        pets: [
            {
                id: 101,
                name: "Hertta",
                species: "Koira",
                birthDate: "28.11.2016",
                weight: "7,1 kg",
                breed: "Schipperke",
                sex: "Leikattu narttu",
                insurance: "Agria"
            },
            {
                id: 102,
                name: "Misu",
                species: "Kissa",
                birthDate: "12.05.2020",
                weight: "4,8 kg",
                breed: "Kotikissa",
                sex: "Naaras",
                insurance: ""
            }
        ]
    },
    {
        id: 2,

        name:
            "Malliasiakas",

        phone:
            "040 555 1234",

        email:
            "malli@example.com",

        address:
            "Esimerkkikatu 10, 02100 Espoo",

        pets: [
            {
                id: 201,
                name: "Roki",
                species: "Koira",
                birthDate: "03.02.2019",
                weight: "24,5 kg",
                breed: "Labradorinnoutaja",
                sex: "Uros",
                insurance: "Pohjola"
            }
        ]
    },
    {
        id: 3,

        name:
            "Esimerkki Omistaja",

        phone:
            "045 777 8899",

        email:
            "esimerkki@example.com",

        address:
            "Kauklahdentie 100, 02780 Espoo",

        pets: [
            {
                id: 301,
                name: "Nelli",
                species: "Koira",
                birthDate: "17.08.2021",
                weight: "11,2 kg",
                breed: "Cockerspanieli",
                sex: "Leikattu narttu",
                insurance: ""
            },
            {
                id: 302,
                name: "Osku",
                species: "Kani",
                birthDate: "01.04.2023",
                weight: "2,1 kg",
                breed: "Kääpiöluppa",
                sex: "Uros",
                insurance: ""
            }
        ]
    }
];


export const getNextCustomerId = (): number => {
    if (
        customers.length
        === 0
    ) {
        return 1;
    }


    return Math.max(
        ...customers.map(
            (customer) =>
                customer.id
        )
    ) + 1;
};


export const getNextPetId = (): number => {
    const petIds =
        customers.flatMap(
            (customer) =>
                customer.pets.map(
                    (pet) =>
                        pet.id
                )
        );


    if (
        petIds.length
        === 0
    ) {
        return 1;
    }


    return Math.max(
        ...petIds
    ) + 1;
};