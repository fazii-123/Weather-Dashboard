import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-container">
      <h2>About Weather Dashboard</h2>
      <p>
        The <strong>Weather Dashboard</strong> is a React-based web application that provides real-time and forecasted weather information for multiple cities in Pakistan.
      </p>
      <p>
        This app includes features such as:
      </p>
      <ul>
        <li>Current weather conditions</li>
        <li>5-day weather forecast</li>
        <li>Responsive design for all devices</li>
        <li>Temperature toggle between °C and °F</li>
        <li>City-wise weather carousel with arrow navigation</li>
      </ul>
      <p>
        Designed and developed by <strong>Faizan Ahmed</strong> using React.js and CSS
      </p>
    </div>
  );
};

export default About;
