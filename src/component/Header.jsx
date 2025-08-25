import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "./ThemeContext";
import "./Header.css";

const Header = () => {
  const [time, setTime] = useState(new Date());
  const [greeting, setGreeting] = useState("");
  const { theme, toggleTheme } = useContext(ThemeContext);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setTime(now);
      const hour = now.getHours();
      setGreeting(
        hour < 12
          ? <b>"Good Morning"</b> 
          : hour < 18
          ? "Good Afternoon"
          : "Good Evening"
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const weatherIconUrl = "https://openweathermap.org/img/wn/01d@2x.png";

  return (
    <header className={`header ${theme}`}>
      <div className="header-container">
        <h1 className="logo">Weather Dashboard</h1>
        <nav className="nav-links">
          <Link to="/" className="nav-link">
            Home
          </Link>
          <Link to="/forecast" className="nav-link">
            Forecast
          </Link>
          <Link to="/about" className="nav-link">
            About
          </Link>
        </nav>
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>
      </div>

      <div className="greeting-section">
        <p className="greeting-text">
          {greeting}    {time.toLocaleTimeString()}.
        </p>
        <img src={weatherIconUrl} alt="Weather Icon" className="weather-icon" />
      </div>
    </header>
  );
};

export default Header;
