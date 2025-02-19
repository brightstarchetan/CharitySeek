import React from "react";
import "./SupportDetails.css";
import { useParams } from "react-router-dom";

const supportPrograms = [
    {
        programName: "Home Delivery Program",
        description:
            "Provides families and individuals access to essential food supplies and delivers them to their door.",
        type: "Food Assistance",
        eligibility:
            "Reside in Bastrop, Hays, Travis or Williamson Counties and be at or below 200% of the Federal Poverty Level.",
        associatedNonprofit: "Central Texas Food Bank",
        website: "https://www.centraltexasfoodbank.org/home-delivery-program",
        id: 0,
    },
    {
        programName: "Survivor Peer Support",
        description:
            "With other survivors of violence and abuse, we explore different healing modalities, share life experiences, grow confidence, and learn about community resources while building supportive networks.",
        type: "Peer Support Group",
        eligibility: "Helps survivors of Human Trafficking in the Austin area.",
        associatedNonprofit: "SAFE Alliance",
        website:
            "https://www.safeaustin.org/our-services/face-to-face-support/survivor-peer-support/",
        id: 1,
    },
    {
        programName: "Housing and Financial Counseling",
        description:
            "One-on-one meetings with families to assess their financial situation and develop plans for their unique financial needs.",
        type: "Financial Assistance",
        eligibility: "Open to residents of Austin.",
        associatedNonprofit: "Austin Habitat for Humanity",
        website: "https://austinhabitat.org/programs/housing-counseling/",
        id: 2,
    },
];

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
            <p>
                <strong>Type:</strong> {supportProgram.type}
            </p>
            <p>
                <strong>Eligibility:</strong> {supportProgram.eligibility}
            </p>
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
