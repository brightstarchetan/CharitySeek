import React from "react";
import { useParams } from "react-router-dom";

const nonprofits = [
    {
      name: "Central Texas Food Bank",
      mission: "To fight hunger and nourish our community.",
      location: "East Austin",
      website: "https://www.centraltexasfoodbank.org",
      id: 0
    },
    {
      name: "Helping Hands Shelter",
      mission: "Providing emergency shelter and resources to families in need.",
      location: "South Austin",
      website: "https://helpinghandhome.org",
      id: 1
    },
    {
      name: "Austin Habitat for Humanity",
      mission: "Aims to bring people toegther to build homes, communities, and hope.",
      location: "Austin",
      website: "https://austinhabitat.org/",
      id: 2
    },
  ];

const NonprofitDetails = () => {
    const { id } = useParams();
    const nonprofit = nonprofits[id];

    return (
        <div>
            <h1>{nonprofit.name}</h1>
        </div>
    );
};

export default NonprofitDetails;
