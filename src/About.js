import React from "react";
import "./About.css";

function About() {
  return (
    <div>
      <div className="about">
        <h1>About CharitySeek</h1>
        <p>We aim to connect charities with those in need.</p>
      </div>

      <div className="team-container">
        <div className="team-member">
          <h1>Chetan</h1>
          <img src="" alt="Chetan image" />
          <p>Hi, my name is Chetan</p>
        </div>

        <div className="team-member">
          <h1>Md</h1>
          <p>Hi, my name is Md</p>
        </div>

        <div className="team-member">
          <h1>Hanyu</h1>
          <p>Hi, my name is Hanyu</p>
        </div>

        <div className="team-member">
          <h1>Shaan</h1>
          <p>Hi, my name is Shaan</p>
        </div>

        <div className="team-member">
          <h1>Satvik</h1>
          <p>Hi, my name is Satvik</p>
        </div>
      </div>
    </div>
  );
}

export default About;
