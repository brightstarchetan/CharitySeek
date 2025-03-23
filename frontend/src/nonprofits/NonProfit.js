import React, { useState, useEffect } from "react";
import NonprofitCard from "../components/NonprofitCard";

function NonProfit() {
    const [nonprofits, setNonprofits] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [selectedCity, setSelectedCity] = useState("All");
    const [selectedState, setSelectedState] = useState("All");
    const [selectedFocusArea, setSelectedFocusArea] = useState("All");
    const [selectedDonation, setSelectedDonation] = useState("All");
    const [selectedOrder, setSelectedOrder] = useState(1);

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
            (selectedCity === "All" || selectedCity === "" || org.city.toLowerCase() === selectedCity.toLowerCase()) &&
            (selectedState === "All" || selectedState === "" || selectedState.toLowerCase() === org.state.toLowerCase()) &&
            (selectedFocusArea === "All" || org.cause === selectedFocusArea) &&
            (selectedDonation === "All" ||
                (org.donationsEnabled ? "Yes" : "No") === selectedDonation)
    ).sort((a, b) => (a.name.localeCompare(b.name)) * selectedOrder);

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
                            Filter by City:
                        </label>
                        <input
                            className="form-input"
                            defaultValue={"All"}
                            value={selectedCity}
                            onChange={(e) => setSelectedCity(e.target.value)}
                        >
                        </input>
                    </div>

                <div className="col-md-2">
                    <label className="form-label text-nowrap">
                        Filter by State:
                    </label>
                    <input
                        className="form-input"
                        defaultValue={"All"}
                        value={selectedState}
                        onChange={(e) => setSelectedState(e.target.value)}
                    >
                    </input>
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
                        <option value="youth">Youth</option>
                        <option value="health">Health</option>
                        <option value="enviornment">Environment</option>
                        <option value="hunger">Hunger</option>
                        <option value="community">Community</option>
                        <option value="general">General</option>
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

                <div className="col-md-2">
                    <label className="form-label text-nowrap">
                            Sort by Name:
                    </label>
                    <select
                        className="form-select"
                        value={selectedOrder}
                        onChange={(e) => setSelectedOrder(e.target.value)}
                    >
                        <option value="1">Ascending</option>
                        <option value="-1">Descending</option>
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
