import React from "react";
import "./NonProfit.css";
import { Link } from "react-router-dom";

const supportPrograms = [
  {
    programName: "Home Delivery Program",
    associatedNonprofit: "Central Texas Food Bank",
    id: 0,
  },
  {
    programName: "Survivor Peer Support",
    associatedNonprofit: "SAFE Alliance",
    id: 1,
  },
  {
    programName: "Housing and Financial Counseling",
    associatedNonprofit: "Austin Habitat for Humanity",
    id: 2,
  },
];

const volunteerPrograms = [
  {
    volunteerName: "Food Distribution Volunteer",
    associatedNonprofit: "Central Texas Food Bank",
    id: 0,
  },
  {
    volunteerName: "Shelter Support Assistant",
    associatedNonprofit: "Helping Hand Home",
    id: 1,
  },
  {
    volunteerName: "Home Construction Volunteer",
    associatedNonprofit: "Austin Habitat for Humanity",
    id: 2,
  },
];

function NonProfit() {
  const nonprofits = [
    {
      name: "Central Texas Food Bank",
      mission: "Hunger",
      location: "East Austin",
      established: "1982",
      website: "https://www.centraltexasfoodbank.org",
      size: "Medium",
      support: "Home Delivery Program",
      volunteer: "Food Distribution Volunteer",
      image: "https://cdn.alwayson.ai/public-storage/images/7e114e4c-3f88-4cd3-91bf-788c523bcf17/69227b39-3d8e-41d7-a666-3d6d66c6c37e-icon.jpg",
      donation: "Yes",
      id: 0,
    },
    {
      name: "Helping Hand Home",
      mission: "Shelter",
      location: "South Austin",
      established: "1893",
      website: "https://helpinghandhome.org",
      size: "Medium",
      support: "Survivor Peer Support", // No associated support program
      volunteer: "Shelter Support Assistant",
      image: "https://helpinghandhome.org/app/uploads/2024/02/header-logo.png",
      donation: "Yes",
      id: 1,
    },
    {
      name: "Austin Habitat for Humanity",
      mission: "Shelter",
      location: "Austin",
      established: "1985",
      website: "https://austinhabitat.org/",
      size: "Medium",
      support: "Housing and Financial Counseling",
      volunteer: "Home Construction Volunteer",
      image: "https://content.energage.com/company-images/SE89147/SE89147_logo_orig.png",
      donation: "No",
      id: 2,
    },
  ];

  return (
    <div className="nonprofit">
      <h1>Nonprofit Organizations</h1>

      <div className="grid-container">
        {nonprofits.map((org) => {
          // Find the support program for this nonprofit
          const supportProgram = supportPrograms.find(
            (sp) => sp.programName === org.support
          );

          // Find the volunteer program for this nonprofit
          const volunteerProgram = volunteerPrograms.find(
            (vp) => vp.volunteerName === org.volunteer // Corrected property
          );

          return (
            <div className="card" key={org.id}>
              <Link to={`/nonprofit/${org.id}`}>
                <h2>{org.name}</h2>
              </Link>

              <img className="org-image" src={org.image} alt={`${org.name} logo`} />

              <p>
                <strong>Mission:</strong> {org.mission}
              </p>
              <p>
                <strong>Location:</strong> {org.location}
              </p>
              <p>
                <strong>Established:</strong> {org.established}
              </p>
              <p>
                <strong>Size:</strong> {org.size}
              </p>
              <p>
                <strong>Takes Donations:</strong> {org.donation}
              </p>
              <p>
                <strong>Website:</strong>{" "}
                <a href={org.website} target="_blank" rel="noopener noreferrer">
                  {org.website}
                </a>
              </p>
              <p>
                <strong>Associated Support:</strong>{" "}
                {supportProgram ? (
                  <Link to={`/support/${supportProgram.id}`}>
                    {supportProgram.programName}
                  </Link>
                ) : (
                  "None"
                )}
              </p>
              <p>
                <strong>Associated Volunteering:</strong>{" "}
                {volunteerProgram ? (
                  <Link to={`/volunteer/${volunteerProgram.id}`}>
                    {volunteerProgram.volunteerName}
                  </Link>
                ) : (
                  "None"
                )}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default NonProfit;
