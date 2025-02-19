import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const charities = [
    {
      image: "/media/charity_image_home.jpg",
      path: "/nonprofit",
      name: "Nonprofit Organizations",
    },
    {
      image: "https://via.placeholder.com/150",
      path: "/volunteer",
      name: "Volunteer Opportunities",
    },
    {
      image: "https://via.placeholder.com/150",
      path: "/support",
      name: "Support Groups",
    },
  ];

  return (
    <div className="home">
      <h1 className="title">CharitySeek</h1>
      <h2 className="welcome">Welcome to CharitySeek, the simplest way to find charities for causes you care about!</h2>
      
      <div className="charity-container">
        {charities.map((charity, index) => (
          <div key={index} className="charity-card">
            <Link to={charity.path}>
              <img src={charity.image} alt={charity.name} className="charity-image" />
            </Link>
            <h3>{charity.name}</h3> 
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
