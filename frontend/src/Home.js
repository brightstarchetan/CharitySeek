import React from "react";
import { Link } from "react-router-dom";
import { FaSearch } from "react-icons/fa"; // Import the search icon

function Home() {
    const charities = [
        {
            image: "/media/charity_image_home.jpg",
            path: "/nonprofit",
            name: "Nonprofit Organizations",
        },
        {
            image: "/media/volunteer_image_home.png",
            path: "/volunteer",
            name: "Volunteer Opportunities",
        },
        {
            image: "/media/support_image_home.jpg",
            path: "/foodbank",
            name: "Food Banks",
        },
    ];

    return (
        <div
            className="container d-flex flex-column justify-content-center align-items-center min-vh-100"
            style={{ paddingTop: "70px" }} // Add padding to account for fixed navbar
        >
            <h1 className="display-4 text-center mt-4 fw-bold">CharitySeek</h1>
            <h2 className="h5 text-center text-muted mb-4">
                Welcome to CharitySeek, the simplest way to find charities for
                causes you care about!
            </h2>
            {/* Add the Search card */}
            <div className="col-12 mb-4">
                <Link
                    to="/search"
                    className="card text-decoration-none text-dark w-100 d-flex align-items-center justify-content-center"
                    style={{
                        borderRadius: "8px",
                        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                        height: "100px",
                        border: "4px solid #ccc", // Thicker border (4px) added here
                    }}
                >
                    <FaSearch className="me-2" size={24} />
                    <h5 className="mb-0">Search</h5>
                </Link>
            </div>

            <div className="row justify-content-center">
                {charities.map((charity, index) => (
                    <div className="col-md-4 col-sm-6 mb-4 d-flex" key={index}>
                        <Link
                            to={charity.path}
                            className="card text-decoration-none text-dark w-100"
                            style={{
                                borderRadius: "8px",
                                boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                            }}
                        >
                            <img
                                src={charity.image}
                                alt={charity.name}
                                className="card-img-top"
                                style={{
                                    borderTopLeftRadius: "8px",
                                    borderTopRightRadius: "8px",
                                }}
                            />
                            <div className="card-body text-center">
                                <h5 className="card-title">{charity.name}</h5>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Home;
