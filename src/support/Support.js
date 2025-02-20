import React, { useState } from "react";
import { Link } from "react-router-dom";
import supportPrograms from "../data/supportProgramsData";

function SupportProgram() {
  // Define filterable attributes
  const [selectedDelivery, setSelectedDelivery] = useState("All");
  const [selectedIntensity, setSelectedIntensity] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedEligibility, setSelectedEligibility] = useState("All");
  const [selectedLanguage, setSelectedLanguage] = useState("All");

  // Filter function
  const filteredPrograms = supportPrograms.filter(
    (program) =>
      (selectedDelivery === "All" || program.deliveryMethod === selectedDelivery) &&
      (selectedIntensity === "All" || program.intensityLevel === selectedIntensity) &&
      (selectedType === "All" || program.type === selectedType) &&
      (selectedEligibility === "All" || program.eligibility === selectedEligibility) &&
      (selectedLanguage === "All" || program.languageSupport.includes(selectedLanguage))
  );

  return (
    <div className="container my-4">
      <h1 className="text-center mb-4">Support Programs</h1>

      {/* Filtering Section */}
      <div className="row mb-4">
        <div className="col-md-3">
          <label className="form-label">Filter by Delivery Method:</label>
          <select className="form-select" value={selectedDelivery} onChange={(e) => setSelectedDelivery(e.target.value)}>
            <option value="All">All</option>
            <option value="In-Person">In-Person</option>
            <option value="Online">Online</option>
          </select>
        </div>

        <div className="col-md-3">
          <label className="form-label">Filter by Intensity:</label>
          <select className="form-select" value={selectedIntensity} onChange={(e) => setSelectedIntensity(e.target.value)}>
            <option value="All">All</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
      </div>

      {/* Support Program Cards */}
      <div className="row">
        {filteredPrograms.map((program) => (
          <div className="col-md-4 mb-4" key={program.id}>
            <Link to={`/support/${program.id}`} className="text-decoration-none">
              <div className="card h-100 shadow-sm">
                <img
                  src={program.image}
                  alt={program.programName}
                  className="card-img-top img-fluid"
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="card-title text-primary">{program.programName}</h5>
                  <p><strong>Description:</strong> {program.description}</p>
                  <p><strong>Delivery Method:</strong> {program.deliveryMethod}</p>
                  <p><strong>Intensity Level:</strong> {program.intensityLevel}</p>
                  <p><strong>Type:</strong> {program.type}</p>
                  <p><strong>Eligibility:</strong> {program.eligibility}</p>
                  <p><strong>Languages Supported:</strong> {program.languageSupport.join(", ")}</p>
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

export default SupportProgram;
