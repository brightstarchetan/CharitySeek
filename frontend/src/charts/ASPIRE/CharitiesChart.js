import React, { useEffect, useRef, useState } from "react";
import * as d3 from "d3";

export default function CharitiesChart() {
    const svgRef = useRef(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch("https://cs373-backend.aspireathletes.me/charities")
            .then((response) => {
                if (!response.ok) throw new Error("Failed to fetch data");
                return response.json();
            })
            .then((charities) => {
                // Transform data to count athletes per charity
                const data = charities.map((charity) => ({
                    name: charity.name,
                    athletes: charity.athletes.length,
                }));

                // Set the dimensions and margins of the graph
                const margin = { top: 40, right: 30, bottom: 50, left: 60 };
                const width = 600 - margin.left - margin.right;
                const height = 400 - margin.top - margin.bottom;

                // Clear any existing SVG content
                d3.select(svgRef.current).selectAll("*").remove();

                // Create the SVG element
                const svg = d3
                    .select(svgRef.current)
                    .attr("width", width + margin.left + margin.right)
                    .attr("height", height + margin.top + margin.bottom)
                    .append("g")
                    .attr(
                        "transform",
                        `translate(${margin.left},${margin.top})`
                    );

                // Extract just the athlete counts for the histogram
                const athleteCounts = data.map((d) => d.athletes);

                // Define bin parameters
                const maxAthletes = d3.max(athleteCounts);
                const binCount = 8;

                // Create the bins using d3.histogram
                const histogram = d3
                    .histogram()
                    .domain([0, maxAthletes])
                    .thresholds(
                        d3.range(0, maxAthletes, maxAthletes / binCount)
                    );

                const bins = histogram(athleteCounts);

                // X axis: scale and draw
                const x = d3
                    .scaleLinear()
                    .domain([0, maxAthletes])
                    .range([0, width]);

                svg.append("g")
                    .attr("transform", `translate(0,${height})`)
                    .call(d3.axisBottom(x));

                // Add X axis label
                svg.append("text")
                    .attr("x", width / 2)
                    .attr("y", height + margin.bottom - 10)
                    .attr("text-anchor", "middle")
                    .text("Number of Athletes");

                // Y axis: scale and draw
                const y = d3
                    .scaleLinear()
                    .range([height, 0])
                    .domain([0, d3.max(bins, (d) => d.length)]);

                svg.append("g").call(d3.axisLeft(y));

                // Add Y axis label
                svg.append("text")
                    .attr("transform", "rotate(-90)")
                    .attr("x", -height / 2)
                    .attr("y", -margin.left + 15)
                    .attr("text-anchor", "middle")
                    .text("Number of Charities");

                // Add title
                svg.append("text")
                    .attr("x", width / 2)
                    .attr("y", -margin.top / 2)
                    .attr("text-anchor", "middle")
                    .style("font-size", "16px")
                    .style("font-weight", "bold")
                    .text("Distribution of Charities by Athlete Count");

                // Append the bars
                svg.selectAll("rect")
                    .data(bins)
                    .enter()
                    .append("rect")
                    .attr("x", (d) => x(d.x0))
                    .attr("width", (d) => Math.max(0, x(d.x1) - x(d.x0) - 1))
                    .attr("y", (d) => y(d.length))
                    .attr("height", (d) => height - y(d.length))
                    .style("fill", "#4e79a7");

                // Add bin labels
                svg.selectAll(".binlabel")
                    .data(bins)
                    .enter()
                    .append("text")
                    .attr("class", "binlabel")
                    .attr("x", (d) => x(d.x0) + (x(d.x1) - x(d.x0)) / 2)
                    .attr("y", (d) => y(d.length) - 5)
                    .attr("text-anchor", "middle")
                    .style("font-size", "12px")
                    .text((d) => (d.length > 0 ? d.length : ""));

                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching charity data:", error);
                setError(error.message);
                setLoading(false);
            });
    }, []);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="flex flex-col items-center justify-center p-4">
            <svg ref={svgRef}></svg>
        </div>
    );
}
