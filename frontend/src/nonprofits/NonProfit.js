import React, { useState, useEffect } from "react";
import NonprofitCard from "../components/NonprofitCard";

function NonProfit() {
    const [nonprofits, setNonprofits] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [selectedLocation, setSelectedLocation] = useState("All");
    const [selectedFocusArea, setSelectedFocusArea] = useState("All");
    const [selectedDonation, setSelectedDonation] = useState("All");

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 9;

    useEffect(() => {
        fetch("https://api.charityseek.me/api/nonprofits")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch data");
                }
                return response.json();
            })
            .then((data) => {
                const nonprofitsData = data["nonprofits:"].map((item) => {
                    const locationParts = item[8]
                        ? item[8].split(",")
                        : ["Unknown", "Unknown"];
                    const city = locationParts[0];
                    const state = locationParts[1]
                        ? locationParts[1].trim().split(" ")[0]
                        : "Unknown";
                    return {
                        id: item[0],
                        name: item[2],
                        cause: item[item.length - 1], // Correctly map the cause
                        donationsEnabled: item[5],
                        city: city,
                        state: state,
                        nteeCode: item[9],
                        description: item[6],
                        imageUrl: item[12],
                        website: item[14],
                    };
                });
                setNonprofits(nonprofitsData);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching nonprofits:", error);
                setError(error.message);
                setLoading(false);
            });
    }, []);

    const filteredNonprofits = nonprofits.filter(
        (org) =>
            (selectedLocation === "All" || org.city === selectedLocation) &&
            (selectedFocusArea === "All" || org.cause === selectedFocusArea) &&
            (selectedDonation === "All" ||
                (org.donationsEnabled ? "Yes" : "No") === selectedDonation)
    );

    const totalPages = Math.ceil(filteredNonprofits.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentItems = filteredNonprofits.slice(
        startIndex,
        startIndex + itemsPerPage
    );

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <div className="container my-4" style={{ paddingTop: "70px" }}>
            <h1 className="text-center mb-4">Nonprofit Organizations</h1>

            {/* Filtering Section */}
            <div className="row mb-4">
                <div className="col-md-2">
                    <label className="form-label text-nowrap">
                        Filter by Location:
                    </label>
                    <select
                        className="form-select"
                        value={selectedLocation}
                        onChange={(e) => setSelectedLocation(e.target.value)}
                    >
                        <option value="All">All</option>
                        <option value="Austin">Austin</option>
                        <option value="Dallas">Dallas</option>
                        <option value="Houston">Houston</option>
                        <option value="San Antonio">San Antonio</option>
                    </select>
                </div>

                <div className="col-md-2">
                    <label className="form-label text-nowrap">
                        Filter by Focus Area:
                    </label>
                    <select
                        className="form-select"
                        value={selectedFocusArea}
                        onChange={(e) => setSelectedFocusArea(e.target.value)}
                    >
                        <option value="All">All</option>
                        <option value="Education">Education</option>
                        <option value="Health">Health</option>
                        <option value="Environment">Environment</option>
                        <option value="Animal Welfare">Animal Welfare</option>
                        <option value="Arts & Culture">Arts & Culture</option>
                        <option value="Human Services">Human Services</option>
                        <option value="Public Safety">Public Safety</option>
                        <option value="International">International</option>
                        <option value="Religion">Religion</option>
                        <option value="Mutual & Membership Benefit">
                            Mutual & Membership Benefit
                        </option>
                    </select>
                </div>

                <div className="col-md-2">
                    <label className="form-label text-nowrap">
                        Filter by Donation Support:
                    </label>
                    <select
                        className="form-select"
                        value={selectedDonation}
                        onChange={(e) => setSelectedDonation(e.target.value)}
                    >
                        <option value="All">All</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                    </select>
                </div>
            </div>

            {/* Nonprofit Cards */}
            <div className="row">
                {currentItems.map((org) => (
                    <div className="col-md-4 mb-4" key={org.id}>
                        <NonprofitCard nonprofit={org} />
                    </div>
                ))}
            </div>

            {/* Pagination Controls */3
            <nav>
                <ul className="pagination justify-content-center">
                    <li
                        className={`page-item ${
                            currentPage === 1 ? "disabled" : ""
                        }`}
                    >
                        <button
                            className="page-link"
                            onClick={() => handlePageChange(1)}
                        >
                            First
                        </button>
                    </li>
                    <li
                        className={`page-item ${
                            currentPage === 1 ? "disabled" : ""
                        }`}
                    >
                        <button
                            className="page-link"
                            onClick={() => handlePageChange(currentPage - 1)}
                        >
                            Previous
                        </button>
                    </li>
                    {[...Array(totalPages)].map((_, index) => (
                        <li
                            key={index}
                            className={`page-item ${
                                currentPage === index + 1 ? "active" : ""
                            }`}
                        >
                            <button
                                className="page-link"
                                onClick={() => handlePageChange(index + 1)}
                            >
                                {index + 1}
                            </button>
                        </li>
                    ))}
                    <li
                        className={`page-item ${
                            currentPage === totalPages ? "disabled" : ""
                        }`}
                    >
                        <button
                            className="page-link"
                            onClick={() => handlePageChange(currentPage + 1)}
                        >
                            Next
                        </button>
                    </li>
                    <li
                        className={`page-item ${
                            currentPage === totalPages ? "disabled" : ""
                        }`}
                    >
                        <button
                            className="page-link"
                            onClick={() => handlePageChange(totalPages)}
                        >
                            Last
                        </button>
                    </li>
                </ul>
            </nav>

            {/* Static Text */}
            <p className="text-center mt-4">
                {filteredNonprofits.length} instances
            </p>
        </div>
    );
}

export default NonProfit;
