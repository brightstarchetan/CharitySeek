import React from "react";
import "./NonProfit.css";
import { Link } from "react-router-dom";


function NonProfit() {
 const nonprofits = [
   {
     name: "Central Texas Food Bank",
     mission: "Hunger",
     location: "East Austin",
     established: "1982",
     website: "https://www.centraltexasfoodbank.org",
     size: "Medium",
     support: "Food Assistance Program",
     volunteer: "Food Distribution Volunteer",
     id: 0,
   },
   {
     name: "Helping Hand Home",
     mission: "Shelter",
     location: "South Austin",
     established: "1893",
     website: "https://helpinghandhome.org",
     size: "Medium",
     support: "Emergency Shelter Program",
     volunteer: "Shelter Support Assistant",
     id: 1,
   },
   {
     name: "Austin Habitat for Humanity",
     mission: "Shelter",
     location: "Austin",
     established: "1985",
     website: "https://austinhabitat.org/",
     size: "Medium",
     support: "Affordable Housing Program",
     volunteer: "Home Construction Volunteer",
     id: 2,
   },
 ];


 return (
   <div className="nonprofit">
     <h1>Nonprofit Organizations</h1>


     <div className="grid-container">
       {nonprofits.map((org) => (
         <div className="card" key={org.id}>
           <Link to={`/nonprofit/${org.id}`}>
             <h2>{org.name}</h2>
           </Link>


           <p>
             <strong>Mission:</strong> {org.mission}
           </p>
           <p>
             <strong>Location:</strong> {org.location}
           </p>
           <p>
             <strong>Established:</strong> {org.established}
           </p>
           <p>
             <strong>Size:</strong> {org.size}
           </p>
           <p>
             <strong>Website:</strong>{" "}
             <a href={org.website} target="_blank" rel="noopener noreferrer">
               {org.website}
             </a>
           </p>
           <p>
             <strong>Associated Support:</strong> {org.support}
           </p>
           <p>
             <strong>Associated Volunteering:</strong> {org.volunteer}
           </p>
         </div>
       ))}
     </div>
   </div>
 );
}


export default NonProfit;