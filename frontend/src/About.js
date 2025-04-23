// Credit to Homeless Aid for the gitlab API code

import React, { useState, useEffect } from "react";
import AboutCard from "./components/AboutCard"; // Adjust the import path as needed

function About() {
    const projectToken = "glpat-CqHb25BGG2CXmp-wej5t";
    const projectId = encodeURIComponent("67036822");

    const teamMembers = [
        {
            name: "Hanyu Wei",
            username: ["Hanyu Wei", "Hanyu-W"],
            photo: "https://miro.medium.com/v2/resize:fit:800/format:webp/1*coq0e8f4Z5gktOjjJ7d9oQ.jpeg",
            bio: "Sophomore year CS Major at The University of Texas at Austin",
            responsibilities: "Full stack, API development",
        },
        {
            name: "Chetan Vallepalli",
            username: ["brightstarchetan", "chetan.vallepalli"],
            photo: "https://miro.medium.com/v2/resize:fit:894/format:webp/1*KOaOjzim8OLlsVHhhTkAkQ.jpeg",
            bio: "Sophomore year Computer Science at The University of Texas at Austin",
            responsibilities: "Full stack, Instance development",
        },
        {
            name: "Md Rahman",
            username: ["Md Rahman", "Md", "rahmanmd"],
            photo: "https://miro.medium.com/v2/resize:fit:828/format:webp/1*W5T1dfEc6Aw9XQNofTbniw.jpeg",
            bio: "Junior year CS major, and Business minor at the University of Texas at Austin.",
            responsibilities: "Splash Page, Full Stack, Instance development",
        },
        {
            name: "Shaan Kumar",
            username: ["Shaan Kumar", "shaan.kumar"],
            photo: "https://miro.medium.com/v2/resize:fit:828/format:webp/1*K0ihObY1cerSYS8L0eD43g.png",
            bio: "Junior year CS + Math major",
            responsibilities: "Full Stack, RFP",
        },
        {
            name: "Satvik Mahendra",
            username: ["satvik.mahendra", "satvik mahendra", "smahendra14"],
            photo: "https://miro.medium.com/v2/resize:fit:530/format:webp/0*XQg9Yw6l5E_3Gu1j.png",
            bio: "Sophomore year CS major at UT Austin",
            responsibilities: "Full Stack, Technical Writing",
        },
    ];

    const [memberStats, setMemberStats] = useState({});
    const [overallStats, setOverallStats] = useState({
        commits: 0,
        issues: 0,
        unitTests: 0,
    });

    useEffect(() => {
        const initializeCounts = () => {
            const commits = {};
            const issues = {};
            const unitTests = {};
            teamMembers.forEach((member) => {
                commits[member.name] = 0;
                issues[member.name] = 0;
                unitTests[member.name] = 10;
            });
            return { commits, issues, unitTests };
        };

        const fetchCommits = async () => {
            const combinedCommits = [];
            const perPage = 100;
            for (let page = 1; page < 10; page++) {
                const response = await fetch(
                    `https://gitlab.com/api/v4/projects/${projectId}/repository/commits?per_page=${perPage}&page=${page}`
                );
                if (!response.ok) break;
                const commits = await response.json();
                if (commits.length === 0) break;
                combinedCommits.push(...commits);
            }
            return combinedCommits;
        };

        /*Closed issues*/
        const fetchTotalClosedIssueCount = async () => {
            const totalClosedIssues = [];
            for (let page = 1; page < 10; page++) {
                const response = await fetch(
                    `https://gitlab.com/api/v4/projects/${projectId}/issues?page=${page}&per_page=100&state=closed`
                );
                if (!response.ok) break;
                const issues = await response.json();
                if (issues.length === 0) break;
                totalClosedIssues.push(...issues);
            }
            return totalClosedIssues;
        };

        const main = async () => {
            try {
                const {
                    commits: authorCommits,
                    issues: authorIssues,
                    unitTests: authorUnitTests,
                } = initializeCounts();
                const commits = await fetchCommits();
                const overallCommits = commits.length;
                const issues = await fetchTotalClosedIssueCount();
                const overallClosedIssues = issues.length;
                let overallUnitTests = 0;

                // Assign commits to authors
                commits.forEach((commit) => {
                    const authorName = commit.author_name;
                    teamMembers.forEach((member) => {
                        if (member.username.includes(authorName)) {
                            authorCommits[member.name]++;
                        }
                    });
                });

                issues.forEach((issue) => {
                    const closedBy = issue.closed_by?.username; // Fetch who closed the issue
                    teamMembers.forEach((member) => {
                        if (member.username.includes(closedBy)) {
                            authorIssues[member.name]++;
                        }
                    });
                });

                teamMembers.forEach((member) => {
                    overallUnitTests += authorUnitTests[member.name];
                });

                setMemberStats(
                    Object.fromEntries(
                        teamMembers.map((member) => [
                            member.name,
                            {
                                commits: authorCommits[member.name],
                                issues: authorIssues[member.name], // Now counting closed issues
                                unitTests: authorUnitTests[member.name],
                            },
                        ])
                    )
                );

                setOverallStats({
                    commits: overallCommits,
                    closedIssues: overallClosedIssues,
                    unitTests: overallUnitTests,
                });
            } catch (error) {
                console.error(error);
            }
        };
        main();
    }, []);

    return (
        <div className="team-container" style={{ paddingTop: "80px" }}>
            <h1 className="text-center mb-4">About</h1>

            <h3 className="text-center">Meet the team behind CharitySeek!</h3>

            <div className="row mx-4">
                {" "}
                {/* Added mx-4 class for horizontal margin */}
                {teamMembers.map((member) => (
                    <div className="col-md-4 mb-4">
                        <AboutCard member={member} memberStats={memberStats} />
                    </div>
                ))}
            </div>

            <h3 className="text-center">Total Team Stats:</h3>
            <p className="text-center">
                Commits: {overallStats?.commits || "loading"} | Closed Issues:{" "}
                {overallStats?.closedIssues || "loading"} | Unit Tests:{" "}
                {overallStats?.unitTests || "loading"}
            </p>
            <h2 className="text-center">About CharitySeek</h2>
            <p className="text-center">
                CharitySeek is a web application designed to bridge the gap
                between individuals who want to contribute to their community
                and nonprofit organizations that need support. The platform
                provides a centralized hub for discovering and engaging with
                nonprofits in Austin, Texas, enabling users to find
                opportunities for donations, volunteering, and accessing
                nonprofit-run support programs. Our primary audience includes
                volunteers looking for meaningful ways to give back, donors
                interested in supporting verified charities, and individuals in
                need who seek assistance through nonprofit services. By offering
                an intuitive interface and powerful search capabilities,
                CharitySeek makes it easy to explore organizations based on
                their mission, location, and services offered. The site serves
                as a valuable resource for both philanthropists and those in
                need, fostering stronger connections within the Austin
                community.
            </p>

            <h3 className="text-center">Data Integration and Tools Used</h3>
            <p className="text-center">
                CharitySeek integrates multiple data sources to provide a
                comprehensive view of nonprofit activity in Austin. Our platform
                utilizes the <strong>Every.org Charity API</strong> to access
                extensive information on nonprofit organizations, including
                mission statements, financial details, and focus areas.
                Additionally, we incorporate data scraped from the
                <strong> GivePulse </strong>website for Austin volunteer
                opportunities. Lastly, to access information about local food
                bank resources, we scraped the{" "}
                <strong>Central Texas Food Bank</strong> website to get
                information about location, type of food bank, a phone number,
                and more. We also made use of the ProPublica Nonprofit Explorer API, 
                which offers access to IRS data on nonprofits, including financial 
                information and organizational details and the City of Austin Open 
                Data Portal that has datasets of nonprofit organizations that 
                have formal agreements with Austin Public Health for the 
                delivery of social services within the city. 
            </p>
            <p className="text-center">
                Our application is built using <strong>React.js</strong> for a
                dynamic user experience, styled with <strong>Bootstrap</strong>{" "}
                to ensure responsiveness, and backed by a{" "}
                <strong>GitLab CI/CD pipeline</strong> for automated testing and
                deployment. We use <strong>Postman API collections</strong> for
                API documentation and testing, ensuring seamless data retrieval
                and integration across our various sources. This robust tech
                stack allows CharitySeek to deliver a reliable and user-friendly
                experience while maintaining up-to-date nonprofit information.
            </p>

            <h3 className="text-center">Impact of Data Integration</h3>
            <p className="text-center">
                One of the most compelling aspects of CharitySeek is its ability
                to unify disparate data sources into a single, meaningful
                ecosystem. Traditionally, information about nonprofits,
                volunteer opportunities, and food banks is scattered across
                different platforms, making it difficult for individuals to
                engage effectively with local organizations. By aggregating data
                from national, state, and city-level sources, we create a
                richer, more accessible resource that empowers users to make
                informed decisions.
            </p>
            <p className="text-center">
                A key insight from our integration is the{" "}
                <strong>
                    relationship between nonprofit services and community needs
                </strong>
                . For example, by linking volunteer opportunities with specific
                nonprofit programs, we highlight gaps where additional support
                is required, such as food distribution initiatives that lack
                sufficient volunteers. This allows donors and volunteers to
                direct their efforts where they are needed most, increasing the
                efficiency of nonprofit operations. Additionally, underserved
                residents can more easily identify and access available services
                without having to navigate multiple websites or agencies. By
                consolidating these data points into an intuitive interface,
                CharitySeek enhances the visibility and impact of nonprofit work
                in Austin, ultimately fostering a stronger sense of community
                support and engagement.
            </p>

            <div className="col-12 text-center mt-4">
                <h4>Project Links:</h4>
                <p>
                    <a href="https://documenter.getpostman.com/view/31718291/2sAYdZvEdu">
                        Postman API Documentation
                    </a>{" "}
                    |{" "}
                    <a href="https://gitlab.com/cs373-spring-2025-group-01/project-2-idb1">
                        GitLab Repository
                    </a>
                </p>
            </div>
        </div>
    );
}

export default About;
