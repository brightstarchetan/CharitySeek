import React from "react";
import { useParams, Link } from "react-router-dom";
import nonprofits from "../data/nonprofitsData";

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
    return <h2 className="text-center">Nonprofit not found</h2>;
  }

  const supportProgram = supportPrograms.find(
    (sp) => sp.associatedSupport === nonprofit.name
  );

  const volunteerProgram = volunteerPrograms.find(
    (vp) => vp.associatedVolunteer === nonprofit.name
  );

  return (
    <div className="container my-4">
      <div
        className="card mx-auto shadow-sm"
        style={{ maxWidth: "800px", borderRadius: "10px", background: "#f9f9f9" }}
      >
        <div className="card-body">
          <h1 className="card-title text-center text-dark">{nonprofit.name}</h1>
          <div className="text-center my-3">
            <img
              src={nonprofit.image}
              alt={nonprofit.name}
              className="img-fluid rounded"
              style={{ maxWidth: "400px" }}
            />
          </div>
          <p className="mb-3">
            <strong>Mission:</strong> {nonprofit.mission}
          </p>
          <p className="mb-3">
            <strong>Location:</strong> {nonprofit.location}
          </p>
          <p className="mb-3">
            <strong>Address:</strong> {nonprofit.address}
          </p>
          <p className="mb-3">
            <strong>Phone:</strong> {nonprofit.phone}
          </p>
          <p className="mb-3">
            <strong>Takes Donation:</strong> {nonprofit.donation}
          </p>
          <p className="mb-3">
            <strong>Focus Area:</strong> {nonprofit.focusArea}
          </p>
          <p className="mb-3">
            <strong>Website:</strong>{" "}
            <a
              href={nonprofit.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary text-decoration-none"
            >
              {nonprofit.website}
            </a>
          </p>

          <h3>Services Offered:</h3>
          <ul className="list-unstyled">
            {nonprofit.services.map((service, index) => (
              <li key={index}>{service}</li>
            ))}
          </ul>

          <h3>Upcoming Events:</h3>
          <ul className="list-unstyled">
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

          <p className="mb-3">
            <strong>Associated Support:</strong>{" "}
            {supportProgram ? (
              <Link
                to={`/support/${supportProgram.id}`}
                className="text-primary text-decoration-none"
              >
                {supportProgram.programName}
              </Link>
            ) : (
              "None"
            )}
          </p>
          <p>
            <strong>Associated Volunteering:</strong>{" "}
            {volunteerProgram ? (
              <Link
                to={`/volunteer/${volunteerProgram.id}`}
                className="text-primary text-decoration-none"
              >
                {volunteerProgram.volunteerName}
              </Link>
            ) : (
              "None"
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

export default NonProfitDetails;
