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

[Test Endpoint](https://api.charityseek.me/test)

---

## Phase 4
Phase IV involved making visualizations for our website and for our assigned group.

Phase Leader: **Chetan Vallepalli**
Responsibilities: Assign and manage project issues, coordinate with team, lead meetings

| Team Member   | EID | Gitlab ID | Estimated Time | Actual Time |
|---------------|-----|-----------|----------------|-------------|
| Chetan Vallepalli | cv23985 | @chetan.vallepalli | 8 hours | 8 hours |
| Md Rahman | mr62768 | @rahmanmd | 8 hours | 8 hours |
| Hanyu Wei | hw9546 | @Hanyu-W | 10 hours | 8 hours |
| Shaan Kumar| sk55838 | @shaan.kumar | 8 hours| 8 hours |
| Satvik Mahendra | sm75847 | @satvik.mahendra | 8 hours | 8 hours |

Git SHA: `7fcbc7647d16a6a1e377dadda2057937f40016a5`


## Phase 3
Phase III involved making search functionality on the website, along with adding filtering and sorting.

Phase Leader: **Md Rahman**
Responsibilities: Assign and manage project issues, coordinate with team, lead meetings

| Team Member   | EID | Gitlab ID | Estimated Time | Actual Time |
|---------------|-----|-----------|----------------|-------------|
| Chetan Vallepalli | cv23985 | @chetan.vallepalli | 10 hours | 12 hours |
| Md Rahman | mr62768 | @rahmanmd | 10 hours | 12 hours |
| Hanyu Wei | hw9546 | @Hanyu-W | 8 hours | 12 hours |
| Shaan Kumar| sk55838 | @shaan.kumar | 10 hours| 12 hours |
| Satvik Mahendra | sm75847 | @satvik.mahendra | 8 hours | 12 hours |

Git SHA: `56a3c69223f8318f932087b5856cf152a695f5f8`

## Phase 2
Phase II involved integrating our website with a backend database to get information about nonprofits, volunteer opportunities, and food banks. We used publicly available REST APIs as well as web scraping to acquire the data we needed. On the frontend, we displayed this information and implemented pagination for the model pages.

Phase Leader: **Shaan Kumar**
Responsibilities: Assign and manage project issues, coordinate with team, lead meetings

| Team Member   | EID | Gitlab ID | Estimated Time | Actual Time |
|---------------|-----|-----------|----------------|-------------|
| Chetan Vallepalli | cv23985 | @chetan.vallepalli | 14 hours | 20 hours |
| Md Rahman | mr62768 | @rahmanmd | 12 hours | 20 hours |
| Hanyu Wei | hw9546 | @Hanyu-W | 16 hours | 20 hours |
| Shaan Kumar| sk55838 | @shaan.kumar | 12 hours| 20 hours |
| Satvik Mahendra | sm75847 | @satvik.mahendra | 12 hours | 20 hours |

Git SHA: `9606e7c0af513b2e2db0e0650883355d471ef501`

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
- **Every.org Charity API** – Provides detailed information on nonprofits 
- **ProPublica Nonprofit Explorer API** – Offers access to IRS data on nonprofits, including financial information and organizational details.  
- **City of Austin Open Data Portal** – Contains datasets of nonprofit organizations that have formal agreements with Austin Public Health for the delivery of social services within the city.  

---

## Models:

### 1. Nonprofit Organization
**Attributes:**
- Cause  
- Donations Enabled  
- City  
- State  
- NTEE Code
- **Estimated Instances:** ~70  
- **Connections:** Linked to Nonprofit Organizations and Volunteering Program 


---

### 2. Volunteer Opportunity
**Attributes:**
- Positions Remaining  
- Age Limit  
- Duration 
- Date
- Cause
- **Estimated Instances:** ~100  
- **Connections:** Linked to Nonprofit Organizations and Support Program

**Media Types:**
- Event image  
- Text Descriptions 
- Website link

---

### 3. Food Banks
**Attributes:**
- Distance to UT  
- City  
- State  
- Zip  
- Type of Support
- **Estimated Instances:** ~200  
- **Connections:** Linked to Nonprofit Organizations and Volunteering Program 

**Media Types:**
- Map image  
- Website link  
- Text descriptions

---

## Site Capabilities:
- Search for nonprofits by name, location, or cause.  
- Filter and sort organizations based on various attributes.  
- Discover volunteering opportunities in Austin and their details.  
- Find local food banks that directly help underserved communities.  
- View nonprofit details

---

## Questions the Site Will Answer:
- Which nonprofits operate in Austin that align with my interests?  
- What local volunteer opportunities are available near me?  
- Where can underserved residents in Austin find food, shelter, or educational assistance?  

By focusing on Austin-specific data sources and engagement opportunities, CharitySeek ensures a highly localized experience that directly benefits both volunteers and underserved communities in Central Texas.

## Comments
Credit to Homeless Aid for the gitlab API code
