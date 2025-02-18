import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";
import About from "./About.js";
import "./App.css";
import NonProfit from "./NonProfit";
import Volunteer from "./Volunteer";
import Support from "./Support";


function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/nonprofit" element={<NonProfit />} />
        <Route path="/volunteer" element={<Volunteer />} />
        <Route path="/Support" element={<Support/>} />
        
      </Routes>
    </Router>
  );
}

export default App;
