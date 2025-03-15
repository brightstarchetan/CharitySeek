import React, { useState, useEffect } from "react";
import VolunteerCard from "../components/VolunteerCard"; // Adjust the import path as needed

function Volunteer() {
    const [volunteerOpportunities, setVolunteerOpportunities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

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
                    positionsRemaining: item[5],
                    ageLimit: item[6],
                    cause: item[7],
                    day: item[8],
                    dayNumber: item[9],
                    month: item[10],
                    year: item[11],
                    duration: item[19], // Assuming duration is at index 19
                    location: item[23],
                    image: item[24],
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

    const totalPages = Math.ceil(volunteerOpportunities.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentItems = volunteerOpportunities.slice(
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
                    volunteerOpportunities.length
                )}{" "}
                of {volunteerOpportunities.length} total results
            </p>
        </div>
    );
}

export default Volunteer;
