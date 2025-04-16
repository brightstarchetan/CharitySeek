import React, { useEffect, useRef, useState } from "react";
import * as d3 from "d3";

export default function NonprofitChart() {
    const svgRef = useRef();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch("https://api.charityseek.me/api/nonprofits")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch data");
                }
                return response.json();
            })
            .then((data) => {
                // Transform API data using cause field (item[14])
                const nonprofitsData = data["nonprofits:"].map((item) => ({
                    name: item[2],
                    location: item[8],
                    cause: item[15], // Use cause instead of category
                    mission:
                        item[6] || item[7] || "No mission statement available",
                }));

                // Count nonprofits by cause
                const causeCounts = {};
                nonprofitsData.forEach((org) => {
                    if (!causeCounts[org.cause]) {
                        causeCounts[org.cause] = 0;
                    }
                    causeCounts[org.cause]++;
                });

                // Convert to array for D3
                const chartData = Object.entries(causeCounts).map(
                    ([cause, count]) => ({
                        cause,
                        count,
                    })
                );

                // Set up chart dimensions
                const width = 400;
                const height = 400;
                const margin = { top: 40, right: 30, bottom: 80, left: 40 }; // Increased bottom margin
                const innerWidth = width - margin.left - margin.right;
                const innerHeight = height - margin.top - margin.bottom;

                // Clear any existing SVG
                d3.select("#nonprofit-chart").selectAll("*").remove();

                // Create SVG
                const svg = d3
                    .select("#nonprofit-chart")
                    .attr("viewBox", `0 0 ${width} ${height}`)
                    .append("g")
                    .attr(
                        "transform",
                        `translate(${margin.left},${margin.top})`
                    );

                // Create scales
                const x = d3
                    .scaleBand()
                    .domain(chartData.map((d) => d.cause))
                    .range([0, innerWidth])
                    .padding(0.3);

                const y = d3
                    .scaleLinear()
                    .domain([0, d3.max(chartData, (d) => d.count)])
                    .nice()
                    .range([innerHeight, 0]);

                // Color scale for causes
                const color = d3
                    .scaleOrdinal()
                    .domain(["community", "environment", "youth", "general"])
                    .range(["#4e79a7", "#59a14f", "#f28e2c", "#e15759"]);

                // Add bars
                svg.selectAll(".bar")
                    .data(chartData)
                    .enter()
                    .append("rect")
                    .attr("class", "bar")
                    .attr("x", (d) => x(d.cause))
                    .attr("y", (d) => y(d.count))
                    .attr("width", x.bandwidth())
                    .attr("height", (d) => innerHeight - y(d.count))
                    .attr("fill", (d) => color(d.cause));

                // Add x-axis
                svg.append("g")
                    .attr("transform", `translate(0,${innerHeight})`)
                    .call(d3.axisBottom(x))
                    .selectAll("text")
                    .style("text-transform", "capitalize")
                    .style("font-size", "12px")
                    .attr("transform", "rotate(-45)") // Rotate labels
                    .attr("text-anchor", "end") // Align the rotated text
                    .attr("dx", "-0.8em") // Adjust horizontal position
                    .attr("dy", "0.15em"); // Adjust vertical position

                // Add y-axis with custom ticks
                svg.append("g")
                    .call(
                        d3
                            .axisLeft(y)
                            .ticks(
                                Math.ceil(d3.max(chartData, (d) => d.count) / 5)
                            ) // Show ticks every 5 units
                            .tickFormat((d) => d)
                    )
                    .selectAll("text")
                    .style("font-size", "12px");

                // Update title
                svg.append("text")
                    .attr("x", innerWidth / 2)
                    .attr("y", -margin.top / 2)
                    .attr("text-anchor", "middle")
                    .style("font-size", "16px")
                    .style("font-weight", "bold")
                    .text("Nonprofits by Cause");

                // Update x-axis label
                svg.append("text")
                    .attr("x", innerWidth / 2)
                    .attr("y", innerHeight + margin.bottom - 10) // Moved lower
                    .attr("text-anchor", "middle")
                    .style("font-size", "14px")
                    .text("Cause");

                // Add bars labels
                svg.selectAll(".bar-label")
                    .data(chartData)
                    .enter()
                    .append("text")
                    .attr("class", "bar-label")
                    .attr("x", (d) => x(d.cause) + x.bandwidth() / 2)
                    .attr("y", (d) => y(d.count) - 5)
                    .attr("text-anchor", "middle")
                    .style("font-size", "12px")
                    .text((d) => d.count);

                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching nonprofit data:", error);
                setError(error.message);
                setLoading(false);
            });
    }, []);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="flex flex-col items-center text-center p-4">
            <svg
                id="nonprofit-chart"
                width="400"
                height="400"
                className="mb-8"
                style={{ maxWidth: "100%", height: "auto" }}
            ></svg>
        </div>
    );
}
