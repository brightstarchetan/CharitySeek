import React from "react";
import "./About.css";

// API Token
// glpat-CqHb25BGG2CXmp-wej5t

function About() {
  return (
    <div>
    <div className="about">
      <h1>About CharitySeek</h1>
      <p>We aim to connect charities with those in need.</p>
      <script>get_issue_stats();</script>
    </div>

    {/* <div className = "Chetan">
      <h1>Chetan</h1>

    </div>

    <div className = "Md">
      <h1>Md</h1>

    </div>

    <div className = "Hanyu">
      <h1>Hanyu</h1>

    </div>

    <div className = "Shaan">
      <h1>Shaan</h1>

    </div>

    <div className = "Satvik">
      <h1>Shaan</h1>

    </div> */}

    </div>
  );

}

async function get_issue_stats() {
  try {
    let response = await fetch('curl --header "PRIVATE TOKEN: glpat-CqHb25BGG2CXmp-wej5t" "https://gitlab.com/api/v4/projects/67036822/issues_statistics"');
    let responseJson = await response.json();
    const obj = JSON.parse(responseJson);
    console.log(obj);
    return obj.counts.all;
  }
  catch (error){
    console.error(error);
  }
}

export default About;
