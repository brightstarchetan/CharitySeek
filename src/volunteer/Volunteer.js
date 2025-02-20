import React, { useState } from "react";
import { Link } from "react-router-dom";
import volunteerOpportunities from "../data/volunteerOpportunitiesData"; // Import the data

function Volunteer() {
  // Filtering states
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [selectedPhysicalDemand, setSelectedPhysicalDemand] = useState("All");
  const [selectedSkillRequired, setSelectedSkillRequired] = useState("All");

  // Filter function
  const filteredOpportunities = volunteerOpportunities.filter(
    (opportunity) =>
      (selectedLocation === "All" || opportunity.location === selectedLocation) &&
      (selectedPhysicalDemand === "All" || opportunity.physicalDemand === selectedPhysicalDemand) &&
      (selectedSkillRequired === "All" || opportunity.skillRequired === selectedSkillRequired)
  );

  return (
    <div className="container my-4">
      <h1 className="text-center mb-4">Volunteer Opportunities</h1>

      {/* Filtering Options */}
      <div className="row mb-4">
        <div className="col-md-4">
          <label className="form-label">Filter by Location:</label>
          <select className="form-select" value={selectedLocation} onChange={(e) => setSelectedLocation(e.target.value)}>
            <option value="All">All</option>
            <option value="East Austin">East Austin</option>
            <option value="South Austin">South Austin</option>
            <option value="North Austin">North Austin</option>
          </select>
        </div>

        <div className="col-md-4">
          <label className="form-label">Filter by Physical Demand:</label>
          <select className="form-select" value={selectedPhysicalDemand} onChange={(e) => setSelectedPhysicalDemand(e.target.value)}>
            <option value="All">All</option>
            <option value="Low - Mostly sitting and light organizing">Low</option>
            <option value="Medium - Standing and lifting up to 25 lbs">Medium</option>
            <option value="High - Heavy lifting and construction work">High</option>
          </select>
        </div>

        <div className="col-md-4">
          <label className="form-label">Filter by Skill Requirement:</label>
          <select className="form-select" value={selectedSkillRequired} onChange={(e) => setSelectedSkillRequired(e.target.value)}>
            <option value="All">All</option>
            <option value="None">None</option>
            <option value="Background check required">Background check required</option>
            <option value="Comfortable using tools">Comfortable using tools</option>
          </select>
        </div>
      </div>

      {/* Volunteer Opportunity Cards */}
      <div className="row">
        {filteredOpportunities.map((opportunity) => (
          <div className="col-md-4 mb-4" key={opportunity.id}>
            <div className="card shadow-sm h-100">
              <Link to={`/volunteer/${opportunity.id}`} className="text-decoration-none">
                <img src={opportunity.image} alt={opportunity.title} className="card-img-top img-fluid" style={{ height: "200px", objectFit: "cover" }} />
              </Link>
              <div className="card-body">
                <Link to={`/volunteer/${opportunity.id}`} className="text-decoration-none">
                  <h5 className="card-title text-primary">{opportunity.title}</h5>
                </Link>
                <p className="card-text"><strong>Description:</strong> {opportunity.description}</p>
                <p className="card-text"><strong>Location:</strong> {opportunity.location}</p>
                <p className="card-text"><strong>Date:</strong> {opportunity.date}</p>
                <p className="card-text"><strong>Time:</strong> {opportunity.time}</p>
                <p className="card-text"><strong>Age Requirement:</strong> {opportunity.ageRequirement}</p>
                <p className="card-text"><strong>Physical Demand:</strong> {opportunity.physicalDemand}</p>
                <p className="card-text"><strong>Skill Required:</strong> {opportunity.skillRequired}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Volunteer;
