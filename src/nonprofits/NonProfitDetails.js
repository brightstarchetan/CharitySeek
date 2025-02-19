import React from "react";
import "./NonProfitDetails.css";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";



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





const nonprofits = [
  {
    name: "Central Texas Food Bank",
    image: "/media/centralTexasFoodBank_nonprofit_image.png",
    mission: "To nourish hungry people and lead the community in the fight against hunger.",
    location: "East Austin",
    address: "6500 Metropolis Drive, Austin, TX 78744",
    phone: "(512) 282-2111",
    website: "https://www.centraltexasfoodbank.org",
    services: [
      "Food distribution",
      "SNAP assistance",
      "Nutrition education",
      "Culinary training program"
    ],
    events: [
      { name: "Moveable Festival 2025", date: "Feb 22, 2025" },
      { name: "Austin CROP Hunger Walk", date: "Mar 02, 2025" }
    ],
    donation: "Yes",
    id: 0
  },
  {
    name: "Helping Hand Home",
    image: "/media/HelpingHand_nonprofit_image.png",
    mission: "To bring hope and healing to children and families through therapeutic care.",
    location: "South Austin",
    address: "3804 Avenue B, Austin, TX 78751",
    phone: "(512) 459-3353",
    website: "https://helpinghandhome.org",
    services: [
      "Emergency shelter",
      "Foster care & adoption services",
      "Therapeutic treatment",
      "Family support programs"
    ],
    events: [
      { name: "Giving Tuesday – Give Hope & Healing", date: "Dec 3, 2025" }
    ],
    donation: "Yes",
    id: 1
  },
  {
    name: "Austin Habitat for Humanity",
    image: "/media/HabitatHumanity_nonprofit_image.png",
    mission: "Bringing people together to build homes, communities, and hope.",
    location: "Austin",
    address: "500 W Ben White Blvd, Austin, TX 78704",
    phone: "(512) 472-8788",
    website: "https://austinhabitat.org/",
    services: [
      "Affordable homeownership",
      "Home repairs",
      "Financial counseling",
      "Volunteer opportunities"
    ],
    events: [
      { name: "40th Anniversary Bash", date: "May 3, 2025" }
    ],
    donation: "No",
    id: 2
  }
];


const NonProfitDetails = () => {
  const { id } = useParams();
  const nonprofit = nonprofits[id];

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