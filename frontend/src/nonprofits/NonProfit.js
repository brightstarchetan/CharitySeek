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
    const [searchTerm, setSearchTerm] = useState("");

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
                        cause: item[item.length - 1],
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

    // Update filtering logic to include searchTerm
    const filteredNonprofits = nonprofits
    .map((org) => {
        const matchesCity = selectedCity === "All" || selectedCity === "" || org.city.toLowerCase() === selectedCity.toLowerCase();
        const matchesState = selectedState === "All" || selectedState === "" || org.state.toLowerCase() === selectedState.toLowerCase();
        const matchesFocusArea = selectedFocusArea === "All" || org.cause === selectedFocusArea;
        const matchesDonation = selectedDonation === "All" || (org.donationsEnabled ? "Yes" : "No") === selectedDonation;

        const lowerSearch = searchTerm.toLowerCase().trim();
        const searchTokens = lowerSearch.split(/\s+/); // Split search term into tokens (words)

        let matchCount = 0;
        searchTokens.forEach(token => {
            if (org.name.toLowerCase().includes(token)) matchCount++;
            if (org.description && org.description.toLowerCase().includes(token)) matchCount++;
            if (org.city.toLowerCase().includes(token)) matchCount++;
            if (org.state.toLowerCase().includes(token)) matchCount++;
            if (org.cause.toLowerCase().includes(token)) matchCount++;
        });

        return { ...org, matchCount, isVisible: matchesCity && matchesState && matchesFocusArea && matchesDonation };
    })
    .filter(org => org.isVisible && org.matchCount > 0) // Keep only those with at least one match
    .sort((a, b) => b.matchCount - a.matchCount || a.name.localeCompare(b.name) * selectedOrder);

    const totalPages = Math.ceil(filteredNonprofits.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentItems = filteredNonprofits.slice(startIndex, startIndex + itemsPerPage);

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
                    <label className="form-label text-nowrap">Search:</label>
                    <input
                        type="text"
                        className="form-input rounded"
                        placeholder="Enter keyword..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="col-md-2">
                    <label className="form-label text-nowrap">Filter by City:</label>
                    <input
                        type="text"
                        className="form-input rounded"
                        value={selectedCity}
                        onChange={(e) => setSelectedCity(e.target.value)}
                    />
                </div>
                <div className="col-md-2">
                    <label className="form-label text-nowrap">Filter by State:</label>
                    <select
                        className="form-select"
                        value={selectedState}
                        onChange={(e) => setSelectedState(e.target.value)}
                    >
                        <option value="All">All</option>
                        <option value="TX">TX</option>
                        <option value="CA">CA</option>
                        <option value="NY">NY</option>
                        {/* Add additional states as needed */}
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
                        <option value="youth">Youth</option>
                        <option value="health">Health</option>
                        <option value="enviornment">Environment</option>
                        <option value="hunger">Hunger</option>
                        <option value="community">Community</option>
                        <option value="general">General</option>
                    </select>
                </div>
                <div className="col-md-2">
                    <label className="form-label text-nowrap">Filter by Donation Support:</label>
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
                    <label className="form-label text-nowrap">Sort by Name:</label>
                    <select
                        className="form-select"
                        value={selectedOrder}
                        onChange={(e) => setSelectedOrder(Number(e.target.value))}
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
                    <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                        <button className="page-link" onClick={() => handlePageChange(1)}>
                            First
                        </button>
                    </li>
                    <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                        <button className="page-link" onClick={() => handlePageChange(currentPage - 1)}>
                            Previous
                        </button>
                    </li>
                    {[...Array(totalPages)].map((_, index) => (
                        <li key={index} className={`page-item ${currentPage === index + 1 ? "active" : ""}`}>
                            <button className="page-link" onClick={() => handlePageChange(index + 1)}>
                                {index + 1}
                            </button>
                        </li>
                    ))}
                    <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                        <button className="page-link" onClick={() => handlePageChange(currentPage + 1)}>
                            Next
                        </button>
                    </li>
                    <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                        <button className="page-link" onClick={() => handlePageChange(totalPages)}>
                            Last
                        </button>
                    </li>
                </ul>
            </nav>

            {/* Static Text */}
            <p className="text-center mt-4">
                Showing {startIndex + 1} - {Math.min(startIndex + itemsPerPage, filteredNonprofits.length)} of {filteredNonprofits.length} total results
            </p>

        </div>
    );
}

export default NonProfit;
