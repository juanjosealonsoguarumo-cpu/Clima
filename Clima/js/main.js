import { WeatherService } from './service.js';
import { UI } from './ui.js';

document.getElementById('search-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const city = document.getElementById('city-input').value.trim();

    if (!city) return;

    try {
        // Paso 1: Geocodificación
        const cityData = await WeatherService.getCoords(city);
        
        // Paso 2: Clima
        const weatherData = await WeatherService.getWeather(cityData.latitude, cityData.longitude);
        
        // Paso 3: Mostrar UI
        UI.renderWeather(cityData, weatherData);
        
    } catch (error) {
        UI.renderError(error.message);
    }
});