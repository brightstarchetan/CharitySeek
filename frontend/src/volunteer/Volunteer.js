import React, { useState, useEffect } from "react";
import VolunteerCard from "../components/VolunteerCard"; // Adjust the import path as needed

function Volunteer() {
    const [volunteerOpportunities, setVolunteerOpportunities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCause, setSelectedCause] = useState("All");
    const [selectedAgeLimit, setSelectedAgeLimit] = useState("All");
    const [selectedDuration, setSelectedDuration] = useState("All");
    const [selectedPositions, setSelectedPositions] = useState("All");
    const [selectedOrder, setSelectedOrder] = useState(1);

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 9;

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
                    date_obj: new Date(item[11], item[10], item[9], item[13], item[14])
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

    // Filter opportunities including search logic that safely handles null fields
    const filteredOpportunities = volunteerOpportunities.filter((opportunity) => {
        const lowerSearch = searchTerm.toLowerCase();
        const matchesSearch =
            searchTerm === "" ||
            (opportunity.name || "").toLowerCase().includes(lowerSearch) ||
            (opportunity.event_name || "").toLowerCase().includes(lowerSearch) ||
            (opportunity.location || "").toLowerCase().includes(lowerSearch) ||
            (opportunity.cause || "").toLowerCase().includes(lowerSearch);

        return (
            (selectedCause === "All" || opportunity.cause === selectedCause) &&
            (selectedAgeLimit === "All" ||
                (selectedAgeLimit === "Family Friendly" && opportunity.age_category === "Family Friendly") ||
                (opportunity.age_category === "Restricted" && opportunity.min_age <= parseInt(selectedAgeLimit))) &&
            (selectedDuration === "All" ||
                (opportunity.duration_minutes !== null && opportunity.duration_minutes <= parseInt(selectedDuration))) &&
            (selectedPositions === "All" ||
                (opportunity.positions_remaining !== null && opportunity.positions_remaining >= parseInt(selectedPositions))) &&
            matchesSearch
        );
    }).sort((a, b) => (a.date_obj - b.date_obj) * selectedOrder);

    const totalPages = Math.ceil(filteredOpportunities.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentItems = filteredOpportunities.slice(startIndex, startIndex + itemsPerPage);

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <div className="container my-4" style={{ paddingTop: "70px" }}>
            <h1 className="text-center mb-4">Volunteer Opportunities</h1>

            {/* Filtering Section */}
            <div className="row mb-4">
                {/* Search Bar */}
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
                    <label className="form-label text-nowrap">Filter by Focus Area:</label>
                    <select
                        className="form-select rounded"
                        value={selectedCause}
                        onChange={(e) => setSelectedCause(e.target.value)}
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
                    <label className="form-label text-nowrap">Filter by Age Limit:</label>
                    <select
                        className="form-select rounded"
                        value={selectedAgeLimit}
                        onChange={(e) => setSelectedAgeLimit(e.target.value)}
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
                    <label className="form-label text-nowrap">Filter by Duration:</label>
                    <select
                        className="form-select rounded"
                        value={selectedDuration}
                        onChange={(e) => setSelectedDuration(e.target.value)}
                    >
                        <option value="All">All</option>
                        <option value="1">1 minute</option>
                        <option value="5">5 minutes</option>
                        <option value="10">10 minutes</option>
                        <option value="15">15 minutes</option>
                        <option value="30">30 minutes</option>
                        <option value="60">1 hour</option>
                        <option value="120">2 hours</option>
                    </select>
                </div>

                <div className="col-md-2">
                    <label className="form-label text-nowrap">Filter by Positions Remaining:</label>
                    <select
                        className="form-select rounded"
                        value={selectedPositions}
                        onChange={(e) => setSelectedPositions(e.target.value)}
                    >
                        <option value="All">All</option>
                        <option value="1">1 position</option>
                        <option value="5">5 positions</option>
                        <option value="10">10 positions</option>
                        <option value="15">15 positions</option>
                        <option value="30">30 positions</option>
                        <option value="60">60 positions</option>
                    </select>
                </div>

                <div className="col-md-2">
                    <label className="form-label text-nowrap">Sort by Date:</label>
                    <select
                        className="form-select rounded"
                        value={selectedOrder}
                        onChange={(e) => setSelectedOrder(Number(e.target.value))}
                    >
                        <option value="1">Ascending</option>
                        <option value="-1">Descending</option>
                    </select>
                </div>
            </div>

            {/* Volunteer Cards */}
            <div className="row">
                {currentItems.map((opportunity) => (
                    <div className="col-md-4 mb-4" key={opportunity.id}>
                        <VolunteerCard volunteer={opportunity} />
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
                            className={`page-item ${currentPage === index + 1 ? "active" : ""}`}
                        >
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

            {/* Results Counter */}
            <p className="text-center mt-4">
                Showing {startIndex + 1} - {Math.min(startIndex + itemsPerPage, filteredOpportunities.length)} of {filteredOpportunities.length} total results
            </p>

        </div>
    );
}

export default Volunteer;
