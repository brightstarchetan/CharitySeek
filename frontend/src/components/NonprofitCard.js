import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {
    FaHeart,
    FaCity,
    FaMapMarkerAlt,
    FaDonate,
    FaCodeBranch,
} from "react-icons/fa";
import { Link } from "react-router-dom";

function NonprofitCard({ nonprofit }) {
    return (
        <div className="card shadow-sm mb-4">
            <div className="card-header bg-warning text-white">
                <Link
                    to={`/nonprofit/${nonprofit.id}`}
                    className="text-white text-decoration-none"
                >
                    <h5
                        className="card-title mb-0"
                        style={{ minHeight: "5rem" }}
                    >
                        {nonprofit.name}
                    </h5>
                </Link>
            </div>
            <div className="card-body" style={{ minHeight: "15rem" }}>
                <p className="card-text">
                    <FaHeart className="me-2 text-danger" />
                    <strong>Cause:</strong> {nonprofit.cause}
                </p>
                <p className="card-text">
                    <FaDonate className="me-2 text-success" />
                    <strong>Donations Enabled:</strong>{" "}
                    {nonprofit.donationsEnabled ? "Yes" : "No"}
                </p>
                <p className="card-text">
                    <FaCity className="me-2 text-info" />
                    <strong>City:</strong> {nonprofit.city}
                </p>
                <p className="card-text">
                    <FaMapMarkerAlt className="me-2 text-warning" />
                    <strong>State:</strong> {nonprofit.state}
                </p>
                <p className="card-text">
                    <FaCodeBranch className="me-2 text-secondary" />
                    <strong>NTEE Code:</strong> {nonprofit.nteeCode}{" "}
                    <small className="text-muted">
                        (Classifies the nonprofit’s primary focus area per the National Taxonomy of Exempt Entities)
                    </small>
                </p>
            </div>
            <div className="card-footer text-center">
                <a
                    href={nonprofit.website}
                    className="btn btn-primary"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    More Details
                </a>
            </div>
        </div>
    );
}

export default NonprofitCard;
