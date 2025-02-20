const supportPrograms = [
    {
      id: 0,
      programName: "Home Delivery Program",
      description: "Provides families and individuals access to essential food supplies and delivers them to their door.",
      type: "Food Assistance",
      eligibility: "Reside in Bastrop, Hays, Travis or Williamson Counties and be at or below 200% of the Federal Poverty Level.",
      associatedNonprofit: "Central Texas Food Bank",
      nonprofitId: 0,
      volunteer: "Food Distribution Volunteer",
      volunteerId: 0,
      website: "https://www.centraltexasfoodbank.org/home-delivery-program",
      image: "https://www.centraltexasfoodbank.org/sites/default/files/styles/news_hero_full/public/home%20delivery-web.jpg?itok=os1R0CPg",
      deliveryMethod: "Home Delivery",
      languageSupport: ["English", "Spanish"],
      intensityLevel: "Low", // Informational programs, occasional attendance (e.g., workshops)
    },
    {
      id: 1,
      programName: "Survivor Peer Support",
      description: "Support for survivors of violence and abuse to heal and build community networks.",
      type: "Peer Support Group",
      eligibility: "Helps survivors of Human Trafficking in the Austin area.",
      associatedNonprofit: "SAFE Alliance",
      nonprofitId: null,
      volunteer: "Support Group Assistant",
      volunteerId: null,
      website: "https://www.safeaustin.org/our-services/face-to-face-support/survivor-peer-support/",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSW-pzwRybeRZx7G7d0U_BD6YG3Fk5XsTx1aw&s",
      deliveryMethod: "In-Person & Online",
      languageSupport: ["English"],
      intensityLevel: "Medium", // Group-based, requires semi-regular attendance (e.g., peer support groups)
    },
    {
      id: 2,
      programName: "Housing and Financial Counseling",
      description: "One-on-one financial counseling for families to achieve housing stability.",
      type: "Financial Assistance",
      eligibility: "Open to residents of Austin.",
      associatedNonprofit: "Austin Habitat for Humanity",
      nonprofitId: 2,
      volunteer: "Shelter Building Volunteer",
      volunteerId: 2,
      website: "https://austinhabitat.org/programs/housing-counseling/",
      image: "https://austinhabitat.org/wp-content/uploads/workshopflyerupdatewebsite-1-768x596.png",
      deliveryMethod: "In-Person",
      languageSupport: ["English", "Spanish"],
      intensityLevel: "High", // Structured counseling, long-term commitment (e.g., financial counseling)
    },
];

export default supportPrograms;
