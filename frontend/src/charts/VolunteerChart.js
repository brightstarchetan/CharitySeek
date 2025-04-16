import { useState, useEffect } from "react";
import * as d3 from "d3";

export default function VolunteerEventsByCategoryPieChart() {
    const [hoveredSlice, setHoveredSlice] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [chartData, setChartData] = useState([]);

    useEffect(() => {
        fetch("https://api.charityseek.me/api/volunteer")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch data");
                }
                return response.json();
            })
            .then((data) => {
                // Process data for the pie chart - group by official category
                const processedData = data["volunteer:"].reduce(
                    (acc, event) => {
                        const category = event[7]; // cause is at index 7
                        const id = event[0];
                        const title = event[2].split(",")[0];
                        const spotsText = event[5];
                        const date = event[3];
                        const time = event[4];
                        const duration = event[18] || 0;
                        const day = event[8];

                        if (!acc[category]) {
                            acc[category] = {
                                category,
                                count: 0,
                                events: [],
                            };
                        }

                        acc[category].count += 1;
                        acc[category].events.push({
                            id,
                            title,
                            date,
                            time,
                            day,
                            spotsText,
                            duration,
                        });

                        return acc;
                    },
                    {}
                );

                // Convert to array for D3
                const formattedData = Object.values(processedData);

                // Format category names for display (capitalize first letter)
                formattedData.forEach((item) => {
                    item.displayName =
                        item.category.charAt(0).toUpperCase() +
                        item.category.slice(1);
                });

                setChartData(formattedData);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching volunteer data:", error);
                setError(error.message);
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        if (!chartData.length) return;

        // Increase dimensions to accommodate labels
        const width = 600; // Increased from 400
        const height = 600; // Increased from 400
        const margin = 120; // Add margin for labels
        const radius = Math.min(width - 2 * margin, height - 2 * margin) / 2;

        // Clear any existing SVG
        d3.select("#pie-chart").selectAll("*").remove();

        // Create the SVG with larger viewBox
        const svg = d3
            .select("#pie-chart")
            .attr("viewBox", `0 0 ${width} ${height}`)
            .append("g")
            .attr("transform", `translate(${width / 2}, ${height / 2})`);

        // Set up the pie generator
        const pie = d3
            .pie()
            .value((d) => d.count)
            .sort(null);

        // Set up the arc generator
        const arc = d3
            .arc()
            .innerRadius(radius * 0.3) // Create a donut chart
            .outerRadius(radius * 0.8);

        // Set up the outer arc for labels
        const outerArc = d3
            .arc()
            .innerRadius(radius * 0.9)
            .outerRadius(radius * 0.9);

        // Color scale for categories
        const color = d3
            .scaleOrdinal()
            .domain(chartData.map((d) => d.category))
            .range(["#2ca02c", "#1f77b4"]);

        // Generate the pie slices
        const slices = svg
            .selectAll(".slice")
            .data(pie(chartData))
            .enter()
            .append("g")
            .attr("class", "slice");

        // Draw the pie slices
        slices
            .append("path")
            .attr("d", arc)
            .attr("fill", (d) => color(d.data.category))
            .attr("stroke", "white")
            .style("stroke-width", "2px")
            .style("opacity", (d) =>
                hoveredSlice === d.data.category ? 1 : 0.8
            )
            .on("mouseover", (event, d) => {
                setHoveredSlice(d.data.category);
            })
            .on("mouseout", () => {
                setHoveredSlice(null);
            });

        // Add percentage labels inside the donut
        slices
            .append("text")
            .attr("transform", (d) => `translate(${arc.centroid(d)})`)
            .attr("text-anchor", "middle")
            .attr("dy", ".35em")
            .text(
                (d) =>
                    `${Math.round((d.data.count / chartData.reduce((sum, item) => sum + item.count, 0)) * 100)}%`
            )
            .style("font-size", "14px")
            .style("font-weight", "bold")
            .style("fill", "white");

        // Add category labels outside
        const labels = svg
            .selectAll(".label")
            .data(pie(chartData))
            .enter()
            .append("text")
            .attr("dy", ".35em")
            .text((d) => `${d.data.displayName} (${d.data.count})`)
            .attr("transform", (d) => {
                const pos = outerArc.centroid(d);
                const midAngle = d.startAngle + (d.endAngle - d.startAngle) / 2;
                pos[0] = radius * 0.95 * (midAngle < Math.PI ? 1 : -1);
                return `translate(${pos})`;
            })
            .style("text-anchor", (d) => {
                const midAngle = d.startAngle + (d.endAngle - d.startAngle) / 2;
                return midAngle < Math.PI ? "start" : "end";
            })
            .style("font-size", "14px")
            .style("font-weight", "bold");

        // Add lines connecting slices to labels
        svg.selectAll(".line")
            .data(pie(chartData))
            .enter()
            .append("polyline")
            .attr("points", (d) => {
                const pos = outerArc.centroid(d);
                const midAngle = d.startAngle + (d.endAngle - d.startAngle) / 2;
                pos[0] = radius * 0.95 * (midAngle < Math.PI ? 1 : -1);
                return [arc.centroid(d), outerArc.centroid(d), pos];
            })
            .style("fill", "none")
            .style("stroke", "black")
            .style("stroke-width", "1px");

        // Add a title
        svg.append("text")
            .attr("text-anchor", "middle")
            .attr("transform", "translate(0, -160)")
            .text("Volunteer Events by Cause")
            .style("font-size", "16px")
            .style("font-weight", "bold");

        // Add total events count in the center
        svg.append("text")
            .attr("text-anchor", "middle")
            .attr("dy", "-0.5em")
            .text(`${chartData.reduce((sum, item) => sum + item.count, 0)}`)
            .style("font-size", "24px")
            .style("font-weight", "bold");

        svg.append("text")
            .attr("text-anchor", "middle")
            .attr("dy", "1em")
            .text("Events")
            .style("font-size", "14px");
    }, [hoveredSlice, chartData]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;
    if (!chartData.length) return <div>No data available</div>;

    return (
        <div className="flex flex-col items-center text-center p-4">
            <svg
                id="pie-chart"
                width="600"
                height="600"
                className="mb-8"
                style={{ maxWidth: "100%", height: "auto" }}
            ></svg>
        </div>
    );
}
