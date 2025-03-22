import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {
    FaRuler,
    FaCity,
    FaMapMarkerAlt,
    FaMapPin,
    FaTag,
} from "react-icons/fa";
import { Link } from "react-router-dom";

function AboutCard({ member, memberStats}) {
    return (
        <div className="card shadow-sm mb-4">

            {/* member image*/ }
            <img
                src={member.photo}
                alt={member.name}
                className="img-fluid rounded-circle mx-auto d-block"
                style={{ width: "150px", height: "150px", objectFit: "cover" }}
            />

            {/* member name */}
            <div className="card-header bg-success text-white text-center">
                <h5 className="card-title mb-0" style={{ minHeight: "2rem" }}>
                {member.name}
                </h5>
            </div>

            <div className="card-body" style={{ minHeight: "15rem" }}>
                <p className="card-text">
                    <FaRuler className="me-2 text-primary" />
                    <strong>Bio:</strong> {member.bio} 
                </p>
                <p className="card-text">
                    <FaCity className="me-2 text-info" />
                    <strong>Responsibilities:</strong> {member.responsibilities}
                </p>
                <p className="card-text">
                    <FaMapMarkerAlt className="me-2 text-warning" />
                    <strong>Commits:</strong> {memberStats[member.name]?.commits || "loading"}
                </p>
                <p className="card-text">
                    <FaMapPin className="me-2 text-danger" />
                    <strong>Closed Issues:</strong> {memberStats[member.name]?.issues || "loading"}
                </p>
                <p className="card-text">
                    <FaTag className="me-2 text-secondary" />
                    <strong>Unit Tests:</strong> {memberStats[member.name]?.unitTests || "loading"}
                </p>
            </div>
            
        </div>
    );
}

export default AboutCard;
