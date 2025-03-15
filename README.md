# CharitySeek

**Canvas/Slack Group Number:** 01  

## Team Members:
- Md Rahman  
- Hanyu Wei  
- Chetan Vallepalli  
- Shaan Kumar  
- Satvik Mahendra  

## Project Name: CharitySeek

### Proposed Project:
CharitySeek is a web application designed to connect individuals in Austin, Texas, with local nonprofit organizations to encourage donations, volunteering, and direct community support. The platform serves both:

- People looking to support or volunteer at local nonprofits in Austin.  
- Residents of underserved communities seeking access to nonprofit-run support programs such as food banks, shelters, and educational resources.  

Users will be able to search for Austin-area nonprofits based on cause, location, and services offered. The platform will also provide real-time details on upcoming volunteer events and locally available support programs, enabling users to engage directly with initiatives within the Austin community.

---
## Phase 2
Phase II involved integrating our website with a backend database to get information about nonprofits, volunteer opportunities, and food banks. We used publicly available REST APIs as well as web scraping to acquire the data we needed. On the frontend, we displayed this information and implemented pagination for the model pages.

Phase Leader: **Shaan Kumar**
Responsibilities: Assign and manage project issues, coordinate with team, lead meetings

| Team Member   | EID | Gitlab ID | Estimated Time | Actual Time |
|---------------|-----|-----------|----------------|-------------|
| Chetan Vallepalli | cv23985 | @chetan.vallepalli | 20 hours | 20 hours |
| Md Rahman | mr62768 | @rahmanmd | 20 hours | 20 hours |
| Hanyu Wei | hw9546 | @Hanyu-W | 20 hours | 20 hours |
| Shaan Kumar| sk55838 | @shaan.kumar | 20 hours| 20 hours |
| Satvik Mahendra | sm75847 | @satvik.mahendra | 20 hours | 20 hours |

## Phase 1

[Visit CharitySeek Website](https://charityseek.me/)

[API Documentation](https://documenter.getpostman.com/view/31718291/2sAYdZvEdu)

[Gitlab Pipeline](https://gitlab.com/cs373-spring-2025-group-01/project-2-idb1/-/pipelines?page=1&scope=all)

Git SHA: `e9a38604713e13e5312f710a9f64cf498c08a53b`  
Phase leader: **Hanyu Wei**  
Responsibilities: Assign and manage project issues, coordinate with team, lead meetings

| Team Member   | EID | Gitlab ID | Estimated Time | Actual Time |
|---------------|-----|-----------|----------------|-------------|
| Chetan Vallepalli | cv23985 | @chetan.vallepalli | 10 hours | 10 hours |
| Md Rahman | mr62768 | @rahmanmd | 10 hours | 10 hours |
| Hanyu Wei | hw9546 | @Hanyu-W | 7 hours | 10 hours |
| Shaan Kumar| sk55838 | @shaan.kumar | 10 hours| 10 hours |
| Satvik Mahendra | sm75847 | @satvik.mahendra | 6 hours | 8 hours |


## Data Sources:
**All of our data sources are RESTful APIs**
- **Every.org Charity API** – Provides detailed information on nonprofits, including mission statements, locations, and financial details.  
- **ProPublica Nonprofit Explorer API** – Offers access to IRS data on nonprofits, including financial information and organizational details.  
- **City of Austin Open Data Portal** – Contains datasets of nonprofit organizations that have formal agreements with Austin Public Health for the delivery of social services within the city.  

---

## Models:

### 1. Nonprofit Organization
**Attributes:**
- Name  
- Mission Statement  
- Location (Austin neighborhood) 
- Focus Area
- Donation Support 
- Website URL  
- **Estimated Instances:** ~500 (localized to Austin)  
- **Connections:** Linked to Volunteer Opportunities and Support Programs  

**Media Types:**
- Map  
- Text Descriptions  

---

### 2. Volunteer Opportunity
**Attributes:**
- Title  
- Description  
- Location (Austin neighborhood)  
- Date & Time  
- Physical Demand
- Skill Required
- **Estimated Instances:** ~300  
- **Connections:** Linked to Nonprofit Organizations and Support Program

**Media Types:**
- Event image  
- Text Descriptions 

---

### 3. Support Program
**Attributes:**
- Program Name  
- Description  
- Type (e.g., food assistance, shelter, education)  
- Eligibility Requirements  
- Language Support
- Intensity Level
- **Estimated Instances:** ~200  
- **Connections:** Linked to Nonprofit Organizations and Volunteering Program 

**Media Types:**
- Organization Logos  
- Event Flyers  

---

## Site Capabilities:
- Search for Austin-based nonprofits by name, location, or cause.  
- Filter and sort organizations based on various attributes.  
- Discover volunteering opportunities in Austin and their details.  
- Find local nonprofit-run support programs that directly help underserved communities.  
- View nonprofit details, including mission statements and program descriptions.  

---

## Questions the Site Will Answer:
- Which nonprofits operate in Austin that align with my interests?  
- What local volunteer opportunities are available near me?  
- Where can underserved residents in Austin find food, shelter, or educational assistance?  

By focusing on Austin-specific data sources and engagement opportunities, CharitySeek ensures a highly localized experience that directly benefits both volunteers and underserved communities in Central Texas.

## Comments
Credit to Homeless Aid for the gitlab API code
