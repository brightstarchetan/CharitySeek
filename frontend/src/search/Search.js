import React, { useState, useEffect } from "react";
import VolunteerCard from "../components/VolunteerCard";
import FoodBankCard from "../components/FoodBankCard";
import NonprofitCard from "../components/NonprofitCard";

function Search() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 9;

    const fetchData = async () => {
        try {
            const [nonprofitsRes, volunteersRes, foodBanksRes] =
                await Promise.all([
                    fetch("https://api.charityseek.me/api/nonprofits").then(
                        (res) => res.json()
                    ),
                    fetch("https://api.charityseek.me/api/volunteer").then(
                        (res) => res.json()
                    ),
                    fetch("https://api.charityseek.me/api/foodbank").then(
                        (res) => res.json()
                    ),
                ]);

            return {
                nonprofits: nonprofitsRes["nonprofits:"].map((item) => {
                    const locationString = item[8];
                    const locationParts = locationString
                        ? locationString.split(",")
                        : ["Unknown", "Unknown"];
                    const city = locationParts[0];
                    const state = locationParts[1]
                        ? locationParts[1].trim().split(" ")[0]
                        : "Unknown";
                    return {
                        id: item[0],
                        type: "Nonprofit",
                        name: item[2],
                        cause: item[item.length - 1],
                        donationsEnabled: item[5],
                        city: city,
                        state: state,
                        nteeCode: item[9],
                        description: item[6],
                        imageUrl: item[12],
                        website: item[14],
                        // Include all fields for searching
                        ...Object.fromEntries(
                            Object.entries(
                                nonprofitsRes["nonprofits:"][0] || {}
                            ).map(([key, value], index) => [key, item[index]])
                        ),
                    };
                }),
                volunteers: volunteersRes["volunteer:"].map((item) => ({
                    id: item[0],
                    type: "Volunteer Opportunity",
                    name: item[2],
                    url: item[1],
                    date: item[3],
                    time: item[4],
                    positions: item[5],
                    age_limit: item[6],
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
                    duration_minutes: item[18],
                    positions_remaining: item[19],
                    age_category: item[20],
                    min_age: item[21],
                    event_name: item[22],
                    location: item[23],
                    image: item[24],
                    // Include all fields for searching
                    ...Object.fromEntries(
                        Object.entries(
                            volunteersRes["volunteer:"][0] || {}
                        ).map(([key, value], index) => [key, item[index]])
                    ),
                })),
                foodBanks: foodBanksRes["foodbank:"].map((item) => ({
                    id: item[0],
                    type: "Food Bank",
                    name: item[1],
                    distance: item[3],
                    city: item[6],
                    state: item[7],
                    zip: item[8],
                    foodbankType: item[10],
                    mapUrl: item[12],
                    // Include all fields for searching
                    ...Object.fromEntries(
                        Object.entries(foodBanksRes["foodbank:"][0] || {}).map(
                            ([key, value], index) => [key, item[index]]
                        )
                    ),
                })),
            };
        } catch (err) {
            console.error("Error fetching data:", err);
            throw err;
        }
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setCurrentPage(1); // Reset to the first page on new search

        try {
            const data = await fetchData();
            const allItems = [
                ...data.nonprofits,
                ...data.volunteers,
                ...data.foodBanks,
            ];

            const tokens = query.toLowerCase().trim().split(/\s+/);

            const scoredResults = allItems.map((item) => {
                let score = 0;
                let hasMatch = false;

                let searchableText = "";

                if (item.type === "Nonprofit") {
                    // Nonprofit scoring
                    searchableText = Object.values(item)
                        .filter((value) => typeof value === "string")
                        .join(" ")
                        .toLowerCase();
                } else if (item.type === "Food Bank") {
                    // Food Bank scoring
                    searchableText = Object.values(item)
                        .filter((value) => typeof value === "string")
                        .join(" ")
                        .toLowerCase();
                } else if (item.type === "Volunteer Opportunity") {
                    // Volunteer Opportunity scoring
                    searchableText = Object.values(item)
                        .filter((value) => typeof value === "string")
                        .join(" ")
                        .toLowerCase();
                }

                if (searchableText.includes(query.toLowerCase())) {
                    score += 10;
                    hasMatch = true;
                }

                tokens.forEach((token) => {
                    if (searchableText.includes(token)) {
                        score += 2;
                        hasMatch = true;
                    }
                });

                return { ...item, score, hasMatch };
            });

            // Sort results by score (descending)
            const sortedResults = scoredResults
                .filter((item) => item.hasMatch) // Exclude items with no matches
                .sort((a, b) => b.score - a.score);

            setResults(sortedResults);
        } catch (err) {
            setError("Failed to fetch data. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const getSearchScore = (item, query) => {
        if (!query) return 1;

        const lowerQuery = query.toLowerCase();
        let score = 0;

        // Handle numeric searches for Food Banks (distance and zip)
        if (item.type === "Food Bank" && !isNaN(parseFloat(query))) {
            if (String(item[3]).includes(query)) {
                // distance match
                score += 15;
            }
            if (String(item[8]).includes(query)) {
                // zip match
                score += 15;
            }
        }

        // Handle duration search for Volunteer Opportunities
        if (
            item.type === "Volunteer Opportunity" &&
            !isNaN(parseFloat(query))
        ) {
            if (String(item.duration_minutes).includes(query)) {
                score += 15;
            }
        }

        // Handle "yes"/"no" searches for NonProfit donations
        if (
            item.type === "Nonprofit" &&
            (lowerQuery === "yes" || lowerQuery === "no")
        ) {
            const donationStatus = item.donationsEnabled ? "yes" : "no";
            if (lowerQuery === donationStatus) {
                score += 15;
            }
        }

        // Create searchable text based on item type
        let searchableText = "";

        if (item.type === "Nonprofit") {
            searchableText = [
                item.name,
                item.cause,
                item.city,
                item.state,
                item.nteeCode,
                item.description,
                item.donationsEnabled ? "Yes" : "No",
            ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase();
        } else if (item.type === "Volunteer Opportunity") {
            searchableText = [
                item.name,
                item.event_name,
                item.location,
                item.cause,
                item.age_limit,
                item.duration_minutes,
                item.date,
                item.day_abbr,
                item.month,
                item.year,
                item.time,
            ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase();
        } else if (item.type === "Food Bank") {
            searchableText = [
                item[1], // name
                item[6], // city
                item[7], // state
                item[8], // zip
                item[10], // foodbankType
                String(item[3]), // distance
            ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase();
        }

        if (searchableText.includes(lowerQuery)) {
            score += 10;
        }

        // Token matching
        const tokens = lowerQuery.trim().split(/\s+/);
        tokens.forEach((token) => {
            if (searchableText.includes(token)) {
                score += 2;
            }
        });

        return score;
    };

    const highlightMatch = (text, query) => {
        if (!query || text === null || text === undefined) {
            return text;
        }

        // Convert to string if not already
        const textString = String(text);

        // Special handling for numeric values
        if (!isNaN(parseFloat(query))) {
            if (textString.includes(query)) {
                const regex = new RegExp(`(${query})`, "gi");
                const parts = textString.split(regex);
                return parts.map((part, index) => {
                    if (part === query) {
                        return (
                            <mark
                                key={index}
                                style={{ backgroundColor: "yellow" }}
                            >
                                {part}
                            </mark>
                        );
                    }
                    return part;
                });
            }
        }

        // Regular text matching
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

    const renderCard = (result) => {
        switch (result.type) {
            case "Nonprofit":
                return (
                    <NonprofitCard
                        key={result.id}
                        nonprofit={{
                            ...result,
                            name: highlightMatch(result.name, query),
                            cause: highlightMatch(result.cause, query),
                            donationsEnabled: highlightMatch(
                                result.donationsEnabled ? "Yes" : "No",
                                query
                            ),
                            city: highlightMatch(result.city, query),
                            state: highlightMatch(result.state, query),
                            nteeCode: highlightMatch(result.nteeCode, query),
                            description: highlightMatch(
                                result.description,
                                query
                            ),
                        }}
                    />
                );

            case "Volunteer Opportunity":
                return (
                    <VolunteerCard
                        key={result.id}
                        volunteer={{
                            ...result,
                            name: highlightMatch(result.name, query),
                            event_name: highlightMatch(
                                result.event_name,
                                query
                            ),
                            location: highlightMatch(result.location, query),
                            cause: highlightMatch(result.cause, query),
                            age_limit: highlightMatch(
                                String(result.age_limit),
                                query
                            ),
                            duration_minutes: highlightMatch(
                                result.duration_minutes,
                                query
                            ),
                            date: highlightMatch(result.date, query),
                            time: highlightMatch(result.time, query),
                            day_abbr: highlightMatch(result.day_abbr, query),
                            month: highlightMatch(String(result.month), query),
                            year: highlightMatch(String(result.year), query),
                        }}
                    />
                );

            case "Food Bank":
                return (
                    <FoodBankCard
                        key={result.id}
                        support={{
                            ...result,
                            name: highlightMatch(String(result[1]), query),
                            distance: highlightMatch(String(result[3]), query),
                            city: highlightMatch(String(result[6]), query),
                            state: highlightMatch(String(result[7]), query),
                            zip: highlightMatch(String(result[8]), query),
                            foodbankType: highlightMatch(
                                String(result[10]),
                                query
                            ),
                        }}
                    />
                );

            default:
                return null;
        }
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    const totalPages = Math.ceil(results.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentItems = results.slice(startIndex, startIndex + itemsPerPage);

    return (
        <div className="container my-4" style={{ paddingTop: "70px" }}>
            <h1 className="text-center mb-4">Search</h1>
            <form onSubmit={handleSearch} className="mb-4">
                <div className="input-group">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search for nonprofits, volunteer opportunities, or food banks..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                    <button type="submit" className="btn btn-primary">
                        Search
                    </button>
                </div>
            </form>
            {loading && <p className="text-center">Loading...</p>}
            {error && <p className="text-center text-danger">{error}</p>}
            <div>
                {currentItems.length > 0 ? (
                    <div className="row">
                        {currentItems.map((result) => (
                            <div className="col-md-4 mb-4" key={result.id}>
                                {renderCard(result)}
                            </div>
                        ))}
                    </div>
                ) : (
                    !loading && (
                        <p className="text-center text-muted">
                            No results found.
                        </p>
                    )
                )}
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
                Showing {startIndex + 1} -{" "}
                {Math.min(startIndex + itemsPerPage, results.length)} of{" "}
                {results.length} total results
            </p>
        </div>
    );
}

export default Search;
