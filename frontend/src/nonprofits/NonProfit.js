import React, { useState } from "react";
import { Link } from "react-router-dom";
import nonprofits from "../data/nonprofitsData";

function NonProfit() {
  // Define filterable attributes
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [selectedFocusArea, setSelectedFocusArea] = useState("All");
  const [selectedDonation, setSelectedDonation] = useState("All");
  const [selectedServices, setSelectedServices] = useState("All");
  const [selectedEvents, setSelectedEvents] = useState("All");

  // Filter function
  const filteredNonprofits = nonprofits.filter(
    (org) =>
      (selectedLocation === "All" || org.location === selectedLocation) &&
      (selectedFocusArea === "All" || org.focusArea === selectedFocusArea) &&
      (selectedDonation === "All" || org.donation === selectedDonation) &&
      (selectedServices === "All" || org.services.includes(selectedServices)) &&
      (selectedEvents === "All" || (org.events.length > 0 && selectedEvents === "Has Events"))
  );

  return (
    <div className="container my-4">
      <h1 className="text-center mb-4">Nonprofit Organizations</h1>

      {/* Filtering Section */}
      <div className="row mb-4">
        <div className="col-md-2">
          <label className="form-label">Filter by Location:</label>
          <select className="form-select" value={selectedLocation} onChange={(e) => setSelectedLocation(e.target.value)}>
            <option value="All">All</option>
            <option value="Austin">Austin</option>
            <option value="Round Rock">Round Rock</option>
          </select>
        </div>

        <div className="col-md-2">
          <label className="form-label">Filter by Focus Area:</label>
          <select className="form-select" value={selectedFocusArea} onChange={(e) => setSelectedFocusArea(e.target.value)}>
            <option value="All">All</option>
            <option value="Food Security">Food Security</option>
            <option value="Education">Education</option>
          </select>
        </div>

        <div className="col-md-2">
          <label className="form-label">Filter by Donation Support:</label>
          <select className="form-select" value={selectedDonation} onChange={(e) => setSelectedDonation(e.target.value)}>
            <option value="All">All</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </div>

        <div className="col-md-2">
          <label className="form-label">Filter by Services Offered:</label>
          <select className="form-select" value={selectedServices} onChange={(e) => setSelectedServices(e.target.value)}>
            <option value="All">All</option>
            <option value="Food Assistance">Food Assistance</option>
            <option value="Shelter">Shelter</option>
            <option value="Education Support">Education Support</option>
          </select>
        </div>

        <div className="col-md-2">
          <label className="form-label">Filter by Events:</label>
          <select className="form-select" value={selectedEvents} onChange={(e) => setSelectedEvents(e.target.value)}>
            <option value="All">All</option>
            <option value="Has Events">Has Events</option>
          </select>
        </div>
      </div>

      {/* Nonprofit Cards */}
      <div className="row">
        {filteredNonprofits.map((org) => (
          <div className="col-md-4 mb-4" key={org.id}>
            <Link to={`/nonprofit/${org.id}`} className="text-decoration-none">
              <div className="card h-100 shadow-sm">
                <img
                  src={org.image}
                  alt={org.name}
                  className="card-img-top img-fluid"
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="card-title text-primary">{org.name}</h5>
                  <p><strong>Mission:</strong> {org.mission}</p>
                  <p><strong>Location:</strong> {org.location}</p>
                  <p><strong>Focus Area:</strong> {org.focusArea}</p>
                  <p><strong>Donation Support:</strong> {org.donation}</p>
                  <p><strong>Services Offered:</strong> {org.services.join(", ")}</p>
                  <p><strong>Upcoming Events:</strong> {org.events.length > 0 ? "Yes" : "No"}</p>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>

      {/* Static Text */}
      <p className="text-center mt-4">3 instances</p>
    </div>
  );
}

export default NonProfit;
