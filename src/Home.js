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
      image: "/media/volunteer_image_home.webp",
      path: "/volunteer",
      name: "Volunteer Opportunities",
    },
    {
      image: "/media/support_image_home.jpg",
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
          <Link to={charity.path} key={index} className="charity-card">
            <img src={charity.image} alt={charity.name} className="charity-image" />
            <h3 className="charity-name">{charity.name}</h3> {/* Name now looks like normal text */}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;
