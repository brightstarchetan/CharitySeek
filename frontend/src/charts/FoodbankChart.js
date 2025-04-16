import React, { useEffect, useRef, useState } from "react";
import * as d3 from "d3";

export default function FoodbankChart() {
    const svgRef = useRef();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch("https://api.charityseek.me/api/foodbank")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch data");
                }
                return response.json();
            })
            .then((data) => {
                // Transform API data into the format we need
                const foodBanks = data["foodbank:"].map((item) => ({
                    id: item[0],
                    name: item[1],
                    url: item[2],
                    distance: item[3],
                    address: item[4],
                    city: item[6],
                    state: item[7],
                    zip: item[8],
                    service: item[10],
                    category: item[11],
                }));

                // Set up chart dimensions
                const width = 600;
                const height = 400;
                const margin = { top: 30, right: 30, bottom: 60, left: 50 };
                const innerWidth = width - margin.left - margin.right;
                const innerHeight = height - margin.top - margin.bottom;

                // Clear any existing SVG
                d3.select("#foodbank-chart").selectAll("*").remove();

                // Create SVG
                const svg = d3
                    .select("#foodbank-chart")
                    .attr("viewBox", `0 0 ${width} ${height}`)
                    .append("g")
                    .attr(
                        "transform",
                        `translate(${margin.left},${margin.top})`
                    );

                // Create a distance scale
                const xScale = d3
                    .scaleLinear()
                    .domain([0, d3.max(foodBanks, (d) => d.distance) * 1.1])
                    .range([0, innerWidth]);

                // Define histogram parameters
                const histogram = d3
                    .histogram()
                    .value((d) => d.distance)
                    .domain(xScale.domain())
                    .thresholds(xScale.ticks(5));

                // Generate bins
                const bins = histogram(foodBanks);

                // Y scale for bin counts
                const yScale = d3
                    .scaleLinear()
                    .domain([0, d3.max(bins, (d) => d.length)])
                    .nice()
                    .range([innerHeight, 0]);

                // Add the bars
                svg.selectAll("rect")
                    .data(bins)
                    .enter()
                    .append("rect")
                    .attr("x", (d) => xScale(d.x0) + 1)
                    .attr("width", (d) =>
                        Math.max(0, xScale(d.x1) - xScale(d.x0) - 1)
                    )
                    .attr("y", (d) => yScale(d.length))
                    .attr("height", (d) => innerHeight - yScale(d.length))
                    .attr("fill", "#4292c6")
                    .attr("stroke", "white")
                    .attr("stroke-width", 1);

                // Add count labels above bars
                svg.selectAll(".count-label")
                    .data(bins)
                    .enter()
                    .append("text")
                    .attr("class", "count-label")
                    .attr(
                        "x",
                        (d) => xScale(d.x0) + (xScale(d.x1) - xScale(d.x0)) / 2
                    )
                    .attr("y", (d) => yScale(d.length) - 5)
                    .attr("text-anchor", "middle")
                    .text((d) => (d.length > 0 ? d.length : ""))
                    .style("font-size", "12px")
                    .style("font-weight", "bold");

                // Add X axis
                svg.append("g")
                    .attr("transform", `translate(0,${innerHeight})`)
                    .call(d3.axisBottom(xScale).tickFormat((d) => `${d} mi`))
                    .selectAll("text")
                    .style("font-size", "12px");

                // Add Y axis
                svg.append("g")
                    .call(d3.axisLeft(yScale).tickFormat(d3.format("d")))
                    .selectAll("text")
                    .style("font-size", "12px");

                // Add title
                svg.append("text")
                    .attr("x", innerWidth / 2)
                    .attr("y", -10)
                    .attr("text-anchor", "middle")
                    .style("font-size", "16px")
                    .style("font-weight", "bold")
                    .text("Food Banks by Distance");

                // Add X axis label
                svg.append("text")
                    .attr("x", innerWidth / 2)
                    .attr("y", innerHeight + 40)
                    .attr("text-anchor", "middle")
                    .style("font-size", "14px")
                    .text("Distance (miles)");

                // Add Y axis label
                svg.append("text")
                    .attr("transform", "rotate(-90)")
                    .attr("x", -innerHeight / 2)
                    .attr("y", -30)
                    .attr("text-anchor", "middle")
                    .style("font-size", "14px")
                    .text("Number of Food Banks");

                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching food bank data:", error);
                setError(error.message);
                setLoading(false);
            });
    }, []);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="flex flex-col items-center text-center p-4">
            <svg
                id="foodbank-chart"
                width="600"
                height="400"
                className="mb-8"
                style={{ maxWidth: "100%", height: "auto" }}
            ></svg>
        </div>
    );
}
