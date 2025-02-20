import React from "react";
import "./NonProfitDetails.css";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import nonprofits from "../data/nonprofitsData"; // Import the data


const supportPrograms = [
  {
    programName: "Home Delivery Program",
    associatedSupport: "Central Texas Food Bank",
    id: 0,
  },
  {
    programName: "Survivor Peer Support",
    associatedSupport: "Helping Hand Home",
    id: 1,
  },
  {
    programName: "Housing and Financial Counseling",
    associatedSupport: "Austin Habitat for Humanity",
    id: 2,
  },
];

const volunteerPrograms = [
  {
    volunteerName: "Food Distribution Volunteer",
    associatedVolunteer: "Central Texas Food Bank",
    id: 0,
  },
  {
    volunteerName: "Shelter Support Assistant",
    associatedVolunteer: "Helping Hand Home",
    id: 1,
  },
  {
    volunteerName: "Home Construction Volunteer",
    associatedVolunteer: "Austin Habitat for Humanity",
    id: 2,
  },
];

const NonProfitDetails = () => {
  const { id } = useParams();
  const nonprofit = nonprofits.find((np) => np.id === parseInt(id));

  if (!nonprofit) {
    return <h2>Nonprofit not found</h2>;
  }

  const supportProgram = supportPrograms.find(
    (sp) => sp.associatedSupport === nonprofit.name
  );

  const volunteerProgram = volunteerPrograms.find(
    (vp) => vp.associatedVolunteer === nonprofit.name
  );


  return (
    <div className="nonprofit-details">
      <h1>{nonprofit.name}</h1>
      <img
        src={nonprofit.image}
        alt={nonprofit.name}
        style={{ width: "100%", maxWidth: "400px", height: "auto", borderRadius: "10px" }}
      />
      <p><strong>Mission:</strong> {nonprofit.mission}</p>
      <p><strong>Location:</strong> {nonprofit.location}</p>
      <p><strong>Address:</strong> {nonprofit.address}</p>
      <p><strong>Phone:</strong> {nonprofit.phone}</p>
      <p><strong>Takes Donation:</strong> {nonprofit.donation}</p>
      <p><strong>Focus Area:</strong> {nonprofit.focusArea}</p>
      <p>
        <strong>Website:</strong>{" "}
        <a href={nonprofit.website} target="_blank" rel="noopener noreferrer">
          {nonprofit.website}
        </a>
      </p>

      <h3>Services Offered:</h3>
      <ul>
        {nonprofit.services.map((service, index) => (
          <li key={index}>{service}</li>
        ))}
      </ul>

      <h3>Upcoming Events:</h3>
      <ul>
        {nonprofit.events.length > 0 ? (
          nonprofit.events.map((event, index) => (
            <li key={index}>
              {event.name} - {event.date}
            </li>
          ))
        ) : (
          <li>No upcoming events</li>
        )}
      </ul>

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
};

export default NonProfitDetails;