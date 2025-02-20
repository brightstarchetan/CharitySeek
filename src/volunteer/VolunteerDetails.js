import React from "react";
import "./VolunteerDetails.css";
import { useParams } from "react-router-dom";
import volunteerOpportunities from "../data/volunteerOpportunitiesData"; // Import data

const VolunteerDetails = () => {
  const { id } = useParams();
  const opportunity = volunteerOpportunities.find((op) => op.id === parseInt(id));

  if (!opportunity) {
    return <h2>Volunteer opportunity not found</h2>;
  }

  return (
    <div className="volunteer-details">
      <h1>{opportunity.title}</h1>
      <img src={opportunity.image} alt={opportunity.title} className="volunteer-image" />
      <p><strong>Description:</strong> {opportunity.description}</p>
      <p><strong>Location:</strong> {opportunity.location}</p>
      <p><strong>Date:</strong> {opportunity.date}</p>
      <p><strong>Time:</strong> {opportunity.time}</p>
      <p><strong>Age Requirement:</strong> {opportunity.ageRequirement}</p>
      <p><strong>Physical Demand:</strong> {opportunity.physicalDemand}</p>
      <p><strong>Skill Required:</strong> {opportunity.skillRequired}</p>
      <p>
        <strong>Website:</strong>{" "}
        <a href={opportunity.website} target="_blank" rel="noopener noreferrer">
          {opportunity.website}
        </a>
      </p>
    </div>
  );
};

export default VolunteerDetails;
