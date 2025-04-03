import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import VolunteerCard from "../components/VolunteerCard"; // Adjust the import path as needed
import NonprofitCard from "../components/NonprofitCard"; // Adjust the import path as needed

// Import images from the same folder as this file
import groceriesImage from "./groceries.jpg";
import hotmealImage from "./hotmeal.jpg";

function FoodBankDetails() {
    const { id } = useParams(); // e.g. /foodbank/2000
    const [foodBank, setFoodBank] = useState(null);
    const [relatedVolunteers, setRelatedVolunteers] = useState([]);
    const [relatedNonprofits, setRelatedNonprofits] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const googleMapsApiKey = "AIzaSyCM95Mvzhchi1g7HvuPnGJmSpSP3rCzi3M"; // Hardcoded API key

    // Inline style objects for phone icon and link
    const phoneIconStyle = { color: "#d32f2f", marginRight: "4px" };
    const phoneNumberLinkStyle = { color: "inherit", textDecoration: "none", fontWeight: 600 };

    useEffect(() => {
        fetch(`https://api.charityseek.me/api/foodbank/${id}`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch food bank details");
                }
                return response.json();
            })
            .then((data) => {
                if (data["foodbank:"] && data["foodbank:"].length > 0) {
                    const item = data["foodbank:"][0];

                    // Extract the phone number from bigDescription using regex
                    const bigDescription = item[9] || "";
                    // This regex looks for a 10-digit phone number in common formats
                    const phoneRegex = /\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/;
                    const phoneMatch = bigDescription.match(phoneRegex);
                    const extractedPhone = phoneMatch ? phoneMatch[0] : null;

                    const formattedBank = {
                        id: item[0],
                        name: item[1],
                        website: item[2],
                        distance: item[3],
                        street: item[4],
                        // Use the extracted phone number
                        phone: extractedPhone,
                        city: item[6],
                        state: item[7],
                        zip: item[8],
                        bigDescription: bigDescription,
                        type: item[10],
                        cause: item[11],
                        location: `${item[4]}, ${item[6]}, ${item[7]} ${item[8]}`,
                    };

                    setFoodBank(formattedBank);
                } else {
                    throw new Error("No food bank data found.");
                }
                setLoading(false);
            })
            .catch((err) => {
                console.error("Error fetching food bank details:", err);
                setError(err.message);
                setLoading(false);
            });
    }, [id]);

    useEffect(() => {
        if (foodBank && foodBank.cause) {
            fetch(
                `https://api.charityseek.me/api/join-foodbank/?cause=${encodeURIComponent(
                    foodBank.cause
                )}`
            )
                .then((response) => {
                    if (!response.ok) {
                        throw new Error(
                            "Failed to fetch related opportunities"
                        );
                    }
                    return response.json();
                })
                .then((data) => {
                    // Process related nonprofits
                    if (
                        data["related_nonprofit"] &&
                        Array.isArray(data["related_nonprofit"])
                    ) {
                        const nonprofitsData = data["related_nonprofit"].map(
                            (item) => ({
                                id: item[0],
                                name: item[2],
                                description: item[6],
                                mission: item[7],
                                location: item[8],
                                nteeCode: item[9],
                                imageUrl: item[12],
                                website: item[14],
                                cause: item[item.length - 1],
                                donationsEnabled: item[5], // Extract donationsEnabled
                                city: item[8].split(",")[0], // Extract city from location
                                state: item[8]
                                    .split(",")[1]
                                    ?.trim()
                                    .split(" ")[0], // Extract state from location
                            })
                        );
                        setRelatedNonprofits(nonprofitsData);
                    }

                    // Process related volunteers
                    if (
                        data["related_volunteer:"] &&
                        Array.isArray(data["related_volunteer:"])
                    ) {
                        const volunteersData = data["related_volunteer:"].map(
                            (item) => ({
                                id: item[0],
                                url: item[1],
                                name: item[2],
                                date: item[3],
                                positionsRemaining: item[5],
                                cause: item[7],
                                location: item[22],
                                imageUrl: item[23],
                            })
                        );
                        setRelatedVolunteers(volunteersData);
                    }
                })
                .catch((error) => {
                    console.error(
                        "Error fetching related opportunities:",
                        error
                    );
                    setError(error.message);
                });
        }
    }, [foodBank]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;
    if (!foodBank) return <p>No food bank data found</p>;

    return (
        <div className="container my-4" style={{ paddingTop: "70px" }}>
            <Link to="/foodbank" className="btn btn-secondary mb-3">
                &larr; Back to Food Banks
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
                    <h2 className="card-title">{foodBank.name}</h2>

                    <p>
                        <strong>Website:</strong>{" "}
                        <a
                            href={foodBank.website}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {foodBank.website}
                        </a>
                    </p>

                    {/* Render phone if found and valid */}
                    {foodBank.phone && foodBank.phone.toString().trim() !== "1" ? (
                        <p>
                            <strong>Phone:</strong>{" "}
                            <a
                                style={phoneNumberLinkStyle}
                                href={`tel:${foodBank.phone}`}
                            >
                                <span style={phoneIconStyle}>📞</span> {foodBank.phone}
                            </a>
                        </p>
                    ) : (
                        <p>
                            <strong>Phone:</strong> Not Provided
                        </p>
                    )}

                    <p>
                        <strong>Distance from UT:</strong> {foodBank.distance} miles
                    </p>
                    <p>
                        <strong>Address:</strong> {foodBank.street}, {foodBank.city},{" "}
                        {foodBank.state} {foodBank.zip}
                    </p>

                    <p style={{ whiteSpace: "pre-line" }}>
                        <strong>Description:</strong> {foodBank.bigDescription}
                    </p>

                    <p>
                        <strong>Type:</strong> {foodBank.type} (The image below is based on this)
                    </p>
                    <p>
                        <strong>Cause:</strong> {foodBank.cause}
                    </p>

                    {/* Conditionally render the image based on the food bank type */}
                    {foodBank.type === "Groceries" && (
                        <div className="text-center my-3">
                            <img
                                src={groceriesImage}
                                alt="Groceries"
                                style={{ maxWidth: "100%", height: "auto" }}
                            />
                        </div>
                    )}
                    {foodBank.type === "Hot Meal" && (
                        <div className="text-center my-3">
                            <img
                                src={hotmealImage}
                                alt="Hot Meal"
                                style={{ maxWidth: "75%", height: "auto" }}
                            />
                        </div>
                    )}
                </div>
            </div>

            {/* Embedded Google Map */}
            <h2 className="text-center my-4">Location Map</h2>
            <div className="text-center mb-4">
                <iframe
                    title="Google Map"
                    width="75%"
                    height="400"
                    style={{ border: 0, borderRadius: "10px" }}
                    loading="lazy"
                    allowFullScreen
                    src={`https://www.google.com/maps/embed/v1/place?key=${googleMapsApiKey}&q=${encodeURIComponent(
                        foodBank.location
                    )}`}
                ></iframe>
            </div>

            {/* Related Nonprofits */}
            <h2 className="text-center my-4">Related Nonprofits</h2>
            <div className="row">
                {relatedNonprofits.map((nonprofit) => (
                    <div className="col-md-4 mb-4" key={nonprofit.id}>
                        <NonprofitCard
                            nonprofit={{
                                ...nonprofit,
                                name: nonprofit.name,
                                cause: nonprofit.cause,
                                description: nonprofit.description,
                                city: nonprofit.city,
                                state: nonprofit.state,
                                nteeCode: nonprofit.nteeCode,
                                donationsEnabled: nonprofit.donationsEnabled,
                                imageUrl: nonprofit.imageUrl,
                                website: nonprofit.website,
                            }}
                        />
                    </div>
                ))}
            </div>

            {/* Related Volunteer Opportunities */}
            <h2 className="text-center my-4">
                Related Volunteer Opportunities
            </h2>
            <div className="row">
                {relatedVolunteers.map((volunteer) => (
                    <div className="col-md-4 mb-4" key={volunteer.id}>
                        <VolunteerCard volunteer={volunteer} />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default FoodBankDetails;
