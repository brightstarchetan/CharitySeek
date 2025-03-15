import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

function FoodBankDetails() {
  const { id } = useParams();       // e.g. /foodbank/2000
  const [foodBank, setFoodBank] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`https://api.charityseek.me/api/foodbank/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch food bank details");
        }
        return response.json();
      })
      .then((data) => {
        if (data["foodbank:"] && data["foodbank:"].length > 0) {
          // The first (and only) item is an array
          const item = data["foodbank:"][0];

          const formattedBank = {
            id: item[0],
            name: item[1],
            website: item[2],
            distance: item[3],
            street: item[4],
            // item[5] might be some integer – if you want it, rename it
            city: item[6],
            state: item[7],
            zip: item[8],
            bigDescription: item[9], // the multiline text block
            type: item[10],          // "Groceries" or "Hot Meal"
            cause: item[11],         // "hunger"
            mapImage: item[12],      // that static map link, if desired
          };

          setFoodBank(formattedBank);
        } else {
          throw new Error("No food bank data found.");
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching food bank details:", err);
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading)   return <p>Loading...</p>;
  if (error)     return <p>Error: {error}</p>;
  if (!foodBank) return <p>No food bank data found</p>;

  return (
    <div className="container my-4" style={{ paddingTop: "70px" }}>
      <Link to="/foodbank" className="btn btn-secondary mb-3">
        &larr; Back to Food Banks
      </Link>

      <div className="card mx-auto shadow-sm" style={{ maxWidth: "800px" }}>
        <div className="card-body">
          <h2 className="card-title">{foodBank.name}</h2>

          {/* Possibly show website as a link */}
          <p>
            <strong>Website:</strong>{" "}
            <a href={foodBank.website} target="_blank" rel="noopener noreferrer">
              {foodBank.website}
            </a>
          </p>

          <p>
            <strong>Distance from UT:</strong> {foodBank.distance} miles
          </p>
          <p>
            <strong>Address:</strong> {foodBank.street}, {foodBank.city}, {foodBank.state} {foodBank.zip}
          </p>

          {/* The large multiline description (whiteSpace: "pre-line") helps preserve line breaks */}
          <p style={{ whiteSpace: "pre-line" }}>
            <strong>Description:</strong> {foodBank.bigDescription}
          </p>

          <p>
            <strong>Type:</strong> {foodBank.type}
          </p>
          <p>
            <strong>Cause:</strong> {foodBank.cause}
          </p>

          {/* If you want to show the static map image */}
          {foodBank.mapImage && (
            <div className="text-center">
              <img
                src={foodBank.mapImage}
                alt="Map preview"
                className="img-fluid mt-3"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default FoodBankDetails;
