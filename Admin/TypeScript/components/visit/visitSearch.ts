/*
    VISIT SEARCH

    Omistajan hakutulosten ja
    potilasvalinnan renderöinti.
*/


import type {
    Customer,
    PetSummary
} from "../customers/customersData.js";


type OwnerSelectHandler =
    (
        owner: Customer
    ) => void;


type PetSelectHandler =
    (
        pet: PetSummary
    ) => void;


/* =====================================
   OWNER SEARCH
===================================== */

export const filterVisitOwners = (
    owners: Customer[],
    searchTerm: string
): Customer[] => {

    const normalized =
        searchTerm
            .trim()
            .toLowerCase();


    if (
        normalized === ""
    ) {
        return [];
    }


    return owners.filter(
        (owner) => {

            return (
                owner.name
                    .toLowerCase()
                    .includes(
                        normalized
                    )
                ||
                owner.phone
                    .toLowerCase()
                    .includes(
                        normalized
                    )
            );

        }
    );
};


const createOwnerResult = (
    owner: Customer,
    onSelect: OwnerSelectHandler
): HTMLButtonElement => {

    const card =
        document.createElement(
            "button"
        );


    card.type =
        "button";


    card.className =
        "owner-result-card";


    const main =
        document.createElement(
            "div"
        );


    main.className =
        "owner-result-main";


    const name =
        document.createElement(
            "strong"
        );


    name.textContent =
        owner.name;


    const petCount =
        document.createElement(
            "span"
        );


    petCount.textContent =
        owner.pets.length === 1
            ? "1 lemmikki"
            : `${owner.pets.length} lemmikkiä`;


    main.append(
        name,
        petCount
    );


    const phone =
        document.createElement(
            "span"
        );


    phone.className =
        "owner-result-phone";


    phone.textContent =
        owner.phone;


    const select =
        document.createElement(
            "span"
        );


    select.className =
        "owner-result-select";


    select.textContent =
        "Valitse →";


    card.append(
        main,
        phone,
        select
    );


    card.addEventListener(
        "click",
        () => {
            onSelect(
                owner
            );
        }
    );


    return card;
};


export const renderOwnerResults = (
    target: HTMLElement,
    owners: Customer[],
    onSelect: OwnerSelectHandler
): void => {

    target.replaceChildren();


    if (
        owners.length === 0
    ) {

        const empty =
            document.createElement(
                "div"
            );


        empty.className =
            "visit-empty-state";


        empty.textContent =
            "Hakuehdolla ei löytynyt omistajia.";


        target.appendChild(
            empty
        );


        return;
    }


    owners.forEach(
        (owner) => {

            target.appendChild(
                createOwnerResult(
                    owner,
                    onSelect
                )
            );

        }
    );
};


export const renderOwnerStartState = (
    target: HTMLElement
): void => {

    target.replaceChildren();


    const empty =
        document.createElement(
            "div"
        );


    empty.className =
        "visit-empty-state";


    empty.textContent =
        "Aloita kirjoittamalla omistajan nimi tai puhelinnumero.";


    target.appendChild(
        empty
    );
};


export const renderSelectedOwner = (
    target: HTMLElement,
    owner: Customer
): void => {

    target.replaceChildren();


    const selected =
        document.createElement(
            "div"
        );


    selected.className =
        "visit-empty-state visit-selected-owner";


    const label =
        document.createElement(
            "span"
        );


    label.textContent =
        "Valittu omistaja: ";


    const name =
        document.createElement(
            "strong"
        );


    name.textContent =
        owner.name;


    selected.append(
        label,
        name
    );


    target.appendChild(
        selected
    );
};


/* =====================================
   PET SELECTION
===================================== */

const createPetCard = (
    pet: PetSummary,
    selectedPetId: number | null,
    onSelect: PetSelectHandler
): HTMLButtonElement => {

    const card =
        document.createElement(
            "button"
        );


    card.type =
        "button";


    card.className =
        "pet-select-card";


    if (
        selectedPetId === pet.id
    ) {
        card.classList.add(
            "selected"
        );
    }


    const content =
        document.createElement(
            "div"
        );


    const name =
        document.createElement(
            "strong"
        );


    name.textContent =
        pet.name;


    const information =
        document.createElement(
            "p"
        );


    information.textContent =
        `${pet.species} · ${pet.breed} · ${pet.birthDate}`;


    content.append(
        name,
        information
    );


    const action =
        document.createElement(
            "span"
        );


    action.textContent =
        "Valitse potilas →";


    card.append(
        content,
        action
    );


    card.addEventListener(
        "click",
        () => {
            onSelect(
                pet
            );
        }
    );


    return card;
};


export const renderPetSelection = (
    target: HTMLElement,
    pets: PetSummary[],
    selectedPetId: number | null,
    onSelect: PetSelectHandler
): void => {

    target.replaceChildren();


    pets.forEach(
        (pet) => {

            target.appendChild(
                createPetCard(
                    pet,
                    selectedPetId,
                    onSelect
                )
            );

        }
    );
};