/*
    WEATHER COMPONENT

    Hakee Kauklahden nykyisen sään Open-Meteo API:sta
    ja näyttää säätiedot etusivun hero-kuvan päällä.
*/
import { getCurrentWeather } from "./weatherApi.js";
import { createWeatherWidget, showWeather, showWeatherError } from "./weatherUI.js";
const loadWeather = async (widget) => {
    try {
        const weather = await getCurrentWeather();
        showWeather(widget, weather);
    }
    catch (error) {
        console.error("Weather API error:", error);
        showWeatherError(widget);
    }
};
export const renderWeather = () => {
    const hero = document.querySelector(".hero");
    if (!hero) {
        return;
    }
    const widget = createWeatherWidget();
    hero.appendChild(widget);
    void loadWeather(widget);
};
