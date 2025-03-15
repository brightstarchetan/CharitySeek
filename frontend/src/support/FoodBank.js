import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SupportCard from "../components/FoodBankCard";

function FoodBank() {
    const [foodBanks, setFoodBanks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [selectedDistance, setSelectedDistance] = useState("All");
    const [selectedCity, setSelectedCity] = useState("All");
    const [selectedAmenity, setSelectedAmenity] = useState("All");
    const [selectedState, setSelectedState] = useState("All");
    const [selectedZip, setSelectedZip] = useState("All");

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
                setFoodBanks(data["foodbank:"] || []); // Corrected data extraction
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    const filteredFoodBanks = Array.isArray(foodBanks)
        ? foodBanks.filter(
              (bank) =>
                  (selectedDistance === "All" ||
                      parseFloat(bank[3]) <= parseFloat(selectedDistance)) &&
                  (selectedCity === "All" || bank[6] === selectedCity) &&
                  (selectedAmenity === "All" || bank[10] === selectedAmenity) &&
                  (selectedState === "All" || bank[7] === selectedState) &&
                  (selectedZip === "All" || bank[8].toString() === selectedZip)
          )
        : [];

    // Pagination Logic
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
                <div className="col-md-2">
                    <label className="form-label text-nowrap">
                        Filter by Distance:
                    </label>
                    <select
                        className="form-select"
                        value={selectedDistance}
                        onChange={(e) => setSelectedDistance(e.target.value)}
                    >
                        <option value="All">All</option>
                        <option value="1">1 Mile</option>
                        <option value="5">5 Miles</option>
                        <option value="10">10 Miles</option>
                        <option value="20">20 Miles</option>
                    </select>
                </div>

                <div className="col-md-2">
                    <label className="form-label text-nowrap">
                        Filter by City:
                    </label>
                    <select
                        className="form-select"
                        value={selectedCity}
                        onChange={(e) => setSelectedCity(e.target.value)}
                    >
                        <option value="All">All</option>
                        <option value="Austin">Austin</option>
                        <option value="Round Rock">Round Rock</option>
                        <option value="Pflugerville">Pflugerville</option>
                        <option value="Del Valle">Del Valle</option>
                    </select>
                </div>

                <div className="col-md-2">
                    <label className="form-label text-nowrap">
                        Filter by Amenity:
                    </label>
                    <select
                        className="form-select"
                        value={selectedAmenity}
                        onChange={(e) => setSelectedAmenity(e.target.value)}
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
                        className="form-select"
                        value={selectedState}
                        onChange={(e) => setSelectedState(e.target.value)}
                    >
                        <option value="All">All</option>
                        <option value="TX">TX</option>
                        <option value="OK">OK</option>
                        <option value="NM">NM</option>
                    </select>
                </div>

                <div className="col-md-2">
                    <label className="form-label text-nowrap">
                        Filter by Zip:
                    </label>
                    <select
                        className="form-select"
                        value={selectedZip}
                        onChange={(e) => setSelectedZip(e.target.value)}
                    >
                        <option value="All">All</option>
                        <option value="78701">78701</option>
                        <option value="78702">78702</option>
                        <option value="78703">78703</option>
                    </select>
                </div>
            </div>

            {/* Food Bank Cards */}
            <div className="row">
                {currentFoodBanks.map((bank) => (
                    <div className="col-md-4 mb-4" key={bank[0]}>
                        <SupportCard
                            support={{
                                name: bank[1],
                                distance: bank[3],
                                city: bank[6],
                                state: bank[7],
                                zip: bank[8],
                                type: bank[10],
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
