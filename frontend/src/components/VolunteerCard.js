import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {
    FaUsers,
    FaHourglassHalf,
    FaCalendarDay,
    FaChild,
    FaHandsHelping,
} from "react-icons/fa";
import { Link } from "react-router-dom";

function VolunteerCard({ volunteer }) {
    return (
        <div className="card shadow-sm mb-4">
            <div className="card-header bg-primary text-white">
                <Link
                    to={`/volunteer/${volunteer.id}`}
                    className="text-white text-decoration-none"
                >
                    <h5
                        className="card-title mb-0"
                        style={{ minHeight: "5rem" }}
                    >
                        {volunteer.name}
                    </h5>
                </Link>
            </div>
            <div className="card-body" style={{ minHeight: "15rem" }}>
                {[
                    {
                        icon: <FaUsers className="me-2 text-success" />,
                        label: "Positions Remaining:",
                        value: volunteer.positions || "No spots remaining - Waitlist only",
                    },
                    {
                        icon: <FaChild className="me-2 text-warning" />,
                        label: "Age Limit:",
                        value: volunteer.age_limit || "Not Specified",
                    },
                    {
                        icon: <FaHourglassHalf className="me-2 text-info" />,
                        label: "Duration:",
                        value: volunteer.duration_minutes === "Unknown" 
                            ? "Unknown"
                            : `${volunteer.duration_minutes} minutes`,
                    },
                    {
                        icon: <FaCalendarDay className="me-2 text-danger" />,
                        label: "Date:",
                        value: volunteer.date,
                    },
                    {
                        icon: (
                            <FaHandsHelping className="me-2 text-secondary" />
                        ),
                        label: "Cause:",
                        value: volunteer.cause,
                    },
                ].map((item, index) => (
                    <div key={index} className="d-flex align-items-center mb-2">
                        {item.icon}
                        <p className="mb-0 flex-grow-1 text-wrap">
                            <strong>{item.label}</strong> {item.value}
                        </p>
                    </div>
                ))}
            </div>
            <div className="card-footer text-center">
                <a
                    href={volunteer.url}
                    className="btn btn-primary"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Sign Up
                </a>
            </div>
        </div>
    );
}

export default VolunteerCard;
