/*
    STAFF CARDS COMPONENT

    Luo etusivun henkilökuntakortit.
    Korttien sisältö tulee staffMembers-taulukosta,
    ja jokainen kortti linkittää henkilökuntasivulla
    kyseisen henkilön omaan profiiliosioon.
*/


interface StaffMember {
    name: string;
    role: string;
    href: string;
    image?: string;
    imageAlt?: string;
}


const staffMembers: StaffMember[] = [
    {
        name: "Erno Miettinen",
        role: "Eläinlääkäri",
        href: "../Staff/staff.html#erno-miettinen",
        image: "../../../images/erno.png",
        imageAlt: "Erno Miettinen",
    },
    {
        name: "Venla Miettinen",
        role: "Klinikkaeläinhoitaja",
        href: "../Staff/staff.html#venla-miettinen",
        image: "../../../images/venla.png",
        imageAlt: "Venla Miettinen",
    },
    {
        name: "Kirsi Kupiainen",
        role: "Hoitaja",
        href: "../Staff/staff.html#kirsi-kupiainen",
    },
];


const createStaffCard = (
    member: StaffMember
): HTMLAnchorElement => {
    const card =
        document.createElement("a");

    card.className =
        "staff-card";

    card.href =
        member.href;


    const imageContainer =
        document.createElement("div");

    imageContainer.className =
        "staff-image";


    if (member.image) {
        const image =
            document.createElement("img");

        image.src =
            member.image;

        image.alt =
            member.imageAlt ?? member.name;

        imageContainer.appendChild(
            image
        );
    } else {
        const placeholder =
            document.createElement("span");

        placeholder.textContent =
            "Kuva tulossa";

        imageContainer.appendChild(
            placeholder
        );
    }


    const body =
        document.createElement("div");

    body.className =
        "staff-body";


    const name =
        document.createElement("h3");

    name.textContent =
        member.name;


    const role =
        document.createElement("p");

    role.textContent =
        member.role;


    body.append(
        name,
        role
    );

    card.append(
        imageContainer,
        body
    );

    return card;
};


export const renderStaffCards = (): void => {
    const container =
        document.getElementById("staffGrid");

    if (!container) {
        return;
    }

    staffMembers.forEach((member) => {
        container.appendChild(
            createStaffCard(member)
        );
    });
};