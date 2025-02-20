import React from "react";
import { useParams, Link } from "react-router-dom";
import supportPrograms from "../data/supportProgramsData";
import nonprofits from "../data/nonprofitsData";
import volunteerOpportunities from "../data/volunteerOpportunitiesData";

const SupportDetails = () => {
  const { id } = useParams();
  const supportProgram = supportPrograms.find((sp) => sp.id === parseInt(id));

  if (!supportProgram) {
    return <h2 className="text-center">Support Program not found</h2>;
  }

  const associatedNonprofit = nonprofits.find((np) => np.id === parseInt(id));
  const associatedVolunteer = volunteerOpportunities.find((vo) => vo.id === parseInt(id));

  return (
    <div className="container my-4">
      <div className="card mx-auto shadow-sm p-4" style={{ maxWidth: "800px", borderRadius: "10px", background: "#f9f9f9" }}>
        <div className="card-body">
          <h1 className="card-title text-center text-dark">{supportProgram.programName}</h1>
          <div className="text-center my-3">
            <img src={supportProgram.image} alt={supportProgram.programName} className="img-fluid rounded" style={{ maxWidth: "400px" }} />
          </div>
          <p className="mb-2"><strong>Description:</strong> {supportProgram.description}</p>
          <p className="mb-2"><strong>Type:</strong> {supportProgram.type}</p>
          <p className="mb-2"><strong>Eligibility:</strong> {supportProgram.eligibility}</p>
          <p className="mb-2"><strong>Delivery Method:</strong> {supportProgram.deliveryMethod}</p>
          <p className="mb-2"><strong>Language Support:</strong> {supportProgram.languageSupport.join(", ")}</p>
          <p className="mb-3"><strong>Intensity Level:</strong> {supportProgram.intensityLevel}</p>

          <div className="mt-3">
            <p><strong>Associated Nonprofit:</strong>{" "}
              {associatedNonprofit ? (
                <Link to={`/nonprofit/${associatedNonprofit.id}`} className="text-primary text-decoration-none">
                  {associatedNonprofit.name}
                </Link>
              ) : "None"}
            </p>
            <p><strong>Associated Volunteering:</strong>{" "}
              {associatedVolunteer ? (
                <Link to={`/volunteer/${associatedVolunteer.id}`} className="text-primary text-decoration-none">
                  {associatedVolunteer.title}
                </Link>
              ) : "None"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportDetails;
