import React from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import {
    FaMapMarkerAlt,
    FaCity,
    FaMapPin,
    FaRuler,
    FaTag,
} from "react-icons/fa";

function FoodBankCard({ support }) {
    return (
        <div className="card shadow-sm mb-4">
            {/* Conditionally render the map if mapUrl exists */}
            {support.mapUrl && (
                <img
                    src={support.mapUrl}
                    alt={`Map of ${support.name}`}
                    className="card-img-top"
                    style={{ height: "200px", objectFit: "cover" }}
                />
            )}

            <div className="card-header bg-success text-white">
                {/* Wrap the title in a Link so it's clickable */}
                <Link
                    to={`/foodbank/${support.id}`}
                    className="text-white text-decoration-none"
                >
                    <h5
                        className="card-title mb-0"
                        style={{ minHeight: "5rem" }}
                    >
                        {support.name}
                    </h5>
                </Link>
            </div>

            <div className="card-body" style={{ minHeight: "15rem" }}>
                <p className="card-text">
                    <FaRuler className="me-2 text-primary" />
                    <strong>Distance From UT:</strong> {support.distance} Miles
                </p>
                <p className="card-text">
                    <FaCity className="me-2 text-info" />
                    <strong>City:</strong> {support.city}
                </p>
                <p className="card-text">
                    <FaMapMarkerAlt className="me-2 text-warning" />
                    <strong>State:</strong> {support.state}
                </p>
                <p className="card-text">
                    <FaMapPin className="me-2 text-danger" />
                    <strong>Zip:</strong> {support.zip}
                </p>
                <p className="card-text">
                    <FaTag className="me-2 text-secondary" />
                    <strong>Type:</strong> {support.foodbankType}
                </p>
            </div>

            <div className="card-footer text-center">
                {/* Keep the More Details button if desired */}
                <Link
                    to={`/foodbank/${support.id}`}
                    className="btn btn-success"
                >
                    More Details
                </Link>
            </div>
        </div>
    );
}

export default FoodBankCard;
