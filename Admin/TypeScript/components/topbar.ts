/*
    ADMIN TOPBAR

    Luo Admin-puolen yhteisen yläpalkin.
*/


interface AdminUser {
    name: string;
    role: string;
    initials: string;
}


const currentUser: AdminUser = {
    name: "Erno Miettinen",
    role: "Eläinlääkäri",
    initials: "EM"
};


const getCurrentDate = (): string => {
    return new Intl.DateTimeFormat(
        "fi-FI",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    ).format(
        new Date()
    );
};


const createUser = (): HTMLDivElement => {
    const user =
        document.createElement("div");


    user.className =
        "admin-user";


    const avatar =
        document.createElement("div");


    avatar.className =
        "admin-user-avatar";

    avatar.textContent =
        currentUser.initials;


    const details =
        document.createElement("div");


    const name =
        document.createElement("strong");


    name.textContent =
        currentUser.name;


    const role =
        document.createElement("span");


    role.textContent =
        currentUser.role;


    details.append(
        name,
        role
    );


    user.append(
        avatar,
        details
    );


    return user;
};


export const renderTopbar = (
    title: string,
    eyebrow = "EpiVet Admin"
): void => {

    const target =
        document.getElementById(
            "adminTopbar"
        );


    if (!target) {
        return;
    }


    const header =
        document.createElement("header");


    header.className =
        "admin-topbar";


    const heading =
        document.createElement("div");


    const eyebrowElement =
        document.createElement("p");


    eyebrowElement.className =
        "admin-eyebrow";

    eyebrowElement.textContent =
        eyebrow;


    const titleElement =
        document.createElement("h1");


    titleElement.textContent =
        title;


    const date =
        document.createElement("p");


    date.className =
        "admin-date";

    date.textContent =
        getCurrentDate();


    heading.append(
        eyebrowElement,
        titleElement,
        date
    );


    header.append(
        heading,
        createUser()
    );


    target.appendChild(
        header
    );
};