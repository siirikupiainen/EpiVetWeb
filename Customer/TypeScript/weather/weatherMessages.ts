/*
    WEATHER MESSAGES

    Muuntaa Open-Meteon WMO-sääkoodin
    käyttäjälle ymmärrettäväksi tekstiksi,
    sääsymboliksi ja lyhyeksi ulkoiluvinkiksi.
*/


export const getWeatherDescription = (
    weatherCode: number
): string => {
    if (weatherCode === 0) {
        return "Selkeää";
    }


    if (
        weatherCode === 1 ||
        weatherCode === 2
    ) {
        return "Puolipilvistä";
    }


    if (weatherCode === 3) {
        return "Pilvistä";
    }


    if (
        weatherCode === 45 ||
        weatherCode === 48
    ) {
        return "Sumuista";
    }


    if (
        weatherCode >= 51 &&
        weatherCode <= 57
    ) {
        return "Tihkusadetta";
    }


    if (
        weatherCode >= 61 &&
        weatherCode <= 67
    ) {
        return "Sadetta";
    }


    if (
        weatherCode >= 71 &&
        weatherCode <= 77
    ) {
        return "Lumisadetta";
    }


    if (
        weatherCode >= 80 &&
        weatherCode <= 82
    ) {
        return "Sadekuuroja";
    }


    if (
        weatherCode >= 85 &&
        weatherCode <= 86
    ) {
        return "Lumikuuroja";
    }


    if (
        weatherCode >= 95 &&
        weatherCode <= 99
    ) {
        return "Ukkosta";
    }


    return "Säätieto saatavilla";
};


export const getWeatherIcon = (
    weatherCode: number
): string => {
    if (weatherCode === 0) {
        return "☀";
    }


    if (
        weatherCode === 1 ||
        weatherCode === 2
    ) {
        return "⛅";
    }


    if (weatherCode === 3) {
        return "☁";
    }


    if (
        weatherCode === 45 ||
        weatherCode === 48
    ) {
        return "≋";
    }


    if (
        weatherCode >= 51 &&
        weatherCode <= 67
    ) {
        return "🌧";
    }


    if (
        weatherCode >= 71 &&
        weatherCode <= 86
    ) {
        return "❄";
    }


    if (
        weatherCode >= 95 &&
        weatherCode <= 99
    ) {
        return "⛈";
    }


    return "☁";
};


export const getWeatherTip = (
    weatherCode: number
): string => {
    if (
        weatherCode >= 0 &&
        weatherCode <= 2
    ) {
        return "Täydellinen sää ulkoiluttaa koiraasi!";
    }


    if (weatherCode === 3) {
        return "Hyvä sää pienelle ulkoilulenkille!";
    }


    if (
        weatherCode === 45 ||
        weatherCode === 48
    ) {
        return "Muista näkyvyys ulkoillessa!";
    }


    if (
        weatherCode >= 51 &&
        weatherCode <= 82
    ) {
        return "Sadetakki voi olla tänään tarpeen";
    }


    if (
        weatherCode >= 71 &&
        weatherCode <= 86
    ) {
        return "Tassut lämpimiksi talvisäähän!";
    }


    if (
        weatherCode >= 95 &&
        weatherCode <= 99
    ) {
        return "Ukkosella on parempi pysyä sisällä";
    }


    return "Tarkista sää ennen ulkoilua";
};