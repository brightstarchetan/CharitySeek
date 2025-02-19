import React from "react";
import "./Volunteer.css";
import { Link } from "react-router-dom";

function Volunteer() {
  const volunteerOpportunities = [
    {
      title: "Food Distribution Volunteer",
      description: "Help distribute food to families in need at our community center.",
      location: "East Austin",
      dateTime: "Saturday, March 23rd, 9:00 AM - 12:00 PM",
      website: "https://www.centraltexasfoodbank.org/get-involved/volunteer",
      nonprofit: "Central Texas Food Bank",
      support: "Home Delivery Program",
      image: "https://www.centraltexasfoodbank.org/sites/default/files/styles/basic_page_hero/public/2020-06/volunteers-in-kitchen.jpg?itok=8SHCiV45",
      id: 0,
    },
    {
      title: "Shelter Support Assistant",
      description: "Assist with organizing supplies and providing support to shelter residents.",
      location: "South Austin",
      dateTime: "Monday, March 25th, 2:00 PM - 5:00 PM",
      website: "https://helpinghandhome.org/volunteer/",
      nonprofit: "Helping Hand Home",
      support: "Emergency Shelter Program",
      image: "https://helpinghandhome.org/app/uploads/2020/09/kid_and_horse.jpg",
      id: 1,
    },
    {
      title: "Shelter Building Volunteer",
      description: "Join our team to help build and repair homes to make them accessible for those who can't afford one.",
      location: "North Austin",
      dateTime: "Sunday, March 31st, 10:00 AM - 1:00 PM",
      website: "https://austinhabitat.org/get-involved/volunteer/",
      nonprofit: "Austin Habitat for Humanity",
      support: "Housing and Financial Counseling",
      image: "https://austinhabitat.org/wp-content/uploads/HYP-build-pic-1000x750.jpg",
      id: 2,
    },
  ];

  return (
    <div className="volunteer">
      <h1>Volunteer Opportunities</h1>

      <div className="grid-container">
        {volunteerOpportunities.map((opportunity) => (
          <div className="card" key={opportunity.id}>
            <Link to={`/volunteer/${opportunity.id}`}>
              <h2>{opportunity.title}</h2>
            </Link>
            <img
              src={opportunity.image}
              alt={opportunity.title}
              className="volunteer-image"
            />
            <p>
              <strong>Description:</strong> {opportunity.description}
            </p>
            <p>
              <strong>Location:</strong> {opportunity.location}
            </p>
            <p>
              <strong>Date & Time:</strong> {opportunity.dateTime}
            </p>
            <p>
              <strong>Associated Nonprofit:</strong> {opportunity.nonprofit}
            </p>
            <p>
              <strong>Associated Support:</strong> {opportunity.support}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Volunteer;
