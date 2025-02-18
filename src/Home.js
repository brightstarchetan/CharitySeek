import React from "react";
import "./Home.css";

function Home() {
  const charities = [
    {
      image: "https://via.placeholder.com/150",
      type: "Health",
      name: "Nonprofit Organizations",
      size: "Large",
    },
    {
      image: "https://via.placeholder.com/150",
      type: "Education",
      name: "Volunteer Oppurtunities",
      size: "Medium",
    },
    {
      image: "https://via.placeholder.com/150",
      type: "Environment",
      name: "Support Groups",
      size: "Small",
    },
  ];

  return (
    <div className="home">
      <h1 className="title">CharitySeek</h1>
      <h2 className="welcome">Welcome to CharitySeek, the simplest way to find charities for causes you care about!</h2>
      
      <div className="charity-container">
        {charities.map((charity, index) => (
          <div key={index} className="charity-card">
            <img src={charity.image} alt={charity.name} className="charity-image" />
            <h3>{charity.name}</h3>
            <p><strong>Type:</strong> {charity.type}</p>
            <p><strong>Size:</strong> {charity.size}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;