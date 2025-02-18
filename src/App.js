import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";
import About from "./About.js";
import "./App.css";
import NonProfit from "./NonProfit";
import Volunteer from "./Volunteer";


function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/nonprofit" element={<NonProfit />} />
        <Route path="/volunteer" element={<Volunteer />} />
        
      </Routes>
    </Router>
  );
}

export default App;
