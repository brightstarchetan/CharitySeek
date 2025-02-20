import React, { useState } from "react";
import "./Support.css";
import { Link } from "react-router-dom";
import supportPrograms from "../data/supportProgramsData"; // Import the data

function SupportProgram() {
  // State for filtering
  const [selectedDelivery, setSelectedDelivery] = useState("All");
  const [selectedIntensity, setSelectedIntensity] = useState("All");

  // Filter support programs based on selected values
  const filteredPrograms = supportPrograms.filter(
    (program) =>
      (selectedDelivery === "All" || program.deliveryMethod === selectedDelivery) &&
      (selectedIntensity === "All" || program.intensityLevel === selectedIntensity)
  );

  return (
    <div className="support-program">
      <h1>Support Programs</h1>

      {/* Dropdowns for filtering */}
      <label>Filter by Delivery Method:</label>
      <select value={selectedDelivery} onChange={(e) => setSelectedDelivery(e.target.value)}>
        <option value="All">All</option>
        <option value="In-Person">In-Person</option>
        <option value="Online">Online</option>
        <option value="Home Delivery">Home Delivery</option>
      </select>

      <label>Filter by Intensity Level:</label>
      <select value={selectedIntensity} onChange={(e) => setSelectedIntensity(e.target.value)}>
        <option value="All">All</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <div className="grid-container">
        {filteredPrograms.map((program) => (
          <div className="card" key={program.id}>
            <Link to={`/support/${program.id}`} className="card-title">
              <h2>{program.programName}</h2>
            </Link>
            <img src={program.image} alt={program.programName} className="program-image" />
            <p><strong>Description:</strong> {program.description}</p>
            <p><strong>Type:</strong> {program.type}</p>
            <p><strong>Eligibility:</strong> {program.eligibility}</p>
            <p><strong>Delivery Method:</strong> {program.deliveryMethod}</p>
            <p><strong>Language Support:</strong> {program.languageSupport.join(", ")}</p>
            <p><strong>Intensity Level:</strong> {program.intensityLevel}</p>

            <p>
              <strong>Associated Nonprofit:</strong>{" "}
              {program.nonprofitId !== null ? (
                <Link to={`/nonprofit/${program.nonprofitId}`}>
                  {program.associatedNonprofit}
                </Link>
              ) : (
                program.associatedNonprofit
              )}
            </p>
            <p>
              <strong>Associated Volunteering:</strong>{" "}
              {program.volunteerId !== null ? (
                <Link to={`/volunteer/${program.volunteerId}`}>
                  {program.volunteer}
                </Link>
              ) : (
                program.volunteer
              )}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SupportProgram;
