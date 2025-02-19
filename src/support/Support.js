import React from "react";
import "./Support.css";
import { Link } from "react-router-dom";

function SupportProgram() {
  const supportPrograms = [
    {
      id: 0,
      programName: "Home Delivery Program",
      description:
        "Provides families and individuals access to essential food supplies and delivers them to their door",
      type: "Food Assistance",
      eligibility:
        "Reside in Bastrop, Hays, Travis or Williamson Counties and be at or below 200% of the Federal Poverty Level",
      associatedNonprofit: "Central Texas Food Bank",
      nonprofitId: 0,
      volunteer: "Food Distribution Volunteer",
      volunteerId: 0,
      website: "https://www.centraltexasfoodbank.org/home-delivery-program",
      image:
        "https://www.centraltexasfoodbank.org/sites/default/files/styles/news_hero_full/public/home%20delivery-web.jpg?itok=os1R0CPg",
    },
    {
      id: 1,
      programName: "Survivor Peer Support",
      description:
        "Support for survivors of violence and abuse to heal and build community networks.",
      type: "Peer Support Group",
      eligibility: "Helps survivors of Human Trafficking in the Austin area.",
      associatedNonprofit: "SAFE Alliance",
      nonprofitId: null, // You can set up SAFE Alliance later
      volunteer: "Support Group Assistant",
      volunteerId: null,
      website:
        "https://www.safeaustin.org/our-services/face-to-face-support/survivor-peer-support/",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSW-pzwRybeRZx7G7d0U_BD6YG3Fk5XsTx1aw&s",
    },
    {
      id: 2,
      programName: "Housing and Financial Counseling",
      description:
        "One-on-one financial counseling for families to achieve housing stability.",
      type: "Financial Assistance",
      eligibility: "Open to residents of Austin",
      associatedNonprofit: "Austin Habitat for Humanity",
      nonprofitId: 2,
      volunteer: "Shelter Building Volunteer",
      volunteerId: 2, // You can set up this volunteer opportunity later
      website: "https://austinhabitat.org/programs/housing-counseling/",
      image:
        "https://austinhabitat.org/wp-content/uploads/workshopflyerupdatewebsite-1-768x596.png",
    },
  ];

  return (
    <div className="support-program">
      <h1>Support Programs</h1>

      <div className="grid-container">
        {supportPrograms.map((program) => (
          <div className="card" key={program.id}>
            <Link to={`/support/${program.id}`} className="card-title">
              <h2>{program.programName}</h2>
            </Link>
            <img
              src={program.image}
              alt={program.programName}
              className="program-image"
            />
            <p>
              <strong>Description:</strong> {program.description}
            </p>
            <p>
              <strong>Type:</strong> {program.type}
            </p>
            <p>
              <strong>Eligibility:</strong> {program.eligibility}
            </p>
            <p>
              <strong>Associated Nonprofit:</strong>{" "}
              {program.nonprofitId !== null ? (
                <Link to={`/nonprofit/${program.nonprofitId}`}>
                  {program.associatedNonprofit}
                </Link>
              ) : (
                program.associatedNonprofit
              )}
            </p>
            <p>
              <strong>Associated Volunteering:</strong>{" "}
              {program.volunteerId !== null ? (
                <Link to={`/volunteer/${program.volunteerId}`}>
                  {program.volunteer}
                </Link>
              ) : (
                program.volunteer
              )}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SupportProgram;
