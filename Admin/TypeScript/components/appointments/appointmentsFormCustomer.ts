/*
    APPOINTMENT FORM CUSTOMER

    Ajanvarauslomakkeen omistajahaku.
*/


import {
    customers
} from "../customers/customersData.js";


import type {
    Customer
} from "../customers/customersData.js";


export interface CustomerSelector {
    element: HTMLDivElement;

    input: HTMLInputElement;

    getSelectedCustomer:
        () => Customer | null;

    destroy:
        () => void;
}


interface CustomerSelectorOptions {
    onCustomerSelected:
        (
            customer:
                Customer
        ) => void;
}


/* =====================================
   SEARCH
===================================== */

const findExactCustomer = (
    value: string
): Customer | null => {

    const search =
        value
            .trim()
            .toLowerCase();


    if (
        search === ""
    ) {
        return null;
    }


    return customers.find(
        (customer) => {

            return (
                customer.name
                    .toLowerCase()
                    === search

                ||

                customer.phone
                    .toLowerCase()
                    === search

                ||

                customer.email
                    .toLowerCase()
                    === search
            );
        }
    ) ?? null;
};


const searchCustomers = (
    value: string
): Customer[] => {

    const search =
        value
            .trim()
            .toLowerCase();


    if (
        search === ""
    ) {
        return [];
    }


    return customers
        .filter(
            (customer) => {

                return (
                    customer.name
                        .toLowerCase()
                        .includes(
                            search
                        )

                    ||

                    customer.phone
                        .toLowerCase()
                        .includes(
                            search
                        )

                    ||

                    customer.email
                        .toLowerCase()
                        .includes(
                            search
                        )
                );
            }
        )
        .slice(
            0,
            6
        );
};


/* =====================================
   COMPONENT
===================================== */

export const createCustomerSelector = (
    options:
        CustomerSelectorOptions
): CustomerSelector => {

    let selectedCustomer:
        Customer | null =
        null;


    const wrapper =
        document.createElement(
            "div"
        );


    wrapper.className =
        "appointment-edit-field appointment-search-field";


    const label =
        document.createElement(
            "label"
        );


    label.textContent =
        "Omistaja";


    const input =
        document.createElement(
            "input"
        );


    input.type =
        "text";


    input.required =
        true;


    input.autocomplete =
        "off";


    input.placeholder =
        "Hae nimellä, puhelimella tai sähköpostilla";


    const suggestions =
        document.createElement(
            "div"
        );


    suggestions.className =
        "appointment-suggestions";


    const status =
        document.createElement(
            "span"
        );


    status.className =
        "appointment-customer-status";


    wrapper.append(
        label,
        input,
        suggestions,
        status
    );


    /* =====================================
       CLOSE LIST
    ===================================== */

    const closeSuggestions =
        (): void => {

            suggestions
                .replaceChildren();
        };


    /* =====================================
       SELECT CUSTOMER
    ===================================== */

    const selectCustomer = (
        customer:
            Customer
    ): void => {

        selectedCustomer =
            customer;


        input.value =
            customer.name;


        closeSuggestions();


        status.textContent =
            "✓ Asiakas löytyi potilaskortistosta";


        status.className =
            "appointment-customer-status appointment-customer-found";


        options.onCustomerSelected(
            customer
        );
    };


    /* =====================================
       RESULTS
    ===================================== */

    const renderSuggestions = (
        matches:
            Customer[]
    ): void => {

        closeSuggestions();


        matches.forEach(
            (customer) => {

                const button =
                    document.createElement(
                        "button"
                    );


                button.type =
                    "button";


                button.className =
                    "appointment-suggestion";


                const name =
                    document.createElement(
                        "strong"
                    );


                name.textContent =
                    customer.name;


                const detail =
                    document.createElement(
                        "span"
                    );


                detail.textContent =
                    `${customer.phone} · ${customer.email}`;


                button.append(
                    name,
                    detail
                );


                button.addEventListener(
                    "click",
                    () => {

                        selectCustomer(
                            customer
                        );
                    }
                );


                suggestions
                    .appendChild(
                        button
                    );
            }
        );
    };


    /* =====================================
       EVENTS
    ===================================== */

    input.addEventListener(
        "focus",
        () => {

            if (
                input.value
                    .trim()
                !== ""
            ) {

                renderSuggestions(
                    searchCustomers(
                        input.value
                    )
                );
            }
        }
    );


    input.addEventListener(
        "input",
        () => {

            selectedCustomer =
                null;


            status.textContent =
                "";


            status.className =
                "appointment-customer-status";


            renderSuggestions(
                searchCustomers(
                    input.value
                )
            );


            const exactCustomer =
                findExactCustomer(
                    input.value
                );


            if (
                exactCustomer
            ) {

                selectCustomer(
                    exactCustomer
                );
            }
        }
    );


    const handleOutsidePointer = (
        event:
            PointerEvent
    ): void => {

        const target =
            event.target;


        if (
            !(target instanceof Node)
        ) {
            return;
        }


        if (
            !wrapper.contains(
                target
            )
        ) {

            closeSuggestions();
        }
    };


    document.addEventListener(
        "pointerdown",
        handleOutsidePointer
    );


    return {
        element:
            wrapper,

        input:
            input,

        getSelectedCustomer:
            () =>
                selectedCustomer,

        destroy:
            () => {

                document.removeEventListener(
                    "pointerdown",
                    handleOutsidePointer
                );
            }
    };
};