import React, { useState } from "react";
import { Link } from "react-router-dom";
import nonprofits from "../data/nonprofitsData";

function NonProfit() {
  const [selectedFocusArea, setSelectedFocusArea] = useState("All");

  const handleFilterChange = (event) => {
    setSelectedFocusArea(event.target.value);
  };

  const filteredNonprofits = nonprofits.filter(
    (org) => selectedFocusArea === "All" || org.focusArea === selectedFocusArea
  );

  return (
    <div className="container my-4">
      <h1 className="text-center mb-4">Nonprofit Organizations</h1>
      <div className="mb-4">
        <label className="form-label">Filter by Focus Area:</label>
        <select
          className="form-control"
          value={selectedFocusArea}
          onChange={handleFilterChange}
        >
          <option value="All">All</option>
          <option value="Hunger Relief & Food Security">
            Hunger Relief & Food Security
          </option>
          <option value="Child Welfare & Trauma Recovery">
            Child Welfare & Trauma Recovery
          </option>
          <option value="Affordable Housing & Community Development">
            Affordable Housing & Community Development
          </option>
        </select>
      </div>

      <div className="row">
        {filteredNonprofits.map((org) => (
          <div className="col-sm-6 col-md-4 mb-4" key={org.id}>
            <Link
              to={`/nonprofit/${org.id}`}
              className="text-decoration-none"
              style={{ textDecoration: "none" }}
            >
              <div className="card h-100 shadow-sm" style={{ backgroundColor: "#f9f9f9", borderRadius: "8px", cursor: "pointer" }}>
                <img
                  src={org.image}
                  alt={`${org.name} logo`}
                  className="card-img-top img-fluid"
                  style={{
                    maxHeight: "150px",
                    objectFit: "contain",
                    backgroundColor: "#f9f9f9",
                    borderRadius: "8px",
                    marginBottom: "12px",
                  }}
                />
                <div className="card-body">
                  <h5 className="card-title text-primary">{org.name}</h5>
                  <p className="card-text"><strong>Mission:</strong> {org.mission}</p>
                  <p className="card-text"><strong>Location:</strong> {org.location}</p>
                  <p className="card-text"><strong>Focus Area:</strong> {org.focusArea}</p>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NonProfit;
