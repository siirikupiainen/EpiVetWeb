/*
    WEATHER API

    Hakee Kauklahden nykyisen sään
    Open-Meteo Forecast API:sta.
*/


export interface CurrentWeather {
    temperature_2m: number;
    apparent_temperature: number;
    weather_code: number;
    wind_speed_10m: number;
}


interface WeatherResponse {
    current: CurrentWeather;
}


/*
    Kauklahden koordinaatit.

    Säädata on alueellista mallidataa,
    joten tarkkaa rakennuksen koordinaattia ei tarvita.
*/

const KAUKLAHTI_LATITUDE =
    60.1927;

const KAUKLAHTI_LONGITUDE =
    24.6004;


export const getCurrentWeather =
    async (): Promise<CurrentWeather> => {
        const url =
            "https://api.open-meteo.com/v1/forecast" +
            `?latitude=${KAUKLAHTI_LATITUDE}` +
            `&longitude=${KAUKLAHTI_LONGITUDE}` +
            "&current=" +
            "temperature_2m," +
            "apparent_temperature," +
            "weather_code," +
            "wind_speed_10m" +
            "&temperature_unit=celsius" +
            "&wind_speed_unit=ms" +
            "&timezone=Europe%2FHelsinki";


        const response =
            await fetch(url);


        if (!response.ok) {
            throw new Error(
                "Säätietojen hakeminen epäonnistui."
            );
        }


        const data =
            await response.json() as WeatherResponse;


        if (!data.current) {
            throw new Error(
                "API ei palauttanut nykyisiä säätietoja."
            );
        }


        return data.current;
    };