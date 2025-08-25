import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CurrentWeather from "./component/CurrentWeather";
import Forecast from "./component/Forecast";
import About from "./component/About";
import Footer from "./component/Footer";
import Header from "./component/Header";
import { ThemeProvider } from "./component/ThemeContext";
import "./App.css";

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="app-container">
          <Header />
          <Routes>
            <Route path="/" element={<CurrentWeather />} />
            <Route path="/forecast" element={<Forecast />} />
            <Route path="/about" element={<About />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
