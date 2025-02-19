import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./About.css";

// API Token
// glpat-CqHb25BGG2CXmp-wej5t
// Project Id
// 67036822

// const projectId = '67036822';
// const accessToken = "glpat-CqHb25BGG2CXmp-wej5t";

function About() {
    const projectToken = "glpat-CqHb25BGG2CXmp-wej5t";

    const projectId = encodeURIComponent("67036822");

  const teamMembers = [
    {
      name: "Hanyu Wei",
      username: ["Hanyu-W", "Hanyu Wei"],
      photo: "https://miro.medium.com/v2/resize:fit:800/format:webp/1*coq0e8f4Z5gktOjjJ7d9oQ.jpeg",
      bio: "Sophomore year CS Major at The University of Texas at Austin",
      responsibilities: "Full stack, API development",
    },
    {
      name: "Chetan Vallepalli",
      username: ["chetan.vallepalli", "brightstarchetan"],
      photo: "https://miro.medium.com/v2/resize:fit:894/format:webp/1*KOaOjzim8OLlsVHhhTkAkQ.jpeg",
      bio: "Sophomore year Computer Science at The University of Texas at Austin",
      responsibilities: "Full stack, Instance development",
    },
    {
      name: "Md Rahman",
      username: ["rahmanmd", "Md Rahman", "Md"],
      photo: "https://miro.medium.com/v2/resize:fit:828/format:webp/1*W5T1dfEc6Aw9XQNofTbniw.jpeg",
      bio: "Junior year CS major, and Business minor at the University of Texas at Austin.",
      responsibilities: "Splash Page, Full Stack, Instance development",
    },
    {
      name: "Shaan Kumar",
      username: ["shaan.kumar", "Shaan Kumar"],
      photo: "https://miro.medium.com/v2/resize:fit:640/format:webp/1*-e1selp4NMlAAjTq7G_pWA.jpeg",
      bio: "Junior year Computer Science major Business Minor at UT Austin",
      responsibilities: "Full stack, User Stories",
    },
    {
      name: "Satvik Mahendra",
      username: ["satvik.mahendra", "satvik mahendra", "smahendra14"],
      photo: "https://miro.medium.com/v2/resize:fit:530/format:webp/0*XQg9Yw6l5E_3Gu1j.png",
      bio: "2nd year CS major at UT Austin",
      responsibilities: "Full stack, Technical Writing",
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
            teamMembers.forEach((member) => {
                commits[member.name] = 0;
                issues[member.name] = 0;
            });
            return { commits, issues };
        };

        const fetchCommits = async () => {
            const combinedCommits = [];
            const perPage = 100;
            for (let page = 1; page < 10; page++) {
                const response = await fetch(
                    `https://gitlab.com/api/v4/projects/${projectId}/repository/commits?per_page=${perPage}&page=${page}`
                );
                if (!response.ok) {
                    throw new Error(
                        `GitLab commit API responded with an error on page ${page}`
                    );
                }
                const commits = await response.json();
                if (commits.length === 0) {
                    break;
                }
                combinedCommits.push(...commits);
            }
            return combinedCommits;
        };
        const mapAuthorsToCommits = (commits, authorCommits) => {
            commits.forEach((commit) => {
                // console.log(commit.author_name);
                const author = commit.author_name;
                const mappedName = teamMembers.find(
                    (member) =>
                        member.username.includes(author) ||
                        member.name === author ||
                        author.includes(member.name)
                )?.name;

                if (mappedName) {
                    authorCommits[mappedName]++;
                }
                // else {
                //   throw new Error(`Found unknown author ${author}`);
                // }
            });
        };

        const fetchTotalIssueCount = async () => {
            let total = 0;
            for (let page = 1; page < 10; page++) {
                const response = await fetch(
                    `https://gitlab.com/api/v4/projects/${projectId}/issues?page=${page}&per_page=100`
                );
                if (!response.ok) {
                    throw new Error(
                        `GitLab commit API responded with an error on page ${page}`
                    );
                }
                const issues = await response.json();
                if (issues.length === 0) {
                    break;
                }
                total += issues.length;
            }
            return total;
        };

        const fetchIssuesForMember = (member) => {
            return Promise.all(
                member.username.map((username) =>
                    fetch(
                        `https://gitlab.com/api/v4/projects/${projectId}/issues?author_username=${username}&per_page=100`
                    )
                        .then((response) => {
                            if (!response.ok) {
                                throw new Error(
                                    `GitLab issue API responded with an error for ${username}`
                                );
                            }
                            return response.json();
                        })
                        .then((issues) => issues.length)
                )
            ).then((counts) =>
                counts.reduce((total, count) => total + count, 0)
            );
        };

        const fetchAllIssues = async (authorIssues) => {
            const issuePromises = teamMembers.map((member) =>
                fetchIssuesForMember(member).then((count) => {
                    authorIssues[member.name] += count;
                })
            );
            await Promise.all(issuePromises);
        };

        const updateState = (
            overallCommits,
            overallIssues,
            authorCommits,
            authorIssues
        ) => {
            const updatedMemberStats = {};
            teamMembers.forEach((member) => {
                updatedMemberStats[member.name] = {
                    commits: authorCommits[member.name],
                    issues: authorIssues[member.name],
                    unitTests: 0,
                };
            });
            setMemberStats(updatedMemberStats);
            setOverallStats({
                commits: overallCommits,
                issues: overallIssues,
                unitTests: 0,
            });
        };

        const main = async () => {
            try {
                const { commits: authorCommits, issues: authorIssues } =
                    initializeCounts();
                const commits = await fetchCommits();
                const overallCommits = commits.length;
                mapAuthorsToCommits(commits, authorCommits);
                await fetchAllIssues(authorIssues);
                const overallIssues = await fetchTotalIssueCount();
                updateState(
                    overallCommits,
                    overallIssues,
                    authorCommits,
                    authorIssues
                );
            } catch (error) {
                console.error(error);
            }
        };

        main();
    }, []);

  return (
      <div className="team-container">
      
      {/* Team Members Section */}
        <div className="row d-flex justify-content-evenly">
          <div className="col-12">
            <h2 className="text-center">Team Members</h2>
          </div>

          {/* <div className="team-member"> */}

          {teamMembers.map((member, index) => (
            <div key={index} className="team-member col-md-4 text-center mb-4 container-fluid bg-light border rounded p-2 shadow m-2">
              <img src={member.photo} className="img-fluid rounded member-photo" alt={`${member.name} Photo`} />
              <h4>{member.name}</h4>
              <p>
                <strong>Bio:</strong> {member.bio}
              </p>
              <p>
                <strong>Major Responsibilities:</strong> {member.responsibilities}
              </p>
              <p>
                <strong>Stats:</strong>
                <br />
                Commits: {memberStats[member.name]?.commits || 0}
                <br />
                Issues: {memberStats[member.name]?.issues || 0}
                <br />
                Unit Tests: {memberStats[member.name]?.unitTests || 0}
              </p>
            </div>
          ))}
        {/* </div> */}


      {/* Overall Stats */}
      <div className="row mt-5">
      <div className="col-12 text-center">
        <h4>Total Stats:</h4>
        <p>
          Commits: {overallStats.commits} | Issues: {overallStats.issues} | Unit Tests: {overallStats.unitTests}
        </p>
      </div>
    </div>
    
    <div className="about">
      <h1>About CharitySeek</h1>
      <p>We aim to connect charities with those in need.</p>
    </div>
      </div>
    </div>
  );

}

export default About;
