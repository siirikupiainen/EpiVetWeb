/*
    APPOINTMENTS MODAL

    Näyttää olemassa olevan ajanvarauksen
    tiedot selkeässä katselunäkymässä.

    Jos omistaja tai lemmikki löytyy
    potilaskortistosta, nimi toimii linkkinä
    oikealle kortille ja sen vieressä näkyy
    vihreä ✓-merkki.

    Uuden ajanvarauksen lomake sijaitsee
    appointmentsForm.ts-tiedostossa.
*/
import { getServiceOption } from "./appointmentsServices.js";
import { customers } from "../customers/customersData.js";
/* =====================================
   DATE
===================================== */
const formatAppointmentDate = (value) => {
    const parts = value.split("-");
    if (parts.length !== 3) {
        return value;
    }
    const [year, month, day] = parts;
    return `${day}.${month}.${year}`;
};
/* =====================================
   NORMALIZE
===================================== */
const normalizeText = (value) => {
    return value
        .trim()
        .toLocaleLowerCase("fi");
};
/* =====================================
   CUSTOMER LOOKUP
===================================== */
const findCustomer = (ownerName) => {
    const normalizedOwnerName = normalizeText(ownerName);
    const owner = customers.find((customer) => normalizeText(customer.name)
        === normalizedOwnerName);
    return owner
        ?? null;
};
/* =====================================
   PATIENT LOOKUP
===================================== */
const findPatient = (owner, petName) => {
    if (!owner) {
        return null;
    }
    const normalizedPetName = normalizeText(petName);
    const patient = owner.pets.find((pet) => normalizeText(pet.name)
        === normalizedPetName);
    return patient
        ?? null;
};
/* =====================================
   SERVICE CATEGORY LABEL
===================================== */
const getServiceCategoryLabel = (service) => {
    const labels = {
        surgery: "Leikkaus",
        reception: "Vastaanotto",
        dental: "Hammashoito",
        vaccination: "Rokotus",
        laboratory: "Laboratorio",
        control: "Kontrolli",
        other: "Muu"
    };
    return labels[service];
};
/* =====================================
   CLOSE BUTTON
===================================== */
const createCloseButton = (close) => {
    const button = document.createElement("button");
    button.type =
        "button";
    button.className =
        "appointment-modal-close";
    button.textContent =
        "×";
    button.setAttribute("aria-label", "Sulje");
    button.addEventListener("click", close);
    return button;
};
/* =====================================
   BASIC DETAIL CARD
===================================== */
const createDetail = (labelText, valueText) => {
    const detail = document.createElement("div");
    detail.className =
        "appointment-detail";
    const label = document.createElement("span");
    label.className =
        "appointment-detail-label";
    label.textContent =
        labelText;
    const value = document.createElement("strong");
    value.className =
        "appointment-detail-value";
    value.textContent =
        valueText || "-";
    detail.append(label, value);
    return detail;
};
/* =====================================
   OWNER DETAIL CARD
===================================== */
const createOwnerDetail = (ownerName) => {
    const detail = document.createElement("div");
    detail.className =
        "appointment-detail";
    const label = document.createElement("span");
    label.className =
        "appointment-detail-label";
    label.textContent =
        "Omistaja";
    const owner = findCustomer(ownerName);
    if (owner) {
        const link = document.createElement("a");
        link.className =
            "appointment-detail-value appointment-record-link appointment-patient-link";
        link.href =
            `../Customers/owner.html?ownerId=${owner.id}`;
        const name = document.createElement("span");
        name.textContent =
            ownerName;
        const check = document.createElement("span");
        check.className =
            "appointment-patient-check";
        check.textContent =
            "✓";
        check.setAttribute("aria-label", "Omistaja löytyy potilaskortistosta");
        link.append(name, check);
        link.addEventListener("click", (event) => {
            event.stopPropagation();
        });
        detail.append(label, link);
        return detail;
    }
    const value = document.createElement("strong");
    value.className =
        "appointment-detail-value";
    value.textContent =
        ownerName || "-";
    detail.append(label, value);
    return detail;
};
/* =====================================
   PATIENT DETAIL CARD
===================================== */
const createPatientsDetail = (ownerName, petNames) => {
    const detail = document.createElement("div");
    detail.className =
        "appointment-detail";
    const label = document.createElement("span");
    label.className =
        "appointment-detail-label";
    label.textContent =
        "Lemmikit";
    const list = document.createElement("div");
    list.className =
        "appointment-patient-links";
    const owner = findCustomer(ownerName);
    petNames.forEach((petName) => {
        const patient = findPatient(owner, petName);
        if (patient) {
            const link = document.createElement("a");
            link.className =
                "appointment-detail-value appointment-record-link appointment-patient-link";
            link.href =
                `../Customers/patient.html?patientId=${patient.id}`;
            const name = document.createElement("span");
            name.textContent =
                petName;
            const check = document.createElement("span");
            check.className =
                "appointment-patient-check";
            check.textContent =
                "✓";
            check.setAttribute("aria-label", "Potilas löytyy potilaskortistosta");
            link.append(name, check);
            link.addEventListener("click", (event) => {
                event.stopPropagation();
            });
            list.appendChild(link);
            return;
        }
        const value = document.createElement("strong");
        value.className =
            "appointment-detail-value";
        value.textContent =
            petName;
        list.appendChild(value);
    });
    if (petNames.length === 0) {
        const empty = document.createElement("strong");
        empty.className =
            "appointment-detail-value";
        empty.textContent =
            "-";
        list.appendChild(empty);
    }
    detail.append(label, list);
    return detail;
};
/* =====================================
   SERVICE CARD
===================================== */
const createServiceDetail = (serviceId, petNames) => {
    const service = getServiceOption(serviceId);
    const card = document.createElement("div");
    card.className =
        "appointment-view-service";
    const information = document.createElement("div");
    information.className =
        "appointment-view-service-info";
    const name = document.createElement("strong");
    name.textContent =
        service
            ? `${service.label} · ${service.defaultDurationMinutes} min`
            : serviceId;
    const pets = document.createElement("span");
    pets.textContent =
        petNames.length > 0
            ? petNames.join(", ")
            : "-";
    information.append(name, pets);
    card.appendChild(information);
    return card;
};
/* =====================================
   FALLBACK SERVICES
===================================== */
const createFallbackServices = (appointment) => {
    const serviceIds = appointment.serviceDetails
        ??
            (appointment.serviceDetail
                ? [
                    appointment.serviceDetail
                ]
                : []);
    if (serviceIds.length > 0) {
        const pets = appointment.pets
            ??
                [
                    appointment.pet
                ];
        return serviceIds.map((serviceId) => createServiceDetail(serviceId, pets));
    }
    const card = document.createElement("div");
    card.className =
        "appointment-view-service";
    const information = document.createElement("div");
    information.className =
        "appointment-view-service-info";
    const name = document.createElement("strong");
    name.textContent =
        getServiceCategoryLabel(appointment.service);
    const pets = document.createElement("span");
    const petNames = appointment.pets
        ??
            [
                appointment.pet
            ];
    pets.textContent =
        petNames.join(", ");
    information.append(name, pets);
    card.appendChild(information);
    return [
        card
    ];
};
/* =====================================
   MODAL
===================================== */
export const openAppointmentModal = (appointment) => {
    const detailed = appointment;
    const backdrop = document.createElement("div");
    backdrop.className =
        "appointment-modal-backdrop";
    const modal = document.createElement("div");
    modal.className =
        "appointment-modal appointment-view-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    const close = () => {
        backdrop.remove();
    };
    /* =====================================
       HEADER
    ===================================== */
    const header = document.createElement("div");
    header.className =
        "appointment-modal-header appointment-view-header";
    const heading = document.createElement("div");
    const eyebrow = document.createElement("p");
    eyebrow.className =
        "admin-eyebrow";
    eyebrow.textContent =
        "Ajanvaraus";
    const title = document.createElement("h2");
    const petNames = detailed.pets?.length
        ? detailed.pets
        : [
            appointment.pet
        ];
    title.textContent =
        petNames.join(", ");
    const subtitle = document.createElement("p");
    subtitle.className =
        "appointment-view-subtitle";
    subtitle.textContent =
        "Ajanvarauksen tiedot";
    heading.append(eyebrow, title, subtitle);
    header.append(heading, createCloseButton(close));
    /* =====================================
       BASIC INFORMATION
    ===================================== */
    const information = document.createElement("div");
    information.className =
        "appointment-modal-content appointment-view-info";
    const timeText = detailed.endTime
        ? `${appointment.time}–${detailed.endTime}`
        : appointment.time;
    information.append(createDetail("Päivämäärä", formatAppointmentDate(appointment.date)), createDetail("Kellonaika", timeText), createOwnerDetail(appointment.owner), createPatientsDetail(appointment.owner, petNames));
    /* =====================================
       SERVICES
    ===================================== */
    const servicesSection = document.createElement("section");
    servicesSection.className =
        "appointment-view-section";
    const servicesLabel = document.createElement("p");
    servicesLabel.className =
        "appointment-view-section-label";
    servicesLabel.textContent =
        "Palvelut";
    const services = document.createElement("div");
    services.className =
        "appointment-view-services";
    if (detailed.serviceAssignments
        &&
            detailed.serviceAssignments.length > 0) {
        detailed.serviceAssignments.forEach((assignment) => {
            services.appendChild(createServiceDetail(assignment.serviceId, assignment.petNames));
        });
    }
    else {
        createFallbackServices(detailed).forEach((service) => {
            services.appendChild(service);
        });
    }
    servicesSection.append(servicesLabel, services);
    /* =====================================
       REASON
    ===================================== */
    const reasonSection = document.createElement("section");
    reasonSection.className =
        "appointment-view-section";
    const reasonLabel = document.createElement("p");
    reasonLabel.className =
        "appointment-view-section-label";
    reasonLabel.textContent =
        "Käynnin syy";
    const reason = document.createElement("div");
    reason.className =
        "appointment-view-reason";
    reason.textContent =
        appointment.reason
            || "-";
    reasonSection.append(reasonLabel, reason);
    /* =====================================
       RENDER
    ===================================== */
    modal.append(header, information, servicesSection, reasonSection);
    backdrop.appendChild(modal);
    backdrop.addEventListener("click", (event) => {
        if (event.target
            === backdrop) {
            close();
        }
    });
    document.body.appendChild(backdrop);
};
