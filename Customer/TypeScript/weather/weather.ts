/*
    WEATHER COMPONENT

    Hakee Kauklahden nykyisen sään Open-Meteo API:sta
    ja näyttää säätiedot etusivun hero-kuvan päällä.
*/


import {
    getCurrentWeather
} from "./weatherApi.js";

import {
    createWeatherWidget,
    showWeather,
    showWeatherError
} from "./weatherUI.js";


const loadWeather = async (
    widget: HTMLDivElement
): Promise<void> => {
    try {
        const weather =
            await getCurrentWeather();


        showWeather(
            widget,
            weather
        );
    } catch (error) {
        console.error(
            "Weather API error:",
            error
        );


        showWeatherError(
            widget
        );
    }
};


export const renderWeather = (): void => {
    const hero =
        document.querySelector<HTMLElement>(
            ".hero"
        );


    if (!hero) {
        return;
    }


    const widget =
        createWeatherWidget();


    hero.appendChild(
        widget
    );


    void loadWeather(
        widget
    );
};