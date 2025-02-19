import React from "react";
import "./Volunteer.css";
import { Link } from "react-router-dom";

function Volunteer() {
    const volunteerOpportunities = [
        {
            title: "Food Distribution Volunteer",
            description:
                "Help distribute food to families in need at our community center.",
            location: "East Austin",
            associatedNonprofit: "Central Texas Food Bank",
            website:
                "https://www.centraltexasfoodbank.org/get-involved/volunteer",
            id: 0,
        },
        {
            title: "Shelter Support Assistant",
            description:
                "Assist with organizing supplies and providing support to shelter residents.",
            location: "South Austin",
            associatedNonprofit: "Helping Hand Home",
            website: "https://helpinghandhome.org/volunteer/",
            id: 1,
        },
        {
            title: "Shelter Building Volunteer",
            description:
                "Join our team to help build and repair homes to make them for those that can't afford one",
            location: "North Austin",
            associatedNonprofit: "Austin Habitat for Humanity",
            website: "https://austinhabitat.org/get-involved/volunteer/",
            id: 2,
        },
    ];

    return (
        <div className="volunteer">
            <h1>Volunteer Opportunities</h1>

            <div className="grid-container">
                {volunteerOpportunities.map((opportunity, index) => (
                    <div className="card" key={index}>
                        <Link to={`/volunteer/${opportunity.id}`}>
                            <h2>{opportunity.title}</h2>
                        </Link>

                        <p>
                            <strong>Description:</strong>{" "}
                            {opportunity.description}
                        </p>
                        <p>
                            <strong>Location:</strong> {opportunity.location}
                        </p>
                        <p>
                            <strong>Date & Time:</strong> {opportunity.dateTime}
                        </p>
                        <p>
                            <strong>Associated Nonprofit:</strong>{" "}
                            {opportunity.associatedNonprofit}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Volunteer;
