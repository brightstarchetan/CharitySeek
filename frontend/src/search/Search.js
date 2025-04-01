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

                if (item.type === "Nonprofit") {
                    // Nonprofit scoring
                    const {
                        name,
                        cause,
                        donationsEnabled,
                        city,
                        state,
                        nteeCode,
                    } = item;
                    const searchableText =
                        `${name} ${cause} ${donationsEnabled} ${city} ${state} ${nteeCode}`.toLowerCase();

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
                } else if (item.type === "Food Bank") {
                    // Food Bank scoring
                    const { name, distance, city, state, zip, foodbankType } =
                        item;
                    const searchableText =
                        `${name} ${distance} ${city} ${state} ${zip} ${foodbankType}`.toLowerCase();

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
                } else if (item.type === "Volunteer Opportunity") {
                    // Volunteer Opportunity scoring
                    const {
                        name,
                        positions_remaining,
                        age_limit,
                        duration_minutes,
                        date,
                        cause,
                    } = item;
                    const searchableText =
                        `${name} ${positions_remaining} ${age_limit} ${duration_minutes} ${date} ${cause}`.toLowerCase();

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
                }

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

    const highlightMatch = (text, query) => {
        if (!query || !text) {
            return text;
        }

        // Ensure text is a string before calling split
        if (typeof text !== "string") {
            text = String(text); // Convert to string if it's not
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

    const renderCard = (result) => {
        switch (result.type) {
            case "Nonprofit":
                return (
                    <NonprofitCard
                        key={result.id}
                        nonprofit={{
                            id: result.id,
                            name: highlightMatch(result.name, query),
                            cause: highlightMatch(result.cause, query),
                            donationsEnabled: highlightMatch(
                                result.donationsEnabled,
                                query
                            ),
                            city: highlightMatch(result.city, query),
                            state: highlightMatch(result.state, query),
                            nteeCode: highlightMatch(result.nteeCode, query),
                            description: result.description,
                            imageUrl: result.imageUrl,
                            website: result.website,
                        }}
                    />
                );
            case "Volunteer Opportunity":
                return (
                    <VolunteerCard
                        key={result.id}
                        volunteer={{
                            id: result.id,
                            url: result.url,
                            name: highlightMatch(result.name, query),
                            date: highlightMatch(result.date, query),
                            time: result.time,
                            positions: highlightMatch(result.positions, query),
                            age_limit: highlightMatch(result.age_limit, query),
                            cause: highlightMatch(result.cause, query),
                            day_abbr: result.day_abbr,
                            day_num: result.day_num,
                            month: highlightMatch(result.month, query),
                            year: highlightMatch(result.year, query),
                            weekday_num: result.weekday_num,
                            start_hour: result.start_hour,
                            start_minute: result.start_minute,
                            end_hour: result.end_hour,
                            end_minute: result.end_minute,
                            timezone: result.timezone,
                            duration_minutes: highlightMatch(
                                result.duration_minutes,
                                query
                            ),
                            positions_remaining: highlightMatch(
                                result.positions_remaining,
                                query
                            ),
                            age_category: highlightMatch(
                                result.age_category,
                                query
                            ),
                            min_age: highlightMatch(result.min_age, query),
                            event_name: highlightMatch(
                                result.event_name,
                                query
                            ),
                            location: result.location,
                            image: result.image,
                        }}
                    />
                );
            case "Food Bank":
                return (
                    <FoodBankCard
                        key={result.id}
                        support={{
                            id: result.id,
                            name: highlightMatch(result.name, query),
                            distance: highlightMatch(result.distance, query),
                            city: highlightMatch(result.city, query),
                            state: highlightMatch(result.state, query),
                            zip: highlightMatch(result.zip, query),
                            foodbankType: highlightMatch(
                                result.foodbankType,
                                query
                            ),
                            mapUrl: result.mapUrl,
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
