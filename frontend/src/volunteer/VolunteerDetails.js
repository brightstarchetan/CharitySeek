import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import VolunteerCard from "../components/VolunteerCard"; // Adjust the import path as needed
import NonprofitCard from "../components/NonprofitCard"; // Adjust the import path as needed

function VolunteerDetails() {
    const { id } = useParams();
    const [opportunity, setOpportunity] = useState(null);
    const [relatedNonprofits, setRelatedNonprofits] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch(`https://api.charityseek.me/api/volunteer/${id}`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch opportunity details");
                }
                return response.json();
            })
            .then((data) => {
                if (data["volunteer:"] && data["volunteer:"].length > 0) {
                    const item = data["volunteer:"][0];
                    const formattedOpportunity = {
                        id: item[0],
                        url: item[1],
                        name: item[2],
                        date: item[3],
                        time: item[4],
                        positionsRemaining: item[5],
                        ageLimit: item[6],
                        cause: item[7],
                        day: item[8],
                        dayNumber: item[9],
                        month: item[10],
                        year: item[11],
                        duration_minutes: item[18]
                            ? String(item[18])
                            : "Unknown", // Match the format in Volunteer.js
                        location: item[23],
                        image: item[24],
                    };
                    setOpportunity(formattedOpportunity);
                } else {
                    throw new Error("Opportunity data not found");
                }
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching volunteer opportunity:", error);
                setError(error.message);
                setLoading(false);
            });
    }, [id]);

    useEffect(() => {
        if (opportunity && opportunity.cause) {
            fetch(
                `https://api.charityseek.me/api/join-volunteer/?cause=${opportunity.cause}`
            )
                .then((response) => {
                    if (!response.ok) {
                        throw new Error(
                            "Failed to fetch related nonprofit opportunities"
                        );
                    }
                    return response.json();
                })
                .then((data) => {
                    if (
                        data["related_nonprofit:"] &&
                        Array.isArray(data["related_nonprofit:"])
                    ) {
                        const nonprofitsData = data["related_nonprofit:"].map(
                            (item) => ({
                                id: item[0],
                                name: item[2],
                                cause: item[item.length - 1], // Correctly map the cause
                                donationsEnabled: item[5],
                                city: item[8].split(",")[0],
                                state: item[8]
                                    .split(",")[1]
                                    .trim()
                                    .split(" ")[0],
                                nteeCode: item[9],
                                description: item[6],
                                imageUrl: item[12],
                                website: item[14],
                            })
                        );
                        setRelatedNonprofits(nonprofitsData);
                    } else {
                        throw new Error(
                            "No related nonprofit opportunities found"
                        );
                    }
                })
                .catch((error) => {
                    console.error(
                        "Error fetching related nonprofit opportunities:",
                        error
                    );
                    setError(error.message);
                });
        }
    }, [opportunity]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;
    if (!opportunity) return <p>No opportunity found</p>;

    return (
        <div className="container my-4" style={{ paddingTop: "70px" }}>
            <Link to="/volunteer" className="btn btn-secondary mb-3">
                &larr; Back to Opportunities
            </Link>

            <div
                className="card mx-auto shadow-sm"
                style={{
                    maxWidth: "800px",
                    borderRadius: "10px",
                    background: "#f9f9f9",
                }}
            >
                <div className="card-body">
                    <h2 className="card-title">{opportunity.name}</h2>
                    <div className="text-center my-3">
                        <img
                            src={opportunity.image}
                            alt={opportunity.name}
                            className="img-fluid rounded"
                            style={{ maxWidth: "400px" }}
                        />
                    </div>
                    <p>
                        <strong>Date:</strong> {opportunity.date}
                    </p>
                    <p>
                        <strong>Time:</strong> {opportunity.time}
                    </p>
                    {opportunity.duration_minutes === "Unknown" ? (
                        <p>
                            <strong>Duration:</strong> Unknown
                        </p>
                    ) : (
                        <p>
                            <strong>Duration:</strong>{" "}
                            {opportunity.duration_minutes} minutes
                        </p>
                    )}
                    <p>
                        <strong>Location:</strong> {opportunity.location}
                    </p>
                    {opportunity.cause && (
                        <p>
                            <strong>Cause:</strong> {opportunity.cause}
                        </p>
                    )}
                    {opportunity.ageLimit && (
                        <p>
                            <strong>Age Limit:</strong> {opportunity.ageLimit}
                        </p>
                    )}
                    <p>
                        <strong>Availability:</strong>{" "}
                        {opportunity.positionsRemaining}
                    </p>
                    <a
                        href={opportunity.url}
                        className="btn btn-primary"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Sign Up
                    </a>
                </div>
            </div>

            {/* Embedded Google Map */}
            <h2 className="text-center my-4">Location Map</h2>
            <div className="text-center mb-4">
                <iframe
                    title="Google Map"
                    width="100%"
                    height="400"
                    style={{ border: 0, borderRadius: "10px" }}
                    loading="lazy"
                    allowFullScreen
                    src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyCM95Mvzhchi1g7HvuPnGJmSpSP3rCzi3M&q=${encodeURIComponent(
                        opportunity.location
                    )}`}
                ></iframe>
            </div>

            <h2 className="text-center my-4">
                Related Nonprofit Opportunities
            </h2>
            <div className="row">
                {relatedNonprofits.map((nonprofit) => (
                    <div className="col-md-4 mb-4" key={nonprofit.id}>
                        <NonprofitCard nonprofit={nonprofit} />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default VolunteerDetails;
