import React from "react";
import "./NonProfit.css";


function NonProfit() {
 // Example data for 3 nonprofit organizations
 const nonprofits = [
   {
     name: "Central Texas Food Bank",
     mission: "To fight hunger and nourish our community.",
     location: "East Austin",
     website: "https://www.centraltexasfoodbank.org",
   },
   {
     name: "Helping Hands Shelter",
     mission: "Providing emergency shelter and resources to families in need.",
     location: "South Austin",
     website: "https://helpinghandhome.org",
   },
   {
     name: "Austin Habitat for Humanity",
     mission: "Aims to bring people toegther to build homes, communities, and hope.",
     location: "Austin",
     website: "https://austinhabitat.org/",
   },
 ];


 return (
   <div className="nonprofit">
     <h1>Nonprofit Organizations</h1>


     <div className="grid-container">
       {nonprofits.map((org, index) => (
         <div className="card" key={index}>
           <h2>{org.name}</h2>
           <p><strong>Mission:</strong> {org.mission}</p>
           <p><strong>Location:</strong> {org.location}</p>
           <p>
             <strong>Website:</strong>{" "}
             <a href={org.website} target="_blank" rel="noopener noreferrer">
               {org.website}
             </a>
           </p>
         </div>
       ))}
     </div>
   </div>
 );
}


export default NonProfit;