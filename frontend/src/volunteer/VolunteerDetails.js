import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

function VolunteerDetails() {
  const { id } = useParams();
  const [opportunity, setOpportunity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`https://api.charityseek.me/api/volunteer/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch opportunity details");
        }
        return response.json();
      })
      .then((data) => {
        if (data["volunteer:"] && data["volunteer:"].length > 0) {
          const item = data["volunteer:"][0];
          const formattedOpportunity = {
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
          };
          setOpportunity(formattedOpportunity);
        } else {
          throw new Error("Opportunity data not found");
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching volunteer opportunity:", error);
        setError(error.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!opportunity) return <p>No opportunity found</p>;

  return (
    <div className="container my-4" style={{ paddingTop: "70px" }}>
      <Link to="/volunteer" className="btn btn-secondary mb-3">
        &larr; Back to Opportunities
      </Link>
      
      <div className="card">
        <div className="row g-0">
          <div className="col-md-4">
            <img 
              src={opportunity.image} 
              className="img-fluid rounded-start" 
              alt={opportunity.name} 
            />
          </div>
          <div className="col-md-8">
            <div className="card-body">
              <h2 className="card-title">{opportunity.name}</h2>
              <div className="mb-3">
                <p className="card-text">
                  <strong>Date:</strong> {opportunity.date}
                </p>
                <p className="card-text">
                  <strong>Time:</strong> {opportunity.time}
                </p>
                {opportunity.duration && (
                  <p className="card-text">
                    <strong>Duration:</strong> {opportunity.duration} minutes
                  </p>
                )}
                <p className="card-text">
                  <strong>Location:</strong> {opportunity.location}
                </p>
                {opportunity.cause && (
                  <p className="card-text">
                    <strong>Cause:</strong> {opportunity.cause}
                  </p>
                )}
                {opportunity.ageLimit && (
                  <p className="card-text">
                    <strong>Age Limit:</strong> {opportunity.ageLimit}
                  </p>
                )}
                <p className="card-text">
                  <strong>Availability:</strong> {opportunity.positionsRemaining}
                </p>
              </div>
              <a href={opportunity.url} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                Sign Up
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


export default VolunteerDetails;