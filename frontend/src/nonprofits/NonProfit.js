import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import NonprofitCard from "../components/NonprofitCard";

const dummyNonprofits = [
    {
        id: 1,
        name: "Nonprofit One",
        cause: "Education",
        donationsEnabled: true,
        city: "Austin",
        state: "TX",
        nteeCode: "B20",
    },
    {
        id: 2,
        name: "Nonprofit Two",
        cause: "Health",
        donationsEnabled: false,
        city: "Dallas",
        state: "TX",
        nteeCode: "E30",
    },
    {
        id: 3,
        name: "Nonprofit Three",
        cause: "Environment",
        donationsEnabled: true,
        city: "Houston",
        state: "TX",
        nteeCode: "C40",
    },
    {
        id: 4,
        name: "Nonprofit Four",
        cause: "Animal Welfare",
        donationsEnabled: true,
        city: "San Antonio",
        state: "TX",
        nteeCode: "D20",
    },
    {
        id: 5,
        name: "Nonprofit Five",
        cause: "Arts & Culture",
        donationsEnabled: false,
        city: "Austin",
        state: "TX",
        nteeCode: "A20",
    },
    {
        id: 6,
        name: "Nonprofit Six",
        cause: "Human Services",
        donationsEnabled: true,
        city: "Dallas",
        state: "TX",
        nteeCode: "P20",
    },
    {
        id: 7,
        name: "Nonprofit Seven",
        cause: "Public Safety",
        donationsEnabled: false,
        city: "Houston",
        state: "TX",
        nteeCode: "M20",
    },
    {
        id: 8,
        name: "Nonprofit Eight",
        cause: "International",
        donationsEnabled: true,
        city: "San Antonio",
        state: "TX",
        nteeCode: "Q20",
    },
    {
        id: 9,
        name: "Nonprofit Nine",
        cause: "Religion",
        donationsEnabled: true,
        city: "Austin",
        state: "TX",
        nteeCode: "X20",
    },
    {
        id: 10,
        name: "Nonprofit Ten",
        cause: "Mutual & Membership Benefit",
        donationsEnabled: false,
        city: "Dallas",
        state: "TX",
        nteeCode: "Y20",
    },
    // Add more dummy data as needed
];

function NonProfit() {
    const [nonprofits, setNonprofits] = useState(dummyNonprofits);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [selectedLocation, setSelectedLocation] = useState("All");
    const [selectedFocusArea, setSelectedFocusArea] = useState("All");
    const [selectedDonation, setSelectedDonation] = useState("All");

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 9;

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
                    <label className="form-label text-nowrap">Filter by Location:</label>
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
                    <label className="form-label text-nowrap">Filter by Focus Area:</label>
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

            {/* Pagination Controls */}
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
