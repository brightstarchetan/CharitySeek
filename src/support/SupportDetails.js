import React from "react";
import "./SupportDetails.css";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import supportPrograms from "../data/supportProgramsData"; // Import support data
import nonprofits from "../data/nonprofitsData"; // Import nonprofit data
import volunteerOpportunities from "../data/volunteerOpportunitiesData"; // Import volunteer data

const SupportDetails = () => {
    const { id } = useParams();
    const supportProgram = supportPrograms.find((sp) => sp.id === parseInt(id));

    if (!supportProgram) {
        return <h2>Support Program not found</h2>;
    }

    // Find the associated nonprofit
    const associatedNonprofit = nonprofits.find((np) => np.name === supportProgram.associatedNonprofit);

    // Find associated volunteering opportunities
    const associatedVolunteer = volunteerOpportunities.find((vo) => vo.support === supportProgram.programName);

    return (
        <div className="support-details">
            <h1>{supportProgram.programName}</h1>
            <img src={supportProgram.image} alt={supportProgram.programName} className="program-image" />

            <p><strong>Description:</strong> {supportProgram.description}</p>
            <p><strong>Type:</strong> {supportProgram.type}</p>
            <p><strong>Eligibility:</strong> {supportProgram.eligibility}</p>
            <p><strong>Delivery Method:</strong> {supportProgram.deliveryMethod}</p>
            <p><strong>Language Support:</strong> {supportProgram.languageSupport.join(", ")}</p>
            <p><strong>Intensity Level:</strong> {supportProgram.intensityLevel}</p>

            <p>
                <strong>Associated Nonprofit:</strong>{" "}
                {associatedNonprofit ? (
                    <Link to={`/nonprofit/${associatedNonprofit.id}`}>
                        {associatedNonprofit.name}
                    </Link>
                ) : (
                    "None"
                )}
            </p>

            <p>
                <strong>Associated Volunteering:</strong>{" "}
                {associatedVolunteer ? (
                    <Link to={`/volunteer/${associatedVolunteer.id}`}>
                        {associatedVolunteer.title}
                    </Link>
                ) : (
                    "None"
                )}
            </p>
        </div>
    );
};

export default SupportDetails;
