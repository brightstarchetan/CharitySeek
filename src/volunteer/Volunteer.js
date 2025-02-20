import React, { useState } from "react";
import "./Volunteer.css";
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
    <div className="volunteer">
      <h1>Volunteer Opportunities</h1>

      {/* Dropdown Filters */}
      <label>Filter by Location:</label>
      <select value={selectedLocation} onChange={(e) => setSelectedLocation(e.target.value)}>
        <option value="All">All</option>
        <option value="East Austin">East Austin</option>
        <option value="South Austin">South Austin</option>
        <option value="North Austin">North Austin</option>
      </select>

      <label>Filter by Physical Demand:</label>
      <select value={selectedPhysicalDemand} onChange={(e) => setSelectedPhysicalDemand(e.target.value)}>
        <option value="All">All</option>
        <option value="Low - Mostly sitting and light organizing">Low</option>
        <option value="Medium - Standing and lifting up to 25 lbs">Medium</option>
        <option value="High - Heavy lifting and construction work">High</option>
      </select>

      <label>Filter by Skill Requirement:</label>
      <select value={selectedSkillRequired} onChange={(e) => setSelectedSkillRequired(e.target.value)}>
        <option value="All">All</option>
        <option value="None">None</option>
        <option value="Background check required">Background check required</option>
        <option value="Comfortable using tools">Comfortable using tools</option>
      </select>

      <div className="grid-container">
        {filteredOpportunities.map((opportunity) => (
          <div className="card" key={opportunity.id}>
            <Link to={`/volunteer/${opportunity.id}`}>
              <h2>{opportunity.title}</h2>
            </Link>
            <img src={opportunity.image} alt={opportunity.title} className="volunteer-image" />
            <p><strong>Description:</strong> {opportunity.description}</p>
            <p><strong>Location:</strong> {opportunity.location}</p>
            <p><strong>Date:</strong> {opportunity.date}</p>
            <p><strong>Time:</strong> {opportunity.time}</p>
            <p><strong>Age Requirement:</strong> {opportunity.ageRequirement}</p>
            <p><strong>Physical Demand:</strong> {opportunity.physicalDemand}</p>
            <p><strong>Skill Required:</strong> {opportunity.skillRequired}</p>
            <p>
              <strong>Associated Nonprofit:</strong>{" "}
              {opportunity.nonprofitId !== null ? (
                <Link to={`/nonprofit/${opportunity.nonprofitId}`}>
                  {opportunity.nonprofit}
                </Link>
              ) : (
                opportunity.nonprofit
              )}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Volunteer;
