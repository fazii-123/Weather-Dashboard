import React, { useState } from 'react';
import './Forecast.css';

const forecastData = [
  { date: "2025-07-25", temperature: 33, description: "Sunny", icon: "01d" },
  { date: "2025-07-26", temperature: 25, description: "Cloudy", icon: "13d" },
  { date: "2025-07-27", temperature: 21, description: "Rainy", icon: "10d" },
  { date: "2025-07-28", temperature: 31, description:"Partly Cloudy", icon: "02d" },
  { date: "2025-07-29", temperature:-10, description: "Snow", icon: "13d" },
  { date: "2025-07-30", temperature: 15, description: "Smoke", icon: "50d" },
  { date: "2025-07-31", temperature: 17, description: "clear sky", icon: "01n" },
];

const Forecast = () => {
  const [query, setQuery] = useState("");

  
  const filteredData = forecastData.filter(day =>
    day.date.includes(query.trim())
  );

  return (
    <section className="forecast">
      <h2>Weekly Forecast</h2>

      <div className="forecast-search">
        <input
          type="text"
          placeholder="Search by date(e.g 0000-00-00)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="forecast-grid">
        {filteredData.map((day, index) => (
          <div key={index} className="forecast-day">
            <img
              src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
              alt={day.description}
              className="forecast-icon"
            />
            <p className="forecast-date"><b>{day.date}</b></p>
            <p className="forecast-temp">Temp: {day.temperature}°C</p>
            <p className="forecast-desc">{day.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Forecast;
