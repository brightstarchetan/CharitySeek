import React, { useState } from "react";
import { Link } from "react-router-dom";
import volunteerOpportunities from "../data/volunteerOpportunitiesData";

function Volunteer() {
  // Define filterable attributes
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [selectedPhysicalDemand, setSelectedPhysicalDemand] = useState("All");
  const [selectedSkillRequired, setSelectedSkillRequired] = useState("All");
  const [selectedAgeRequirement, setSelectedAgeRequirement] = useState("All");
  const [selectedTime, setSelectedTime] = useState("All");

  // Filter function
  const filteredOpportunities = volunteerOpportunities.filter(
    (opportunity) =>
      (selectedLocation === "All" || opportunity.location === selectedLocation) &&
      (selectedPhysicalDemand === "All" || opportunity.physicalDemand === selectedPhysicalDemand) &&
      (selectedSkillRequired === "All" || opportunity.skillRequired === selectedSkillRequired) &&
      (selectedAgeRequirement === "All" || opportunity.ageRequirement === selectedAgeRequirement) &&
      (selectedTime === "All" || opportunity.time === selectedTime)
  );

  return (
    <div className="container my-4">
      <h1 className="text-center mb-4">Volunteer Opportunities</h1>

      {/* Filtering Section */}
      <div className="row mb-4">
        <div className="col-md-3">
          <label className="form-label">Filter by Location:</label>
          <select className="form-select" value={selectedLocation} onChange={(e) => setSelectedLocation(e.target.value)}>
            <option value="All">All</option>
            <option value="East Austin">East Austin</option>
            <option value="South Austin">South Austin</option>
            <option value="North Austin">North Austin</option>
          </select>
        </div>

        <div className="col-md-3">
          <label className="form-label">Filter by Physical Demand:</label>
          <select className="form-select" value={selectedPhysicalDemand} onChange={(e) => setSelectedPhysicalDemand(e.target.value)}>
            <option value="All">All</option>
            <option value="Low - Mostly sitting and light organizing">Low</option>
            <option value="Medium - Standing and lifting up to 25 lbs">Medium</option>
            <option value="High - Heavy lifting and construction work">High</option>
          </select>
        </div>

        <div className="col-md-3">
          <label className="form-label">Filter by Skill Requirement:</label>
          <select className="form-select" value={selectedSkillRequired} onChange={(e) => setSelectedSkillRequired(e.target.value)}>
            <option value="All">All</option>
            <option value="None">None</option>
            <option value="Background check required">Background check required</option>
            <option value="Comfortable using tools">Comfortable using tools</option>
          </select>
        </div>

        <div className="col-md-3">
          <label className="form-label">Filter by Age Requirement:</label>
          <select className="form-select" value={selectedAgeRequirement} onChange={(e) => setSelectedAgeRequirement(e.target.value)}>
            <option value="All">All</option>
            <option value="18+">18+</option>
            <option value="16+">16+</option>
            <option value="No Restriction">No Restriction</option>
          </select>
        </div>

        <div className="col-md-3 mt-3">
          <label className="form-label">Filter by Time:</label>
          <select className="form-select" value={selectedTime} onChange={(e) => setSelectedTime(e.target.value)}>
            <option value="All">All</option>
            <option value="Morning">Morning</option>
            <option value="Afternoon">Afternoon</option>
            <option value="Evening">Evening</option>
          </select>
        </div>
      </div>

      {/* Volunteer Opportunity Cards */}
      <div className="row">
        {filteredOpportunities.map((opportunity) => (
          <div className="col-md-4 mb-4" key={opportunity.id}>
            <Link to={`/volunteer/${opportunity.id}`} className="text-decoration-none">
              <div className="card shadow-sm h-100">
                <img src={opportunity.image} alt={opportunity.title} className="card-img-top img-fluid" style={{ height: "200px", objectFit: "cover" }} />
                <div className="card-body">
                  <h5 className="card-title text-primary">{opportunity.title}</h5>
                  <p className="card-text"><strong>Description:</strong> {opportunity.description}</p>
                  <p className="card-text"><strong>Location:</strong> {opportunity.location}</p>
                  <p className="card-text"><strong>Date:</strong> {opportunity.date}</p>
                  <p className="card-text"><strong>Physical Demand:</strong> {opportunity.physicalDemand}</p>
                  <p className="card-text"><strong>Skill Required:</strong> {opportunity.skillRequired}</p>
                  <p className="card-text"><strong>Age Requirement:</strong> {opportunity.ageRequirement}</p>
                  <p className="card-text"><strong>Time:</strong> {opportunity.time}</p>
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

export default Volunteer;
