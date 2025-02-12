# CharitySeek

**Canvas/Slack Group Number:** 01

## Team Members:
- Md Rahman
- Hanyu Wei
- Chetan Vallepalli
- Shaan Kumar
- Satvik Mahendra

**Project Name:** CharitySeek

---

## Proposed Project:
CharitySeek is a web application designed to connect individuals with nonprofit organizations to encourage donations, volunteering, and direct community support. 

The platform serves both:
1. People looking to support or volunteer at local nonprofits.
2. People in underserved communities seeking local resources and assistance.

Users can search for nonprofits based on cause, location, and services offered. The platform will also provide details on upcoming volunteer events and nonprofit programs that provide direct aid, such as food distribution, housing assistance, and educational programs.

---

## Data Sources (All RESTful APIs, No Web Scraping Required):
1. [Every.org Charity API](https://www.every.org/) – Provides comprehensive nonprofit data, including mission statements, locations, and financial details.
2. [VolunteerMatch API](https://www.volunteermatch.org/) – Lists volunteering opportunities by location and cause.
3. [Charity Navigator API](https://www.charitynavigator.org/) – Provides nonprofit ratings, financial health metrics, and program details.

---

## Models:

### 1. Nonprofit Organization
**Attributes:**
- Name
- Mission Statement
- Location
- Rating (from Charity Navigator)
- Website URL

**Estimated Instances:** ~2,000  
**Connections:** Linked to Volunteer Opportunities and Support Programs  
**Media Types:**
- Organization’s logo/image
- Description of impact  

### 2. Volunteer Opportunity
**Attributes:**
- Title
- Description
- Location
- Date & Time
- Associated Nonprofit

**Estimated Instances:** ~1,000  
**Connections:** Linked to Nonprofit Organizations  
**Media Types:**
- Event flyer/image
- Short event summary  

### 3. Support Program
**Attributes:**
- Program Name
- Description
- Type (e.g., food assistance, shelter, education)
- Eligibility Requirements
- Associated Nonprofit

**Estimated Instances:** ~500  
**Connections:** Linked to Nonprofit Organizations  
**Media Types:**
- Non-profit logo
- Links to apply or get more details  

---

## Site Capabilities:
- Search for nonprofits based on name, location, or cause.
- Filter and sort organizations by rating, financial transparency, or impact.
- Discover volunteering opportunities and their details.
- Find nonprofit-run programs that directly help underserved communities.
- View nonprofit details, including mission statements and program descriptions.

---

## Questions the Site Will Answer:
1. **Which nonprofits operate in my area and align with my interests?**
2. **What volunteer opportunities are available near me?**
3. **What nonprofit programs can help underserved communities with food, housing, or education?**
