export const UI = {
    renderWeather(cityData, weatherData) {
        const container = document.getElementById('weather-result');
        const { temperature, windspeed, weathercode, time } = weatherData.current_weather;
        
        container.innerHTML = `
            <div class="card">
                <h2>${cityData.name}, ${cityData.country}</h2>
                <div class="temp">${temperature}°C</div>
                <p><strong>Estado:</strong> ${this.getWeatherDesc(weathercode)}</p>
                <div class="details-grid">
                    <div><strong>Viento:</strong> ${windspeed} km/h</div>
                    <div><strong>Hora medición:</strong> ${time.split('T')[1]}</div>
                </div>
            </div>
        `;
    },

    renderError(message) {
        const container = document.getElementById('weather-result');
        container.innerHTML = `<p class="error-msg">❌ ${message}</p>`;
    },

    getWeatherDesc(code) {
        const codes = { 0: "Despejado", 1: "Principalmente despejado", 3: "Nublado", 45: "Niebla", 61: "Lluvia ligera" };
        return codes[code] || "Clima variado (Código " + code + ")";
    }
};
  
 