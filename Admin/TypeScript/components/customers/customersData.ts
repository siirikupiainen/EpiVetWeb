/*
    CUSTOMERS DATA

    Potilaskortiston testidata.

    TODO:
    Korvaa testidata myöhemmin backendin API-datalla.

    Älä käytä tässä oikeita asiakas-
    tai potilastietoja kehitysvaiheessa.
*/


export interface PetSummary {
    id: number;
    name: string;
    species: string;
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
                id: 1,
                name: "Hertta",
                species: "Koira"
            },
            {
                id: 2,
                name: "Misu",
                species: "Kissa"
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
                id: 3,
                name: "Roki",
                species: "Koira"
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
            "Mallitie 15, 02780 Espoo",

        pets: [
            {
                id: 4,
                name: "Nelli",
                species: "Koira"
            },
            {
                id: 5,
                name: "Osku",
                species: "Koira"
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