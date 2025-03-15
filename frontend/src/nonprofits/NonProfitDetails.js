import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

function NonProfitDetails() {
    const { id } = useParams();
    const [nonprofit, setNonprofit] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch(`https://api.charityseek.me/api/nonprofits/${id}`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch nonprofit details");
                }
                return response.json();
            })
            .then((data) => {
                if (data["nonprofits:"] && data["nonprofits:"].length > 0) {
                    const item = data["nonprofits:"][0];
                    const formattedNonprofit = {
                        id: item[0],
                        name: item[2],
                        ein: item[4],
                        donationsEnabled: item[5],
                        mission: item[6],
                        description: item[7],
                        location: item[8],
                        nteeCode: item[9],
                        imageUrl: item[12],
                        website: item[14],
                        cause: item[16],
                    };
                    setNonprofit(formattedNonprofit);
                } else {
                    throw new Error("Nonprofit data not found");
                }
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching nonprofit details:", error);
                setError(error.message);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;
    if (!nonprofit) return <p>No nonprofit found</p>;

    return (
        <div className="container my-4" style={{ paddingTop: "70px" }}>
            <Link to="/nonprofits" className="btn btn-secondary mb-3">
                &larr; Back to Nonprofits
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
                    <h1 className="card-title text-center text-dark">
                        {nonprofit.name}
                    </h1>
                    <div className="text-center my-3">
                        <img
                            src={nonprofit.imageUrl}
                            alt={nonprofit.name}
                            className="img-fluid rounded"
                            style={{ maxWidth: "400px" }}
                        />
                    </div>
                    <p>
                        <strong>Mission:</strong> {nonprofit.mission}
                    </p>
                    <p>
                        <strong>Description:</strong> {nonprofit.description}
                    </p>
                    <p>
                        <strong>Location:</strong> {nonprofit.location}
                    </p>
                    <p>
                        <strong>NTEE Code:</strong> {nonprofit.nteeCode}
                    </p>
                    <p>
                        <strong>Cause:</strong> {nonprofit.cause}
                    </p>
                    <p>
                        <strong>Takes Donation:</strong>{" "}
                        {nonprofit.donationsEnabled ? "Yes" : "No"}
                    </p>
                    <p>
                        <strong>Website:</strong>{" "}
                        <a
                            href={nonprofit.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary text-decoration-none"
                        >
                            {nonprofit.website}
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default NonProfitDetails;
