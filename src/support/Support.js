import React, { useState } from "react";
import { Link } from "react-router-dom";
import supportPrograms from "../data/supportProgramsData";

function SupportProgram() {
  const [selectedDelivery, setSelectedDelivery] = useState("All");
  const [selectedIntensity, setSelectedIntensity] = useState("All");

  const filteredPrograms = supportPrograms.filter(
    (program) =>
      (selectedDelivery === "All" || program.deliveryMethod === selectedDelivery) &&
      (selectedIntensity === "All" || program.intensityLevel === selectedIntensity)
  );

  return (
    <div className="container my-4">
      <h1 className="text-center mb-4">Support Programs</h1>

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

      <div className="row">
        {filteredPrograms.map((program) => (
          <div className="col-md-4 mb-4" key={program.id}>
            <Link to={`/support/${program.id}`} className="text-decoration-none">
              <div className="card h-100 shadow-sm">
                <img
                  src={program.image}
                  alt={program.programName}
                  className="card-img-top img-fluid"
                  style={{ height: "250px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="card-title text-primary">{program.programName}</h5>
                  <p className="card-text"><strong>Description:</strong> {program.description}</p>
                  <p className="card-text"><strong>Delivery Method:</strong> {program.deliveryMethod}</p>
                  <p className="card-text"><strong>Intensity Level:</strong> {program.intensityLevel}</p>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SupportProgram;
