/*
    CUSTOMERS LIST

    Renderöi potilaskortiston asiakaslistan
    ja käsittelee hakutoiminnon.
*/


import type {
    Customer
} from "./customersData.js";


type CustomerSelectHandler =
    (
        customer: Customer
    ) => void;


const createPetBadge = (
    name: string
): HTMLSpanElement => {
    const badge =
        document.createElement(
            "span"
        );


    badge.className =
        "customer-pet";


    badge.textContent =
        name;


    return badge;
};


const createCustomerColumn = (
    mainText: string,
    subText?: string
): HTMLDivElement => {
    const column =
        document.createElement(
            "div"
        );


    column.className =
        "customer-card-column";


    const main =
        document.createElement(
            "strong"
        );


    main.textContent =
        mainText;


    column.appendChild(
        main
    );


    if (subText) {
        const sub =
            document.createElement(
                "span"
            );


        sub.className =
            "customer-card-sub";


        sub.textContent =
            subText;


        column.appendChild(
            sub
        );
    }


    return column;
};


const createCustomerCard = (
    customer: Customer,
    onSelect: CustomerSelectHandler
): HTMLElement => {
    const card =
        document.createElement(
            "article"
        );


    card.className =
        "customer-card";


    card.tabIndex =
        0;


    card.setAttribute(
        "role",
        "button"
    );


    card.setAttribute(
        "aria-label",
        `Avaa asiakkaan ${customer.name} tiedot`
    );


    const ownerColumn =
        createCustomerColumn(
            customer.name,
            customer.address
        );


    const phoneColumn =
        createCustomerColumn(
            customer.phone
        );


    const emailColumn =
        createCustomerColumn(
            customer.email
        );


    const petsColumn =
        document.createElement(
            "div"
        );


    petsColumn.className =
        "customer-card-column";


    const pets =
        document.createElement(
            "div"
        );


    pets.className =
        "customer-pets";


    customer.pets.forEach(
        (pet) => {
            pets.appendChild(
                createPetBadge(
                    pet.name
                )
            );
        }
    );


    petsColumn.appendChild(
        pets
    );


    card.append(
        ownerColumn,
        phoneColumn,
        emailColumn,
        petsColumn
    );


    const openCustomer = (): void => {
        onSelect(
            customer
        );
    };


    card.addEventListener(
        "click",
        openCustomer
    );


    card.addEventListener(
        "keydown",
        (event) => {
            if (
                event.key === "Enter"
                ||
                event.key === " "
            ) {
                event.preventDefault();

                openCustomer();
            }
        }
    );


    return card;
};


export const filterCustomers = (
    customers: Customer[],
    searchTerm: string
): Customer[] => {
    const normalized =
        searchTerm
            .trim()
            .toLowerCase();


    if (
        normalized === ""
    ) {
        return customers;
    }


    return customers.filter(
        (customer) => {
            const ownerMatches =
                customer.name
                    .toLowerCase()
                    .includes(normalized)
                ||
                customer.phone
                    .toLowerCase()
                    .includes(normalized)
                ||
                customer.email
                    .toLowerCase()
                    .includes(normalized)
                ||
                customer.address
                    .toLowerCase()
                    .includes(normalized);


            const petMatches =
                customer.pets.some(
                    (pet) =>
                        pet.name
                            .toLowerCase()
                            .includes(normalized)
                        ||
                        pet.species
                            .toLowerCase()
                            .includes(normalized)
                );


            return (
                ownerMatches
                ||
                petMatches
            );
        }
    );
};


export const renderCustomerList = (
    target: HTMLElement,
    emptyState: HTMLElement,
    customerData: Customer[],
    onSelect: CustomerSelectHandler
): void => {
    target.replaceChildren();


    if (
        customerData.length
        === 0
    ) {
        emptyState.classList.remove(
            "customers-hidden"
        );

        return;
    }


    emptyState.classList.add(
        "customers-hidden"
    );


    customerData.forEach(
        (customer) => {
            target.appendChild(
                createCustomerCard(
                    customer,
                    onSelect
                )
            );
        }
    );
};