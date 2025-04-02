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

    // Similar to the highlight function in your main search:
    const highlightMatch = (text, query) => {
        if (!query || !text) {
            return text;
        }

        const regex = new RegExp(`(${query})`, "gi");
        const parts = text.split(regex);

        return parts.map((part, index) => {
            if (part.toLowerCase() === query.toLowerCase()) {
                return (
                    <mark key={index} style={{ backgroundColor: "yellow" }}>
                        {part}
                    </mark>
                );
            }
            return part;
        });
    };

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
                        ...Object.fromEntries(
                            Object.entries(data["nonprofits:"][0] || {}).map(
                                ([key, value], index) => [key, item[index]]
                            )
                        ),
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

    const getSearchScore = (org, query) => {
        if (!query) return 1;

        const searchableText = Object.values(org)
            .filter((value) => typeof value === "string")
            .join(" ")
            .toLowerCase();

        const lowerQuery = query.toLowerCase();
        const tokens = lowerQuery.trim().split(/\s+/);

        let score = 0;

        if (searchableText.includes(lowerQuery)) {
            score += 10;
        }

        tokens.forEach((token) => {
            if (searchableText.includes(token)) {
                score += 2;
            }
        });

        return score;
    };

    // Filter and sort nonprofits
    const filteredNonprofits = nonprofits
        .map((org) => {
            // city/state/focus/donation filters
            const matchesCity =
                selectedCity === "All" ||
                selectedCity === "" ||
                org.city.toLowerCase() === selectedCity.toLowerCase();
            const matchesState =
                selectedState === "All" ||
                selectedState === "" ||
                org.state.toLowerCase() === selectedState.toLowerCase();
            const matchesFocusArea =
                selectedFocusArea === "All" || org.cause === selectedFocusArea;
            const matchesDonation =
                selectedDonation === "All" ||
                (org.donationsEnabled ? "Yes" : "No") === selectedDonation;

            // search score
            const score = getSearchScore(org, searchTerm);

            return {
                ...org,
                score,
                isVisible:
                    matchesCity &&
                    matchesState &&
                    matchesFocusArea &&
                    matchesDonation,
            };
        })
        // Only keep items with score > 0 if there is a searchTerm
        .filter((org) => {
            if (!searchTerm) {
                return org.isVisible;
            } else {
                return org.isVisible && org.score > 0;
            }
        })
        // Sort by score descending, tie-break by name
        .sort((a, b) => {
            if (b.score !== a.score) {
                return b.score - a.score;
            } else {
                return a.name.localeCompare(b.name) * selectedOrder;
            }
        });

    console.log("Filtered Nonprofits Length:", filteredNonprofits.length);
    console.log("filteredNonprofits:", filteredNonprofits);

    const totalPages = Math.ceil(filteredNonprofits.length / itemsPerPage);
    console.log("Total Pages:", totalPages);

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    console.log("Start Index:", startIndex, "End Index:", endIndex);

    const currentItems = filteredNonprofits.slice(startIndex, endIndex);
    console.log("Current Items Length:", currentItems.length);

    const handlePageChange = (page) => {
        console.log("Changing to Page:", page);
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
                        onChange={(e) => {
                            setSearchTerm(e.target.value);
                            setCurrentPage(1);
                        }}
                    />
                </div>
                <div className="col-md-2">
                    <label className="form-label text-nowrap">
                        Filter by City:
                    </label>
                    <input
                        type="text"
                        className="form-input rounded"
                        value={selectedCity}
                        onChange={(e) => {
                            setSelectedCity(e.target.value);
                            setCurrentPage(1);
                        }}
                    />
                </div>
                <div className="col-md-2">
                    <label className="form-label text-nowrap">
                        Filter by State:
                    </label>
                    <input
                        type="text"
                        className="form-input rounded"
                        value={selectedState}
                        onChange={(e) => {
                            setSelectedState(e.target.value);
                            setCurrentPage(1);
                        }}
                    />
                </div>
                <div className="col-md-2">
                    <label className="form-label text-nowrap">
                        Filter by Focus Area:
                    </label>
                    <select
                        className="form-select"
                        value={selectedFocusArea}
                        onChange={(e) => {
                            setSelectedFocusArea(e.target.value);
                            setCurrentPage(1);
                        }}
                    >
                        <option value="All">All</option>
                        <option value="youth">Youth</option>
                        <option value="health">Health</option>
                        <option value="environment">Environment</option>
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
                        onChange={(e) => {
                            setSelectedDonation(e.target.value);
                            setCurrentPage(1);
                        }}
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
                        onChange={(e) => {
                            setSelectedOrder(Number(e.target.value));
                            setCurrentPage(1);
                        }}
                    >
                        <option value="1">Ascending</option>
                        <option value="-1">Descending</option>
                    </select>
                </div>
            </div>

            {/* Nonprofit Cards */}
            <div className="row">
                {currentItems.map((org, index) => (
                    <div className="col-md-4 mb-4" key={`${org.id}-${index}`}>
                        {" "}
                        {/* Ensure unique keys */}
                        <NonprofitCard
                            nonprofit={{
                                ...org,
                                // Wrap fields in the highlight function
                                name: highlightMatch(org.name, searchTerm),
                                cause: highlightMatch(org.cause, searchTerm),
                                description: highlightMatch(
                                    org.description,
                                    searchTerm
                                ),
                                city: highlightMatch(org.city, searchTerm),
                                state: highlightMatch(org.state, searchTerm),
                                nteeCode: highlightMatch(
                                    org.nteeCode,
                                    searchTerm
                                ),
                            }}
                        />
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
                            key={`page-${index}`} // Ensure unique keys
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
                Showing {startIndex + 1} -{" "}
                {Math.min(endIndex, filteredNonprofits.length)} of{" "}
                {filteredNonprofits.length} total results
            </p>
        </div>
    );
}

export default NonProfit;
