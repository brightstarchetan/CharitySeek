import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";
import About from "./About.js";
import "./App.css";
import NonProfit from "./nonprofits/NonProfit";
import Volunteer from "./volunteer/Volunteer";
import Support from "./support/Support";
import NonProfitDetails from "./nonprofits/NonProfitDetails.js";
import VolunteerDetails from "./volunteer/VolunteerDetails.js";
import SupportDetails from "./support/SupportDetails.js";
import "bootstrap/dist/css/bootstrap.min.css";


function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/nonprofit" element={<NonProfit />} />
        <Route path="/nonprofit/:id" element={<NonProfitDetails/>} />
        <Route path="/volunteer/*" element={<Volunteer />} />
        <Route path="/volunteer/:id" element={<VolunteerDetails/>} />
        <Route path="/Support/*" element={<Support/>} />
        <Route path="/support/:id" element={<SupportDetails/>} />
      </Routes>
    </Router>
  );
}

export default App;
