/*
    APPOINTMENT FORM PETS

    Ajanvarauslomakkeen lemmikkivalinta.

    Tukee:
    - rekisteristä löytyviä lemmikkejä
    - vapaasti kirjoitettavia lemmikkejä
    - useita lemmikkejä
    - "Valitse kaikki lemmikit"
*/


import type {
    Customer,
    PetSummary
} from "../customers/customersData.js";


import type {
    SelectedPet
} from "./appointmentsFormTypes.js";


export interface PetsSelector {
    element: HTMLDivElement;

    input: HTMLInputElement;

    getSelectedPets:
        () => SelectedPet[];

    reset:
        () => void;

    focus:
        () => void;

    destroy:
        () => void;
}


interface PetsSelectorOptions {
    getCustomer:
        () => Customer | null;

    onChange:
        (
            pets:
                SelectedPet[]
        ) => void;

    onMoveNext:
        () => void;
}


/* =====================================
   COMPONENT
===================================== */

export const createPetsSelector = (
    options:
        PetsSelectorOptions
): PetsSelector => {

    const selectedPets:
        SelectedPet[] =
        [];


    /* =====================================
       ELEMENTS
    ===================================== */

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
        "Lemmikit";


    const selectedContainer =
        document.createElement(
            "div"
        );


    selectedContainer.className =
        "appointment-selected-pets";


    const searchWrapper =
        document.createElement(
            "div"
        );


    searchWrapper.className =
        "appointment-pet-search";


    const input =
        document.createElement(
            "input"
        );


    input.type =
        "text";


    input.autocomplete =
        "off";


    input.placeholder =
        "Hae nimellä";


    const suggestions =
        document.createElement(
            "div"
        );


    suggestions.className =
        "appointment-suggestions";


    searchWrapper.append(
        input,
        suggestions
    );


    const addButton =
        document.createElement(
            "button"
        );


    addButton.type =
        "button";


    addButton.className =
        "appointment-add-pet appointment-control-hidden";


    addButton.textContent =
        "+ Lisää lemmikki";


    wrapper.append(
        label,
        selectedContainer,
        searchWrapper,
        addButton
    );


    /* =====================================
       HELPERS
    ===================================== */

    const closeSuggestions =
        (): void => {

            suggestions
                .replaceChildren();
        };


    const petAlreadySelected = (
        name: string
    ): boolean => {

        return selectedPets.some(
            (pet) =>
                pet.name
                    .toLowerCase()
                === name
                    .toLowerCase()
        );
    };


    const hideSearch =
        (): void => {

            searchWrapper.classList.add(
                "appointment-pet-search-hidden"
            );


            closeSuggestions();


            input.value =
                "";


            if (
                selectedPets.length > 0
            ) {

                addButton.classList.remove(
                    "appointment-control-hidden"
                );
            }
        };


    const showSearch =
        (): void => {

            searchWrapper.classList.remove(
                "appointment-pet-search-hidden"
            );


            addButton.classList.add(
                "appointment-control-hidden"
            );


            input.value =
                "";


            closeSuggestions();


            input.focus();
        };


    const notifyChange =
        (): void => {

            options.onChange(
                selectedPets.map(
                    (pet) => ({
                        ...pet
                    })
                )
            );
        };


    /* =====================================
       SELECTED PET CARDS
    ===================================== */

    const renderSelectedPets =
        (): void => {

            selectedContainer
                .replaceChildren();


            selectedPets.forEach(
                (
                    pet,
                    index
                ) => {

                    const card =
                        document.createElement(
                            "div"
                        );


                    card.className =
                        "appointment-selected-pet-card";


                    const content =
                        document.createElement(
                            "div"
                        );


                    content.className =
                        "appointment-selected-pet-content";


                    const nameRow =
                        document.createElement(
                            "div"
                        );


                    nameRow.className =
                        "appointment-selected-pet-name";


                    const name =
                        document.createElement(
                            "strong"
                        );


                    name.textContent =
                        pet.name;


                    nameRow.appendChild(
                        name
                    );


                    if (
                        pet.fromRegistry
                    ) {

                        const check =
                            document.createElement(
                                "span"
                            );


                        check.className =
                            "appointment-pet-check";


                        check.textContent =
                            "✓";


                        check.title =
                            "Löytyy potilaskortistosta";


                        nameRow.appendChild(
                            check
                        );
                    }


                    content.appendChild(
                        nameRow
                    );


                    const remove =
                        document.createElement(
                            "button"
                        );


                    remove.type =
                        "button";


                    remove.className =
                        "appointment-pet-remove";


                    remove.textContent =
                        "×";


                    remove.setAttribute(
                        "aria-label",
                        `Poista ${pet.name}`
                    );


                    remove.addEventListener(
                        "click",
                        () => {

                            selectedPets.splice(
                                index,
                                1
                            );


                            renderSelectedPets();

                            notifyChange();


                            if (
                                selectedPets.length
                                === 0
                            ) {

                                showSearch();
                            }
                        }
                    );


                    card.append(
                        content,
                        remove
                    );


                    selectedContainer
                        .appendChild(
                            card
                        );
                }
            );
        };


    /* =====================================
       ADD PET
    ===================================== */

    const addPet = (
        name: string,
        patientId: number | null,
        fromRegistry: boolean
    ): void => {

        const trimmedName =
            name.trim();


        if (
            trimmedName === ""
            ||
            petAlreadySelected(
                trimmedName
            )
        ) {
            return;
        }


        selectedPets.push(
            {
                name:
                    trimmedName,

                patientId:
                    patientId,

                fromRegistry:
                    fromRegistry
            }
        );


        renderSelectedPets();

        hideSearch();

        notifyChange();

        options.onMoveNext();
    };


    /* =====================================
       SUGGESTIONS
    ===================================== */

    const renderSuggestions = (
        pets:
            PetSummary[]
    ): void => {

        closeSuggestions();


        const customer =
            options.getCustomer();


        if (
            customer
            &&
            customer.pets.length > 1
        ) {

            const all =
                document.createElement(
                    "button"
                );


            all.type =
                "button";


            all.className =
                "appointment-suggestion appointment-select-all-pets";


            const title =
                document.createElement(
                    "strong"
                );


            title.textContent =
                "Valitse kaikki lemmikit";


            const detail =
                document.createElement(
                    "span"
                );


            detail.textContent =
                `${customer.pets.length} lemmikkiä`;


            all.append(
                title,
                detail
            );


            all.addEventListener(
                "click",
                () => {

                    customer.pets.forEach(
                        (pet) => {

                            if (
                                !petAlreadySelected(
                                    pet.name
                                )
                            ) {

                                selectedPets.push(
                                    {
                                        name:
                                            pet.name,

                                        patientId:
                                            pet.id,

                                        fromRegistry:
                                            true
                                    }
                                );
                            }
                        }
                    );


                    renderSelectedPets();

                    hideSearch();

                    notifyChange();

                    options.onMoveNext();
                }
            );


            suggestions
                .appendChild(
                    all
                );
        }


        pets
            .filter(
                (pet) =>
                    !petAlreadySelected(
                        pet.name
                    )
            )
            .forEach(
                (pet) => {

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
                        pet.name;


                    const detail =
                        document.createElement(
                            "span"
                        );


                    detail.textContent =
                        [
                            pet.species,
                            pet.breed
                        ]
                            .filter(
                                Boolean
                            )
                            .join(
                                " · "
                            );


                    button.append(
                        name,
                        detail
                    );


                    button.addEventListener(
                        "click",
                        () => {

                            addPet(
                                pet.name,
                                pet.id,
                                true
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

            const customer =
                options.getCustomer();


            if (
                customer
            ) {

                renderSuggestions(
                    customer.pets
                );
            }
        }
    );


    input.addEventListener(
        "input",
        () => {

            const customer =
                options.getCustomer();


            if (
                !customer
            ) {

                closeSuggestions();

                return;
            }


            const search =
                input.value
                    .trim()
                    .toLowerCase();


            const matches =
                customer.pets.filter(
                    (pet) =>
                        pet.name
                            .toLowerCase()
                            .includes(
                                search
                            )
                );


            renderSuggestions(
                matches
            );
        }
    );


    input.addEventListener(
        "keydown",
        (event) => {

            if (
                event.key !== "Enter"
            ) {
                return;
            }


            event.preventDefault();


            const value =
                input.value.trim();


            if (
                value === ""
            ) {
                return;
            }


            const customer =
                options.getCustomer();


            const registryPet =
                customer?.pets.find(
                    (pet) =>
                        pet.name
                            .toLowerCase()
                        === value
                            .toLowerCase()
                );


            if (
                registryPet
            ) {

                addPet(
                    registryPet.name,
                    registryPet.id,
                    true
                );

            } else {

                addPet(
                    value,
                    null,
                    false
                );
            }
        }
    );


    addButton.addEventListener(
        "click",
        showSearch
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


    /* =====================================
       PUBLIC API
    ===================================== */

    return {
        element:
            wrapper,

        input:
            input,

        getSelectedPets:
            () =>
                selectedPets.map(
                    (pet) => ({
                        ...pet
                    })
                ),

        reset:
            () => {

                selectedPets.splice(
                    0,
                    selectedPets.length
                );


                renderSelectedPets();


                addButton.classList.add(
                    "appointment-control-hidden"
                );


                showSearch();


                notifyChange();
            },

        focus:
            showSearch,

        destroy:
            () => {

                document.removeEventListener(
                    "pointerdown",
                    handleOutsidePointer
                );
            }
    };
};