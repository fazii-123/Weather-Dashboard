import React from 'react';
import './Footer.css';
const Footer = () => {
  return (
    <footer className="footer">
      <button className="toggle-btn">°C / °F</button>
      <button className="refresh-btn"> Refresh</button>
      <p>&copy; 2025 Weather Dashboard. All rights reserved.</p>
      <p>Designed by Faizan Ahmed</p>
    </footer>
  );
};
export default Footer;