import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function FoodBank() {
  const [foodBanks, setFoodBanks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedDistance, setSelectedDistance] = useState("All");
  const [selectedCity, setSelectedCity] = useState("All");
  const [selectedPage, setSelectedPage] = useState("All");
  const [selectedState, setSelectedState] = useState("All");
  const [selectedZip, setSelectedZip] = useState("All");

  useEffect(() => {
    fetch("http://localhost:5000/foodbanks") //Need to chnage this to the hosted API
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        return response.json();
      })
      .then((data) => {
        setFoodBanks(data); 
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message); // Handle errors
        setLoading(false);
      });
  }, []);

  const filteredFoodBanks = foodBanks.filter(
    (bank) =>
      (selectedDistance === "All" || parseFloat(bank.distance_from_UT) <= parseFloat(selectedDistance)) &&
      (selectedCity === "All" || bank.city === selectedCity) &&
      (selectedPage === "All" || bank.page === parseInt(selectedPage)) &&
      (selectedState === "All" || bank.state === selectedState) &&
      (selectedZip === "All" || bank.zip === selectedZip)
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="container my-4">
      <h1 className="text-center mb-4">Food Banks</h1>

      {/* Filtering Section */}
      <div className="row mb-4">
        <div className="col-md-2">
          <label className="form-label">Filter by Distance (Miles):</label>
          <select className="form-select" value={selectedDistance} onChange={(e) => setSelectedDistance(e.target.value)}>
            <option value="All">All</option>
            <option value="1">1 Mile</option>
            <option value="5">5 Miles</option>
            <option value="10">10 Miles</option>
            <option value="20">20 Miles</option>
          </select>
        </div>

        <div className="col-md-2">
          <label className="form-label">Filter by City:</label>
          <select className="form-select" value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)}>
            <option value="All">All</option>
            <option value="Austin">Austin</option>
            <option value="Round Rock">Round Rock</option>
            <option value="Pflugerville">Pflugerville</option>
            <option value="Del Valle">Del Valle</option>
          </select>
        </div>

        <div className="col-md-2">
          <label className="form-label">Filter by Page:</label>
          <select className="form-select" value={selectedPage} onChange={(e) => setSelectedPage(e.target.value)}>
            <option value="All">All</option>
            <option value="1">Page 1</option>
            <option value="2">Page 2</option>
            <option value="3">Page 3</option>
          </select>
        </div>

        <div className="col-md-2">
          <label className="form-label">Filter by State:</label>
          <select className="form-select" value={selectedState} onChange={(e) => setSelectedState(e.target.value)}>
            <option value="All">All</option>
            <option value="TX">TX</option>
            <option value="OK">OK</option>
            <option value="NM">NM</option>
          </select>
        </div>

        <div className="col-md-2">
          <label className="form-label">Filter by Zip:</label>
          <select className="form-select" value={selectedZip} onChange={(e) => setSelectedZip(e.target.value)}>
            <option value="All">All</option>
            <option value="78701">78701</option>
            <option value="78702">78702</option>
            <option value="78703">78703</option>
          </select>
        </div>
      </div>

      {/* Food Bank Cards */}
      <div className="row">
        {filteredFoodBanks.map((bank) => (
          <div className="col-md-4 mb-4" key={bank.title}>
            <Link to={`/foodbank/${bank.title.replace(/\s+/g, "-").toLowerCase()}`} className="text-decoration-none">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title text-primary">{bank.title}</h5>
                  <p><strong>Distance from UT:</strong> {bank.distance_from_UT}</p>
                  <p><strong>Street:</strong> {bank.street}</p>
                  <p><strong>City:</strong> {bank.city}</p>
                  <p><strong>State:</strong> {bank.state}</p>
                  <p><strong>Zip:</strong> {bank.zip}</p>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>

      {/* Static Text */}
      <p className="text-center mt-4">Total Results: {filteredFoodBanks.length}</p>
    </div>
  );
}

export default FoodBank;
