import React, { useState, useEffect } from "react";
import VolunteerCard from "../components/VolunteerCard"; // Adjust the import path as needed

function Volunteer() {
    const [volunteerOpportunities, setVolunteerOpportunities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Search and filter states
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCause, setSelectedCause] = useState("All");
    const [selectedAgeLimit, setSelectedAgeLimit] = useState("All");
    const [selectedDuration, setSelectedDuration] = useState("All");
    const [selectedPositions, setSelectedPositions] = useState("All");

    // Sort by date (1 = ascending, -1 = descending, 0 = none)
    const [selectedOrder, setSelectedOrder] = useState(0);

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 9;

    // Highlight function (exact word matching similar to Ctrl+F)
    const highlightMatch = (text, query) => {
        if (!query || text === null || text === undefined) {
            return text;
        }

        const textString = String(text);
        const regex = new RegExp(`(${query})`, "gi");
        const parts = textString.split(regex);

        if (parts.length === 1) {
            return textString;
        }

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
        fetch("https://api.charityseek.me/api/volunteer")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch data");
                }
                return response.json();
            })
            .then((data) => {
                const opportunities = data["volunteer:"].map((item) => ({
                    id: item[0],
                    url: item[1],
                    name: item[2],
                    date: item[3], // e.g. "Tue, Mar 11, 2025"
                    time: item[4], // e.g. "1:00 PM - 3:00 PM"
                    positions: item[5],
                    age_limit: item[6], // e.g. "Not Specified" or "18+"
                    cause: item[7],
                    day_abbr: item[8],
                    day_num: item[9],
                    month: item[10],
                    year: item[11],
                    weekday_num: item[12],
                    start_hour: item[13],
                    start_minute: item[14],
                    end_hour: item[15],
                    end_minute: item[16],
                    timezone: item[17],
                    duration_minutes: item[18] ? String(item[18]) : "Unknown", // Cast to string if exists, otherwise "Unknown"
                    positions_remaining: item[19],
                    age_category: item[20],
                    min_age: item[21],
                    event_name: item[22],
                    location: item[23],
                    image: item[24],
                    // Construct a date object for sorting by date
                    date_obj: new Date(
                        item[11],
                        item[10] - 1,
                        item[9],
                        item[13],
                        item[14]
                    ),
                    ...Object.fromEntries(
                        Object.entries(data["volunteer:"][0] || {}).map(
                            ([key, value], index) => [key, item[index]]
                        )
                    ),
                }));
                setVolunteerOpportunities(opportunities);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching volunteer opportunities:", error);
                setError(error.message);
                setLoading(false);
            });
    }, []);

    // Function to calculate search score
    const getSearchScore = (opp, query) => {
        if (!query) return 1;

        // Create a searchable string that includes date-related fields
        const searchableText = [
            opp.name,
            opp.event_name,
            opp.location,
            opp.cause,
            opp.age_limit,
            opp.duration_minutes,
            opp.date, // Include the full date string
            opp.day_abbr, // Include day abbreviation
            opp.month, // Include month
            opp.year, // Include year
            opp.time, // Include time
        ]
            .filter(Boolean)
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

    // Filter and sort volunteer opportunities
    const filteredOpportunities = volunteerOpportunities
        .map((opp) => {
            // Filter logic (retain existing filters for cause, age limit, duration, positions)
            const matchesCause =
                selectedCause === "All" || opp.cause === selectedCause;

            const matchesAgeLimit =
                selectedAgeLimit === "All" ||
                (selectedAgeLimit === "Family Friendly" &&
                    opp.age_category === "Family Friendly") ||
                (opp.age_category === "Restricted" &&
                    opp.min_age !== null &&
                    opp.min_age >= parseInt(selectedAgeLimit));

            const matchesDuration =
                selectedDuration === "All" ||
                (opp.duration_minutes !== null &&
                    parseInt(opp.duration_minutes) <=
                        parseInt(selectedDuration)); // Cast back to int here

            const matchesPositions =
                selectedPositions === "All" ||
                (opp.positions_remaining !== null &&
                    opp.positions_remaining >= parseInt(selectedPositions));

            const isVisible =
                matchesCause &&
                matchesAgeLimit &&
                matchesDuration &&
                matchesPositions;

            const score = getSearchScore(opp, searchTerm);

            return {
                ...opp,
                score,
                isVisible,
            };
        })
        // Only show items that pass filters and (if a searchTerm is provided) have matchCount > 0
        .filter((opp) => {
            if (!searchTerm) {
                return opp.isVisible;
            } else {
                return opp.isVisible && opp.score > 0;
            }
        })
        // Sort primarily by matchCount (desc), then by date (asc/desc based on selectedOrder)
        .sort((a, b) => {
            if (b.score !== a.score) {
                return b.score - a.score;
            }
            if (selectedOrder === 0) return 0; // No sorting
            return (a.date_obj - b.date_obj) * selectedOrder;
        });

    // Pagination
    const totalPages = Math.ceil(filteredOpportunities.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentItems = filteredOpportunities.slice(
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
            <h1 className="text-center mb-4">Volunteer Opportunities</h1>

            {/* Filtering Section */}
            <div className="row g-3 mb-4">
                <div className="col-md-2">
                    <label className="form-label fw-bold">Search:</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Enter keyword..."
                        value={searchTerm}
                        onChange={(e) => {
                            setSearchTerm(e.target.value);
                            setCurrentPage(1);
                        }}
                    />
                </div>
                <div className="col-md-2">
                    <label className="form-label fw-bold">
                        Filter by Focus Area:
                    </label>
                    <select
                        className="form-select"
                        value={selectedCause}
                        onChange={(e) => {
                            setSelectedCause(e.target.value);
                            setCurrentPage(1);
                        }}
                    >
                        <option value="All">All</option>
                        <option value="youth">Youth</option>
                        <option value="environment">Environment</option>
                        <option value="community">Community</option>
                        <option value="general">General</option>
                    </select>
                </div>
                <div className="col-md-2">
                    <label className="form-label fw-bold">
                        Filter by Age Limit:
                    </label>
                    <select
                        className="form-select"
                        value={selectedAgeLimit}
                        onChange={(e) => {
                            setSelectedAgeLimit(e.target.value);
                            setCurrentPage(1);
                        }}
                    >
                        <option value="All">All</option>
                        <option value="Family Friendly">Family Friendly</option>
                        <option value="12">12 and up</option>
                        <option value="13">13 and up</option>
                        <option value="16">16 and up</option>
                        <option value="18">18 and up</option>
                    </select>
                </div>
                <div className="col-md-2">
                    <label className="form-label fw-bold">
                        Filter by Duration:
                    </label>
                    <select
                        className="form-select"
                        value={selectedDuration}
                        onChange={(e) => {
                            setSelectedDuration(e.target.value);
                            setCurrentPage(1);
                        }}
                    >
                        <option value="All">All</option>
                        <option value="1">{"<="} 1 min.</option>
                        <option value="5">{"<="} 5 min.</option>
                        <option value="10">{"<="} 10 min.</option>
                        <option value="15">{"<="} 15 min.</option>
                        <option value="30">{"<="} 30 min.</option>
                        <option value="60">{"<="} 1 hr.</option>
                        <option value="120">{"<="} 2 hrs.</option>
                        <option value="180">{"<="} 3 hrs.</option>
                    </select>
                </div>
                <div className="col-md-2">
                    <label className="form-label fw-bold">
                        Filter by Positions Remaining:
                    </label>
                    <select
                        className="form-select"
                        value={selectedPositions}
                        onChange={(e) => {
                            setSelectedPositions(e.target.value);
                            setCurrentPage(1);
                        }}
                    >
                        <option value="All">All</option>
                        <option value="1">1+</option>
                        <option value="5">5+</option>
                        <option value="10">10+</option>
                        <option value="15">15+</option>
                        <option value="30">30+</option>
                        <option value="60">60+</option>
                    </select>
                </div>
                <div className="col-md-2">
                    <label className="form-label fw-bold">Sort by Date:</label>
                    <select
                        className="form-select"
                        value={selectedOrder}
                        onChange={(e) => {
                            setSelectedOrder(Number(e.target.value));
                            setCurrentPage(1);
                        }}
                    >
                        <option value="0">None</option>
                        <option value="1">Ascending</option>
                        <option value="-1">Descending</option>
                    </select>
                </div>
            </div>

            {/* Volunteer Cards */}
            <div className="row">
                {currentItems.map((opp) => (
                    <div className="col-md-4 mb-4" key={opp.id}>
                        <VolunteerCard
                            volunteer={{
                                ...opp,
                                // Wrap the searchable fields with highlightMatch
                                name: highlightMatch(
                                    opp.name || "",
                                    searchTerm
                                ),
                                event_name: highlightMatch(
                                    opp.event_name || "",
                                    searchTerm
                                ),
                                location: highlightMatch(
                                    opp.location || "",
                                    searchTerm
                                ),
                                cause: highlightMatch(
                                    opp.cause || "",
                                    searchTerm
                                ),
                                age_limit: highlightMatch(
                                    String(opp.age_limit || ""),
                                    searchTerm
                                ),
                                duration_minutes: highlightMatch(
                                    opp.duration_minutes || "Unknown",
                                    searchTerm
                                ),
                                // Add highlighting for date-related fields
                                date: highlightMatch(
                                    opp.date || "",
                                    searchTerm
                                ),
                                time: highlightMatch(
                                    opp.time || "",
                                    searchTerm
                                ),
                                day_abbr: highlightMatch(
                                    opp.day_abbr || "",
                                    searchTerm
                                ),
                                month: highlightMatch(
                                    String(opp.month) || "",
                                    searchTerm
                                ),
                                year: highlightMatch(
                                    String(opp.year) || "",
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

            {/* Results Counter */}
            <p className="text-center mt-4">
                Showing {startIndex + 1} -{" "}
                {Math.min(
                    startIndex + itemsPerPage,
                    filteredOpportunities.length
                )}{" "}
                of {filteredOpportunities.length} total results
            </p>
        </div>
    );
}

export default Volunteer;
