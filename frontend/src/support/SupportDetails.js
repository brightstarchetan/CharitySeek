import React from "react";
import { useParams } from "react-router-dom";
import foodBanks from "../data/food_banks.json";

const FoodBankDetails = () => {
  const { description } = useParams(); // Changed to fetch description from URL params

  // Find food bank by description
  const foodBank = foodBanks.find(
    (fb) => fb.description.toLowerCase() === description.toLowerCase()
  );

  if (!foodBank) {
    return <h2 className="text-center">Food Bank not found</h2>;
  }

  return (
    <div className="container my-4">
      <div className="card mx-auto shadow-sm p-4" 
           style={{ maxWidth: "800px", borderRadius: "10px", background: "#f9f9f9" }}>
        <div className="card-body">
          <h1 className="card-title text-center text-dark">
            {foodBank.title}
          </h1>

          <div className="text-center my-3">
            {foodBank.image && (
              <img
                src={foodBank.image}
                alt={foodBank.title}
                className="img-fluid rounded"
                style={{ maxWidth: "400px" }}
              />
            )}
          </div>

          <p className="mb-2"><strong>Description:</strong> {foodBank.description}</p>
          <p className="mb-2"><strong>Distance from UT:</strong> {foodBank.distance_from_UT}</p>
          <p className="mb-2"><strong>Street:</strong> {foodBank.street}</p>
          <p className="mb-2"><strong>City:</strong> {foodBank.city}</p>
          <p className="mb-2"><strong>State:</strong> {foodBank.state}</p>
          <p className="mb-3"><strong>Zip Code:</strong> {foodBank.zip}</p>
        </div>
      </div>
    </div>
  );
};

export default FoodBankDetails;
