import React from "react";
import "./NonProfit.css";
import { Link } from "react-router-dom";

function NonProfit() {
  // Example data for 3 nonprofit organizations
  const nonprofits = [
    {
      name: "Central Texas Food Bank",
      mission: "Hunger",
      location: "East Austin",
      established: "1982",
      website: "https://www.centraltexasfoodbank.org",
      size: "medium",
      support: "place holder",
      volunteer: "place holder",
      id: 0,
    },
    {
      name: "Helping Hand Home",
      mission: "Shelter",
      location: "South Austin",
      established: "1893",
      website: "https://helpinghandhome.org",
      //Need to add more information to the placeholders
      volunteer: "place holder",
      size: "medium",
      id: 1,
    },
    {
      name: "Austin Habitat for Humanity",
      mission: "Shelter",
      location: "Austin",
      established: "1985",
      website: "https://austinhabitat.org/",
      //Need to add more information to the placeholders
      support: "place holder",
      volunteer: "place holder",
      size: "medium",
      id: 2,
    },
  ];

  return (
    <div className="nonprofit">
      <h1>Nonprofit Organizations</h1>

      <div className="grid-container">
        {nonprofits.map((org, index) => (
          <div className="card" key={index}>
            <Link to={`/nonprofit/${org.id}`}>
              <h2>{org.name}</h2>
            </Link>


            <p>
              <strong>Mission:</strong> {org.mission}
            </p>
            <p>
              <strong>Location:</strong> {org.location}
            </p>
            <p>
              <strong>Website:</strong>{" "}
              <a href={org.website} target="_blank" rel="noopener noreferrer">
                {org.website}
              </a>
            </p>
            <p>
              <strong>Associated Support:</strong>{" "}
              {NonProfit.support}
            </p>
            <p>
              <strong>Associated Volunteering:</strong>{" "}
              {NonProfit.volunteer}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NonProfit;
