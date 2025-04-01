import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import FoodBankCard from "../components/FoodBankCard";

function FoodBank() {
    const [foodBanks, setFoodBanks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Search and filter states
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedDistance, setSelectedDistance] = useState("All");
    const [selectedCity, setSelectedCity] = useState("All");
    const [selectedAmenity, setSelectedAmenity] = useState("All");
    const [selectedState, setSelectedState] = useState("All");
    const [selectedZip, setSelectedZip] = useState("All");

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 9;

    useEffect(() => {
        fetch("https://api.charityseek.me/api/foodbank")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch data");
                }
                return response.json();
            })
            .then((data) => {
                console.log("API Data:", data); // Debugging
                setFoodBanks(
                    data["foodbank:"].map((bank) => ({
                        ...bank,
                        foodbankType: bank[10], // Ensure foodbankType is correctly mapped
                    })) || []
                ); // Corrected data extraction
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    // Highlight function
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

    // Include distance (bank[3]) in the match-count checks
    const filteredFoodBanks = Array.isArray(foodBanks)
        ? foodBanks
              .map((bank) => {
                  const lowerSearch = searchTerm.toLowerCase().trim();
                  const tokens = lowerSearch.split(/\s+/).filter(Boolean);
                  let matchCount = 0;

                  tokens.forEach((token) => {
                      // name => bank[1]
                      if ((bank[1] || "").toLowerCase().includes(token))
                          matchCount++;
                      // distance => bank[3], convert to string
                      if (
                          (bank[3]
                              ? bank[3].toString().toLowerCase()
                              : ""
                          ).includes(token)
                      )
                          matchCount++;
                      // city => bank[6]
                      if ((bank[6] || "").toLowerCase().includes(token))
                          matchCount++;
                      // state => bank[7]
                      if ((bank[7] || "").toLowerCase().includes(token))
                          matchCount++;
                      // zip => bank[8]
                      if (
                          (bank[8]
                              ? bank[8].toString().toLowerCase()
                              : ""
                          ).includes(token)
                      )
                          matchCount++;
                      // amenity => bank[10]
                      if ((bank[10] || "").toLowerCase().includes(token))
                          matchCount++;
                  });

                  return { ...bank, matchCount };
              })
              .filter((bank) => {
                  const matchesDistance =
                      selectedDistance === "All" ||
                      parseFloat(bank[3]) <= parseFloat(selectedDistance);
                  const matchesCity =
                      selectedCity.toLowerCase() === "all" ||
                      (bank[6] || "").toLowerCase() ===
                          selectedCity.toLowerCase() ||
                      selectedCity === "";
                  const matchesAmenity =
                      selectedAmenity === "All" || bank[10] === selectedAmenity;
                  const matchesState =
                      selectedState === "All" || bank[7] === selectedState;
                  const matchesZip =
                      selectedZip === "All" ||
                      (bank[8] ? bank[8].toString() : "").toLowerCase() ===
                          selectedZip.toLowerCase() ||
                      selectedZip === "";

                  // If user typed a searchTerm, item must have matchCount > 0
                  const passesSearch =
                      searchTerm.trim() === "" ? true : bank.matchCount > 0;

                  return (
                      matchesDistance &&
                      matchesCity &&
                      matchesAmenity &&
                      matchesState &&
                      matchesZip &&
                      passesSearch
                  );
              })
              // Sort descending by matchCount (so more token matches come first)
              .sort((a, b) => b.matchCount - a.matchCount)
        : [];

    // Pagination
    const totalPages = Math.ceil(filteredFoodBanks.length / itemsPerPage);
    const indexOfLastFoodBank = currentPage * itemsPerPage;
    const indexOfFirstFoodBank = indexOfLastFoodBank - itemsPerPage;
    const currentFoodBanks = filteredFoodBanks.slice(
        indexOfFirstFoodBank,
        indexOfLastFoodBank
    );

    const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <div className="container my-4" style={{ paddingTop: "70px" }}>
            <h1 className="text-center mb-4">Food Banks</h1>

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
                        onChange={(e) => {
                            setSearchTerm(e.target.value);
                            setCurrentPage(1);
                        }}
                    />
                </div>

                <div className="col-md-2">
                    <label className="form-label text-nowrap">
                        Filter by Distance:
                    </label>
                    <select
                        className="form-select rounded"
                        value={selectedDistance}
                        onChange={(e) => setSelectedDistance(e.target.value)}
                    >
                        <option value="All">All</option>
                        <option value="1">1 mile</option>
                        <option value="5">5 miles</option>
                        <option value="10">10 miles</option>
                        <option value="25">25 miles</option>
                        <option value="100">100 miles</option>
                        <option value="250">250 miles</option>
                        <option value="500">500 miles</option>
                    </select>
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
                        Filter by Amenity:
                    </label>
                    <select
                        className="form-select rounded"
                        value={selectedAmenity}
                        onChange={(e) => {
                            setSelectedAmenity(e.target.value);
                            setCurrentPage(1);
                        }}
                    >
                        <option value="All">All</option>
                        <option value="Groceries">Groceries</option>
                        <option value="Hot Meal">Hot Meal</option>
                    </select>
                </div>

                <div className="col-md-2">
                    <label className="form-label text-nowrap">
                        Filter by State:
                    </label>
                    <select
                        className="form-select rounded"
                        value={selectedState}
                        onChange={(e) => {
                            setSelectedState(e.target.value);
                            setCurrentPage(1);
                        }}
                    >
                        <option value="All">All</option>
                        <option value="TX">TX</option>
                        <option value="LA">LA</option>
                        <option value="OK">OK</option>
                        <option value="NM">NM</option>
                    </select>
                </div>

                <div className="col-md-2">
                    <label className="form-label text-nowrap">
                        Filter by Zip:
                    </label>
                    <input
                        type="text"
                        className="form-input rounded"
                        value={selectedZip}
                        onChange={(e) => {
                            setSelectedZip(e.target.value);
                            setCurrentPage(1);
                        }}
                    />
                </div>
            </div>

            {/* Food Bank Cards */}
            <div className="row">
                {currentFoodBanks.map((bank) => (
                    <div className="col-md-4 mb-4" key={bank[0]}>
                        <FoodBankCard
                            support={{
                                id: bank[0],
                                // Convert each field to string before highlighting
                                name: highlightMatch(
                                    String(bank[1] || ""),
                                    searchTerm
                                ),
                                distance: highlightMatch(
                                    String(bank[3] || ""),
                                    searchTerm
                                ),
                                city: highlightMatch(
                                    String(bank[6] || ""),
                                    searchTerm
                                ),
                                state: highlightMatch(
                                    String(bank[7] || ""),
                                    searchTerm
                                ),
                                zip: highlightMatch(
                                    String(bank[8] || ""),
                                    searchTerm
                                ),
                                foodbankType: highlightMatch(
                                    String(bank[10] || ""),
                                    searchTerm
                                ),
                                mapUrl: bank[12],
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
                Showing {indexOfFirstFoodBank + 1} -{" "}
                {Math.min(indexOfLastFoodBank, filteredFoodBanks.length)} of{" "}
                {filteredFoodBanks.length} total results
            </p>
        </div>
    );
}

export default FoodBank;
