import React, { useState } from "react";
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
    <div className="container my-4">
      <h1 className="text-center mb-4">Support Programs</h1>

      {/* Filtering options */}
      <div className="row mb-4">
        <div className="col-md-6">
          <label className="form-label">Filter by Delivery Method:</label>
          <select
            className="form-select"
            value={selectedDelivery}
            onChange={(e) => setSelectedDelivery(e.target.value)}
          >
            <option value="All">All</option>
            <option value="In-Person">In-Person</option>
            <option value="Online">Online</option>
            <option value="Home Delivery">Home Delivery</option>
          </select>
        </div>

        <div className="col-md-6">
          <label className="form-label">Filter by Intensity Level:</label>
          <select
            className="form-select"
            value={selectedIntensity}
            onChange={(e) => setSelectedIntensity(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
      </div>

      {/* Program cards */}
      <div className="row">
        {filteredPrograms.map((program) => (
          <div className="col-md-4 mb-4" key={program.id}>
            <div className="card h-100 shadow-sm">
              <Link to={`/support/${program.id}`} className="text-decoration-none">
                <img
                  src={program.image}
                  alt={program.programName}
                  className="card-img-top img-fluid"
                  style={{ height: "250px", objectFit: "cover" }}
                />
              </Link>
              <div className="card-body">
                <Link to={`/support/${program.id}`} className="text-decoration-none">
                  <h5 className="card-title text-primary">{program.programName}</h5>
                </Link>
                <p className="card-text"><strong>Description:</strong> {program.description}</p>
                <p className="card-text"><strong>Type:</strong> {program.type}</p>
                <p className="card-text"><strong>Eligibility:</strong> {program.eligibility}</p>
                <p className="card-text"><strong>Delivery Method:</strong> {program.deliveryMethod}</p>
                <p className="card-text"><strong>Language Support:</strong> {program.languageSupport.join(", ")}</p>
                <p className="card-text"><strong>Intensity Level:</strong> {program.intensityLevel}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SupportProgram;
