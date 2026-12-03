/*
    WEATHER UI

    Luo hero-kuvan päälle sijoitettavan sääkomponentin
    ja päivittää Open-Meteo API:sta saadut säätiedot.
*/


import type {
    CurrentWeather
} from "./weatherApi.js";

import {
    getWeatherDescription,
    getWeatherIcon,
    getWeatherTip
} from "./weatherMessages.js";


export const createWeatherWidget =
    (): HTMLDivElement => {
        const widget =
            document.createElement("div");

        widget.className =
            "weather-widget";


        const loading =
            document.createElement("p");

        loading.className =
            "weather-loading";

        loading.textContent =
            "Haetaan säätietoja...";


        widget.appendChild(
            loading
        );


        return widget;
    };


export const showWeather = (
    widget: HTMLDivElement,
    weather: CurrentWeather
): void => {
    widget.textContent =
        "";


    /* ICON */

    const icon =
        document.createElement("div");

    icon.className =
        "weather-icon";

    icon.textContent =
        getWeatherIcon(
            weather.weather_code
        );


    /* TEMPERATURE */

    const temperature =
        document.createElement("strong");

    temperature.className =
        "weather-temperature";

    temperature.textContent =
        `${Math.round(weather.temperature_2m)} °C`;


    /* DESCRIPTION */

    const description =
        document.createElement("span");

    description.className =
        "weather-description";

    description.textContent =
        getWeatherDescription(
            weather.weather_code
        );


    /* DETAILS */

    const details =
        document.createElement("span");

    details.className =
        "weather-details";

    details.textContent =
        `Tuntuu ${Math.round(weather.apparent_temperature)} °C · Tuuli ${weather.wind_speed_10m.toFixed(1)} m/s`;


    /* TIP */

    const tip =
        document.createElement("span");

    tip.className =
        "weather-tip";

    tip.textContent =
        getWeatherTip(
            weather.weather_code
        );


    /* LOCATION */

    const location =
        document.createElement("span");

    location.className =
        "weather-location";

    location.textContent =
        "Kauklahti";


    widget.append(
        icon,
        temperature,
        description,
        details,
        tip,
        location
    );
};


export const showWeatherError = (
    widget: HTMLDivElement
): void => {
    widget.textContent =
        "";


    const error =
        document.createElement("p");

    error.className =
        "weather-error";

    error.textContent =
        "Säätietoja ei juuri nyt saatu ladattua.";


    widget.appendChild(
        error
    );
};