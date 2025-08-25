import React, { useEffect, useState } from "react";
import "./CurrentWeather.css";

const API_KEY = "1bea42f680559a484d1495037e662c18";
const allPakistaniCities = [
  "Lahore", "Karachi", "Islamabad", "Peshawar", "Quetta", "Multan",
  "Faisalabad", "Rawalpindi", "Sialkot", "Hyderabad", "Bahawalpur",
  "Sukkur", "Gujranwala", "Sargodha", "Abbottabad", "Mirpur", "Mardan"
];

const defaultCities = ["Lahore", "Karachi", "Islamabad", "Peshawar", "Quetta"];

const CurrentWeather = () => {
  const [weatherList, setWeatherList] = useState([]);
  const [search, setSearch] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);
   
  const searchWeather = () =>{
    const searchedWeather = weatherList.filter((weather)=>{
      return weather.name.toLowerCase() === search.toLocaleLowerCase();
    }); 
    setWeatherList(searchedWeather);
  }

  const fetchWeather = async (city) => {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    if (!res.ok) throw new Error(`Error fetching ${city}`);
    return await res.json();
  };

  const addCityWeather = async (city) => {
    if (weatherList.find((item) => item.name.toLowerCase() === city.toLowerCase())) return;

    try {
      const data = await fetchWeather(city);
      const updatedList = [data, ...weatherList];

      if (updatedList.length > 5) updatedList.pop();
      setWeatherList(updatedList);
    } catch (error) {
      console.error(error.message);
    }
  };

  useEffect(() => {
    const loadDefaultCities = async () => {
      const results = [];

      for (const city of defaultCities) {
        try {
          const data = await fetchWeather(city);
          results.push(data);
        } catch (err) {
          console.error(`Failed to load ${city}`);
        }
      }

      setWeatherList(results);
      setLoading(false);
    };

    loadDefaultCities();
  }, []);


  useEffect(() => {
    const delay = setTimeout(() => {
      if (search.trim()) {
        const match = allPakistaniCities.find(
          (c) => c.toLowerCase() === search.toLowerCase()
        );
        if (match) addCityWeather(match);
      }
    }, 800);
    return () => clearTimeout(delay);
  }, [search]);

 
  useEffect(() => {
    const matches = allPakistaniCities.filter(
      (city) =>
        city.toLowerCase().startsWith(search.toLowerCase()) &&
        !weatherList.some((w) => w.name.toLowerCase() === city.toLowerCase())
    );
    setSuggestions(search ? matches : []);
  }, [search, weatherList]);

  if (loading) return <p className="loading-text">Loading weather data...</p>;

  return (
    <>
      <div className="search-container">
        <input
          type="text"
          placeholder="Search Pakistani City..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="search-btn" onClick={searchWeather}>
          Search
        </button>
        {suggestions.length > 0 && (
          <div className="suggestions">
            {suggestions.map((city) => (
              <div
                key={city}
                onClick={() => {
                  addCityWeather(city);
                  setSearch("");
                  setSuggestions([]);
                }}
              >
                {city}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="weather-container">
        {weatherList.map((data) => (
          <div key={data.id} className="weather-card">
            <h2>{data.name}</h2>
            <p>{data.weather[0].description}</p>
            <p>Temp: {data.main.temp}°C</p>
            <p>Humidity: {data.main.humidity}%</p>
            <p>Wind: {data.wind.speed} m/s</p>
            <img
              src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
              alt="icon"
            />
          </div>
        ))}
      </div>
    </>
  );
};

export default CurrentWeather;
