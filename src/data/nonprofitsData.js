const nonprofits = [
    {
      name: "Central Texas Food Bank",
      image: process.env.PUBLIC_URL + "/media/centralTexasFoodBank_nonprofit_image.png",
      mission: "To nourish hungry people and lead the community in the fight against hunger.",
      location: "East Austin",
      address: "6500 Metropolis Drive, Austin, TX 78744",
      phone: "(512) 282-2111",
      website: "https://www.centraltexasfoodbank.org",
      services: [
        "Food distribution",
        "SNAP assistance",
        "Nutrition education",
        "Culinary training program"
      ],
      events: [
        { name: "Moveable Festival 2025", date: "Feb 22, 2025" },
        { name: "Austin CROP Hunger Walk", date: "Mar 02, 2025" }
      ],
      donation: "Yes",
      focusArea: "Hunger Relief & Food Security",
      id: 0
    },
    {
      name: "Helping Hand Home",
      image: process.env.PUBLIC_URL + "/media/HelpingHand_nonprofit_image.png",
      mission: "To bring hope and healing to children and families through therapeutic care.",
      location: "South Austin",
      address: "3804 Avenue B, Austin, TX 78751",
      phone: "(512) 459-3353",
      website: "https://helpinghandhome.org",
      services: [
        "Emergency shelter",
        "Foster care & adoption services",
        "Therapeutic treatment",
        "Family support programs"
      ],
      events: [
        { name: "Giving Tuesday – Give Hope & Healing", date: "Dec 3, 2025" }
      ],
      donation: "Yes",
      focusArea: "Child Welfare & Trauma Recovery",
      id: 1
    },
    {
      name: "Austin Habitat for Humanity",
      image: process.env.PUBLIC_URL + "/media/HabitatHumanity_nonprofit_image.png",
      mission: "Bringing people together to build homes, communities, and hope.",
      location: "Austin",
      address: "500 W Ben White Blvd, Austin, TX 78704",
      phone: "(512) 472-8788",
      website: "https://austinhabitat.org/",
      services: [
        "Affordable homeownership",
        "Home repairs",
        "Financial counseling",
        "Volunteer opportunities"
      ],
      events: [
        { name: "40th Anniversary Bash", date: "May 3, 2025" }
      ],
      donation: "No",
      focusArea: "Affordable Housing & Community Development",
      id: 2
    }
  ];
  
  export default nonprofits;
  