interface StaffMember {
    name: string;
    role: string;
    image?: string;
    imageAlt?: string;
}

const staffMembers: StaffMember[] = [
    {
        name: "Erno Miettinen",
        role: "Eläinlääkäri",
        image: "../../../images/erno.png",
        imageAlt: "Erno Miettinen",
    },
    {
        name: "Venla Miettinen",
        role: "Klinikkaeläinhoitaja",
        image: "../../../images/venla.png",
        imageAlt: "Venla Miettinen",
    },
    {
        name: "Kirsi Kupiainen",
        role: "Hoitaja",
    },
];

export const renderStaffCards = (): void => {
    const container =
        document.getElementById("staffGrid");

    if (!container) {
        return;
    }

    staffMembers.forEach((member) => {
        const card =
            document.createElement("article");

        card.className = "staff-card";

        const imageContainer =
            document.createElement("div");

        imageContainer.className =
            "staff-image";

        if (member.image) {
            const image =
                document.createElement("img");

            image.src = member.image;

            image.alt =
                member.imageAlt ?? member.name;

            imageContainer.appendChild(image);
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

        body.className = "staff-body";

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

        container.appendChild(card);
    });
};