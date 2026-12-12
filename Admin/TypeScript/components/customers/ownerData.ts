/*
    OWNER DATA

    Omistajakortin nykyisen omistajan
    hakeminen URL-parametrin perusteella.
*/


import {
    customers
} from "./customersData.js";


import type {
    Customer
} from "./customersData.js";


const getOwnerIdFromUrl =
    (): number | null => {

        const parameters =
            new URLSearchParams(
                window.location.search
            );


        const value =
            parameters.get(
                "ownerId"
            );


        if (
            value === null
        ) {
            return null;
        }


        const id =
            Number(
                value
            );


        if (
            Number.isNaN(id)
        ) {
            return null;
        }


        return id;
    };


export const getCurrentOwner =
    (): Customer | null => {

        const ownerId =
            getOwnerIdFromUrl();


        /*
            Kehitysvaiheessa suoraan avattu
            owner.html näyttää ensimmäisen
            testiasiakkaan.
        */

        if (
            ownerId === null
        ) {
            return customers[0]
                ?? null;
        }


        return customers.find(
            (owner) =>
                owner.id
                === ownerId
        ) ?? null;
    };