// src/App.js
import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";
import About from "./About";
import NonProfit from "./nonprofits/NonProfit";
import Volunteer from "./volunteer/Volunteer";
import FoodBank from "./support/FoodBank";
import NonProfitDetails from "./nonprofits/NonProfitDetails";
import VolunteerDetails from "./volunteer/VolunteerDetails";
import "bootstrap/dist/css/bootstrap.min.css";
import FoodBankDetails from "./support/FoodBankDetails";
import Search from "./search/Search"; // Import the new Search page
import Charts from "./charts/Charts";
import ProviderCharts from "./charts/ProviderCharts";

function App() {
    return (
        <Router>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/nonprofit" element={<NonProfit />} />
                <Route path="/nonprofit/:id" element={<NonProfitDetails />} />
                <Route path="/volunteer/*" element={<Volunteer />} />
                <Route path="/volunteer/:id" element={<VolunteerDetails />} />
                <Route path="/foodbank/*" element={<FoodBank />} />
                <Route path="/foodbank/:id" element={<FoodBankDetails />} />
                <Route path="/search" element={<Search />} />
                <Route path="/charts" element={<Charts />} />
                <Route path="/providercharts" element={<ProviderCharts />} />{" "}
                {/* Add the Search route */}
            </Routes>
        </Router>
    );
}

export default App;
