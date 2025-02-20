import React from "react";
import "./SupportDetails.css";
import { useParams } from "react-router-dom";
import supportPrograms from "../data/supportProgramsData"; // Import the data

const SupportDetails = () => {
    const { id } = useParams();
    const supportProgram = supportPrograms[id];

    if (!supportProgram) {
        return <h2>Support Program not found</h2>;
    }

    return (
        <div className="support-details">
            <h1>{supportProgram.programName}</h1>
            <p>
                <strong>Description:</strong> {supportProgram.description}
            </p>
            <p><strong>Type:</strong> {supportProgram.type}</p>
            <p><strong>Eligibility:</strong> {supportProgram.eligibility}</p>
            <p><strong>Delivery Method:</strong> {supportProgram.deliveryMethod}</p>
            <p><strong>Language Support:</strong> {supportProgram.languageSupport.join(", ")}</p>
            <p><strong>Intensity Level:</strong> {supportProgram.intensityLevel}</p> {}

            <p>
                <strong>Associated Nonprofit:</strong> {supportProgram.associatedNonprofit}
            </p>
            <p>
                <strong>Website:</strong>{" "}
                <a href={supportProgram.website} target="_blank" rel="noopener noreferrer">
                    {supportProgram.website}
                </a>
            </p>
        </div>
    );
};

export default SupportDetails;
