import React from "react";
import { useParams, Link } from "react-router-dom";
import volunteerOpportunities from "../data/volunteerOpportunitiesData";
import nonprofits from "../data/nonprofitsData";
import supportPrograms from "../data/supportProgramsData";

const VolunteerDetails = () => {
  const { id } = useParams();
  const opportunity = volunteerOpportunities.find((op) => op.id === parseInt(id));

  if (!opportunity) {
    return <h2 className="text-center text-danger">Volunteer opportunity not found</h2>;
  }

  const associatedNonprofit = nonprofits.find((np) => np.id === parseInt(id));
  const associatedSupport = supportPrograms.find((sp) => sp.id === parseInt(id));

  return (
    <div className="container my-4">
      <div className="card mx-auto shadow-lg" style={{ maxWidth: "800px", borderRadius: "10px", background: "#f9f9f9" }}>
        <div className="card-body">
          <h1 className="card-title text-center text-dark">{opportunity.title}</h1>
          <div className="text-center my-3">
            <img src={opportunity.image} alt={opportunity.title} className="img-fluid rounded" style={{ maxWidth: "400px" }} />
          </div>
          <p className="mb-3"><strong>Description:</strong> {opportunity.description}</p>
          <p className="mb-3"><strong>Location:</strong> {opportunity.location}</p>
          <p className="mb-3"><strong>Date:</strong> {opportunity.date}</p>
          <p className="mb-3"><strong>Time:</strong> {opportunity.time}</p>
          <p className="mb-3"><strong>Age Requirement:</strong> {opportunity.ageRequirement}</p>
          <p className="mb-3"><strong>Physical Demand:</strong> {opportunity.physicalDemand}</p>
          <p className="mb-3"><strong>Skill Required:</strong> {opportunity.skillRequired}</p>

          <p className="mb-3"><strong>Associated Nonprofit:</strong>{" "}
            {associatedNonprofit ? (
              <Link to={`/nonprofit/${associatedNonprofit.id}`} className="text-primary text-decoration-none">
                {associatedNonprofit.name}
              </Link>
            ) : "None"}
          </p>

          <p className="mb-3"><strong>Associated Support Program:</strong>{" "}
            {associatedSupport ? (
              <Link to={`/support/${associatedSupport.id}`} className="text-primary text-decoration-none">
                {associatedSupport.programName}
              </Link>
            ) : "None"}
          </p>

          <p>
            <strong>Website:</strong>{" "}
            <a href={opportunity.website} target="_blank" rel="noopener noreferrer" className="text-primary text-decoration-none">
              {opportunity.website}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default VolunteerDetails;
