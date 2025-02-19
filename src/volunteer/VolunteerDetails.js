import React from "react";
import { useParams } from "react-router-dom";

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

const VolunteerDetails = () => {
    const { id } = useParams();
    const opportunity = volunteerOpportunities[id];

    return (
        <div>
            <h1>{opportunity.title}</h1>
        </div>
    );
};

export default VolunteerDetails;
