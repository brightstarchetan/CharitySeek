import React, { useEffect, useRef, useState } from "react";
import * as d3 from "d3";

const AthletesChart = () => {
    const svgRef = useRef();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch(
            "https://cs373-backend.aspireathletes.me/athletes?eventIds=6&charityIds=2"
        )
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch data");
                }
                return response.json();
            })
            .then((athleteData) => {
                // Set up dimensions
                const margin = { top: 40, right: 60, bottom: 60, left: 60 };
                const width = 650 - margin.left - margin.right;
                const height = 400 - margin.top - margin.bottom;

                // Clear any existing SVG content
                d3.select(svgRef.current).selectAll("*").remove();

                // Create SVG
                const svg = d3
                    .select(svgRef.current)
                    .attr("width", width + margin.left + margin.right)
                    .attr("height", height + margin.top + margin.bottom)
                    .append("g")
                    .attr(
                        "transform",
                        `translate(${margin.left},${margin.top})`
                    );

                // Prepare data for histogram
                const medalTypes = ["gold", "silver", "bronze"];
                const medalCounts = {};

                // Initialize medal counts
                medalTypes.forEach((type) => {
                    medalCounts[type] = [0, 0, 0, 0]; // Counts for 0, 1, 2, 3 medals
                });

                // Count occurrences of each medal count
                athleteData.forEach((athlete) => {
                    medalTypes.forEach((type) => {
                        const count = athlete[type];
                        if (count >= 0 && count <= 3) {
                            medalCounts[type][count]++;
                        }
                    });
                });

                // Define color scale for medal types
                const colorScale = d3
                    .scaleOrdinal()
                    .domain(medalTypes)
                    .range(["#FFD700", "#C0C0C0", "#CD7F32"]);

                // Set up scales
                const x = d3
                    .scaleBand()
                    .domain([0, 1, 2, 3])
                    .range([0, width])
                    .padding(0.2);

                const xGrouped = d3
                    .scaleBand()
                    .domain(medalTypes)
                    .range([0, x.bandwidth()])
                    .padding(0.05);

                const y = d3
                    .scaleLinear()
                    .domain([
                        0,
                        d3.max(Object.values(medalCounts).flat()) + 0.5,
                    ])
                    .range([height, 0]);

                // Create and add axes
                svg.append("g")
                    .attr("transform", `translate(0,${height})`)
                    .call(d3.axisBottom(x).tickFormat((d) => d))
                    .append("text")
                    .attr("x", width / 2)
                    .attr("y", 40)
                    .attr("fill", "black")
                    .attr("text-anchor", "middle");

                svg.append("g")
                    .call(
                        d3
                            .axisLeft(y)
                            .ticks(5)
                            .tickFormat((d) => Math.floor(d))
                    )
                    .append("text")
                    .attr("transform", "rotate(-90)")
                    .attr("y", -40)
                    .attr("x", -height / 2)
                    .attr("fill", "black")
                    .attr("text-anchor", "middle")
                    .text("Number of Athletes");

                // Add title
                svg.append("text")
                    .attr("x", width / 2)
                    .attr("y", -15)
                    .attr("text-anchor", "middle")
                    .style("font-size", "16px")
                    .style("font-weight", "bold")
                    .text(
                        "Distribution of Medal Types Among Paralympic Athletes"
                    );

                // Draw the grouped bars for each medal count
                [0, 1, 2, 3].forEach((medalCount) => {
                    medalTypes.forEach((type, i) => {
                        svg.append("rect")
                            .attr("x", x(medalCount) + xGrouped(type))
                            .attr("y", y(medalCounts[type][medalCount]))
                            .attr("width", xGrouped.bandwidth())
                            .attr(
                                "height",
                                height - y(medalCounts[type][medalCount])
                            )
                            .attr("fill", colorScale(type))
                            .attr("stroke", "white")
                            .attr("stroke-width", 1);

                        // Add count labels on top of bars
                        if (medalCounts[type][medalCount] > 0) {
                            svg.append("text")
                                .attr(
                                    "x",
                                    x(medalCount) +
                                        xGrouped(type) +
                                        xGrouped.bandwidth() / 2
                                )
                                .attr("y", y(medalCounts[type][medalCount]) - 5)
                                .attr("text-anchor", "middle")
                                .style("font-size", "12px")
                                .text(medalCounts[type][medalCount]);
                        }
                    });
                });

                // Add x-axis label
                svg.append("text")
                    .attr("x", width / 2)
                    .attr("y", height + 40)
                    .attr("text-anchor", "middle")
                    .text("Number of Medals Per Athlete");

                // Add legend
                const legend = svg
                    .append("g")
                    .attr("transform", `translate(${width - 15}, 0)`);

                medalTypes.forEach((type, i) => {
                    const legendRow = legend
                        .append("g")
                        .attr("transform", `translate(0, ${i * 20})`);

                    legendRow
                        .append("rect")
                        .attr("width", 15)
                        .attr("height", 15)
                        .attr("fill", colorScale(type));

                    legendRow
                        .append("text")
                        .attr("x", 20)
                        .attr("y", 12)
                        .style("text-transform", "capitalize")
                        .text(type);
                });

                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching athlete data:", error);
                setError(error.message);
                setLoading(false);
            });
    }, []);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="flex flex-col items-center justify-center p-4">
            <svg ref={svgRef} className="bg-white rounded shadow"></svg>
        </div>
    );
};

export default AthletesChart;
