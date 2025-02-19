import React from "react";
import "./VolunteerDetails.css";
import { useParams } from "react-router-dom";

const volunteerOpportunities = [
    {
        title: "Food Distribution Volunteer",
        description: "Help distribute food to families in need at our community center.",
        location: "East Austin",
        associatedNonprofit: "Central Texas Food Bank",
        website: "https://www.centraltexasfoodbank.org/get-involved/volunteer",
        dateTime: "Saturday, March 23rd, 9:00 AM - 12:00 PM",
        requirements: ["Comfortable lifting up to 25 lbs", "Able to stand for long periods"],
        id: 0,
    },
    {
        title: "Shelter Support Assistant",
        description: "Assist with organizing supplies and providing support to shelter residents.",
        location: "South Austin",
        associatedNonprofit: "Helping Hand Home",
        website: "https://helpinghandhome.org/volunteer/",
        dateTime: "Monday, March 25th, 2:00 PM - 5:00 PM",
        requirements: ["Background check required", "18+ years old"],
        id: 1,
    },
    {
        title: "Shelter Building Volunteer",
        description: "Join our team to help build and repair homes to make them accessible for those who can't afford one.",
        location: "North Austin",
        associatedNonprofit: "Austin Habitat for Humanity",
        website: "https://austinhabitat.org/get-involved/volunteer/",
        dateTime: "Sunday, March 31st, 10:00 AM - 1:00 PM",
        requirements: ["No prior experience required", "Comfortable with tools"],
        id: 2,
    },
];

const VolunteerDetails = () => {
    const { id } = useParams();
    const opportunity = volunteerOpportunities[id];

    if (!opportunity) {
        return <h2>Volunteer opportunity not found</h2>;
    }

    return (
        <div className="volunteer-details">
            <h1>{opportunity.title}</h1>
            <p><strong>Description:</strong> {opportunity.description}</p>
            <p><strong>Location:</strong> {opportunity.location}</p>
            <p><strong>Date & Time:</strong> {opportunity.dateTime}</p>
            <p><strong>Associated Nonprofit:</strong> {opportunity.associatedNonprofit}</p>
            <p>
                <strong>Website:</strong>{" "}
                <a href={opportunity.website} target="_blank" rel="noopener noreferrer">
                    {opportunity.website}
                </a>
            </p>
            <h3>Requirements:</h3>
            <ul>
                {opportunity.requirements.map((req, index) => (
                    <li key={index}>{req}</li>
                ))}
            </ul>
        </div>
    );
};

export default VolunteerDetails;
