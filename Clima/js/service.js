export const WeatherService = {
    // 1. Obtener coordenadas de la ciudad
    async getCoords(cityName) {
        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1&language=es&format=json`;
        const response = await fetch(url);
        if (!response.ok) throw new Error("Error en el servidor de geocodificación");
        const data = await response.json();
        
        if (!data.results) throw new Error("Ciudad no encontrada");
        return data.results[0];
    },

    // 2. Obtener clima por coordenadas
    async getWeather(lat, lon) {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=auto`;
        const response = await fetch(url);
        if (!response.ok) throw new Error("Error al obtener el clima");
        return await response.json();
    }
};