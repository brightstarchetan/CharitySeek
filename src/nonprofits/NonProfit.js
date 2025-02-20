import React, { useState } from "react";
import "./NonProfit.css";
import { Link } from "react-router-dom";
import nonprofits from "../data/nonprofitsData"; // Import the data

function NonProfit() {
  const [selectedFocusArea, setSelectedFocusArea] = useState("All");

  const handleFilterChange = (event) => {
    setSelectedFocusArea(event.target.value);
  };


  const filteredNonprofits = nonprofits.filter(
    (org) => selectedFocusArea === "All" || org.focusArea === selectedFocusArea
  );

  return (
    <div className="nonprofit">
      <h1>Nonprofit Organizations</h1>

      {/* Dropdown for filtering */}
      <label>Filter by Focus Area:</label>
      <select value={selectedFocusArea} onChange={handleFilterChange}>
        <option value="All">All</option>
        <option value="Hunger Relief & Food Security">Hunger Relief & Food Security</option>
        <option value="Child Welfare & Trauma Recovery">Child Welfare & Trauma Recovery</option>
        <option value="Affordable Housing & Community Development">Affordable Housing & Community Development</option>
      </select>

      <div className="grid-container">
        {filteredNonprofits.map((org) => (
          <div className="card" key={org.id}>
            <Link to={`/nonprofit/${org.id}`}>
              <h2>{org.name}</h2>
            </Link>

            <img className="org-image" src={org.image} alt={`${org.name} logo`} />

            <p><strong>Mission:</strong> {org.mission}</p>
            <p><strong>Location:</strong> {org.location}</p>
            <p><strong>Address:</strong> {org.address}</p> {}
            <p><strong>Phone:</strong> {org.phone}</p> {}
            <p><strong>Takes Donations:</strong> {org.donation}</p>
            <p><strong>Focus Area:</strong> {org.focusArea}</p>

            <h3>Services Offered:</h3>
            <ul>
              {org.services.map((service, index) => (
                <li key={index}>{service}</li>
              ))}
            </ul>

            <h3>Upcoming Events:</h3>
            <ul>
              {org.events.length > 0 ? (
                org.events.map((event, index) => (
                  <li key={index}>{event.name} - {event.date}</li>
                ))
              ) : (
                <li>No upcoming events</li>
              )}
            </ul>

          </div>
        ))}
      </div>
    </div>
  );
}

export default NonProfit;
