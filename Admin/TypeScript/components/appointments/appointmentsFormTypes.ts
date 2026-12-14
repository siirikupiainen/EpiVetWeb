/*
    APPOINTMENT FORM TYPES

    Uuden ajanvarauslomakkeen
    yhteiset TypeScript-tyypit.
*/


import type {
    Appointment
} from "./appointmentsData.js";


import type {
    AppointmentServiceOption
} from "./appointmentsServices.js";


/* =====================================
   GENERAL
===================================== */

export type UpdateHandler =
    () => void;


export interface NewAppointmentDefaults {
    date?: Date;
    time?: string;
}


/* =====================================
   PETS
===================================== */

export interface SelectedPet {
    name: string;
    patientId: number | null;
    fromRegistry: boolean;
}


/* =====================================
   SERVICES
===================================== */

export interface SelectedService {
    service: AppointmentServiceOption;
    petNames: string[];
}


export interface ServiceAssignment {
    serviceId: string;
    petNames: string[];
}


export type ServiceSelectionTarget =
    | {
        type: "new";
    }
    | {
        type: "change";
        index: number;
    };


/* =====================================
   APPOINTMENT
===================================== */

export interface AppointmentWithDetails
    extends Appointment {

    endTime?: string;

    pets?: string[];

    serviceDetail?: string;

    serviceDetails?: string[];

    serviceAssignments?: ServiceAssignment[];
}