import React, { useState, useEffect, useRef } from "react";
import * as d3 from "d3";

const EventsChart = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const svgRef = useRef();

    useEffect(() => {
        const fetchAllData = async () => {
            try {
                setLoading(true);

                // Fetch data for athletes 1-4
                const athleteIds = [1, 2, 3, 4];
                const promises = athleteIds.map((id) =>
                    fetch(
                        `https://cs373-backend.aspireathletes.me/events?athleteIds=${id}&charityIds=2`
                    ).then((response) => {
                        if (!response.ok)
                            throw new Error(
                                `HTTP error! status: ${response.status}`
                            );
                        return response.json();
                    })
                );

                const results = await Promise.all(promises);

                // Combine and process all events data
                const processedData = results.flat().reduce((acc, event) => {
                    const existingEvent = acc.find(
                        (e) => e.date === event.date && e.name === event.name
                    );

                    if (existingEvent) {
                        // Merge athletes arrays and remove duplicates
                        existingEvent.athletes = [
                            ...new Set([
                                ...existingEvent.athletes,
                                ...event.athletes,
                            ]),
                        ];
                    } else {
                        acc.push({
                            date: new Date(event.date),
                            event: event.name,
                            athleteCount: event.athletes.length,
                        });
                    }

                    return acc;
                }, []);

                // Sort by date
                processedData.sort((a, b) => a.date - b.date);

                setData(processedData);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching event data:", err);
                setError("Failed to fetch event data");
                setLoading(false);
            }
        };

        fetchAllData();
    }, []);

    useEffect(() => {
        if (!data) return;

        // Set up chart dimensions
        const margin = { top: 40, right: 150, bottom: 60, left: 60 };
        const width = 800 - margin.left - margin.right;
        const height = 500 - margin.top - margin.bottom;

        // Clear any existing SVG content
        d3.select(svgRef.current).selectAll("*").remove();

        // Create SVG
        const svg = d3
            .select(svgRef.current)
            .attr("width", width + margin.left + margin.right)
            .attr("height", height + margin.top + margin.bottom)
            .append("g")
            .attr("transform", `translate(${margin.left},${margin.top})`);

        // Group data by Olympic event
        const events = Array.from(new Set(data.map((d) => d.event)));
        const nestedData = events.map((eventName) => {
            const values = data
                .filter((d) => d.event === eventName)
                .sort((a, b) => a.date - b.date);
            return {
                event: eventName,
                values: values,
            };
        });

        // Set up scales
        const x = d3
            .scaleTime()
            .domain(d3.extent(data, (d) => d.date))
            .range([0, width]);

        const y = d3
            .scaleLinear()
            .domain([0, d3.max(data, (d) => d.athleteCount) * 1.1])
            .range([height, 0]);

        const color = d3
            .scaleOrdinal()
            .domain(events)
            .range(["#1f77b4", "#ff7f0e", "#2ca02c", "#d62728", "#9467bd"]);

        // Add X axis with formatted dates
        svg.append("g")
            .attr("transform", `translate(0,${height})`)
            .call(d3.axisBottom(x).tickFormat(d3.timeFormat("%Y-%m-%d")))
            .selectAll("text")
            .style("text-anchor", "end")
            .attr("dx", "-.8em")
            .attr("dy", ".15em")
            .attr("transform", "rotate(-45)");

        // Add X axis label
        svg.append("text")
            .attr("x", width / 2)
            .attr("y", height + margin.bottom - 5)
            .style("text-anchor", "middle")
            .text("Date");

        // Add Y axis
        svg.append("g").call(d3.axisLeft(y).ticks(10));

        // Add Y axis label
        svg.append("text")
            .attr("transform", "rotate(-90)")
            .attr("y", -margin.left + 15)
            .attr("x", -height / 2)
            .attr("text-anchor", "middle")
            .text("Number of Athletes");

        // Add title
        svg.append("text")
            .attr("x", width / 2)
            .attr("y", -margin.top / 2)
            .attr("text-anchor", "middle")
            .style("font-size", "18px")
            .style("font-weight", "bold")
            .text("Olympic Athlete Participation Over Time");

        // Define line generator
        const line = d3
            .line()
            .x((d) => x(d.date))
            .y((d) => y(d.athleteCount))
            .curve(d3.curveMonotoneX);

        // Add lines for each Olympic event
        nestedData.forEach((event) => {
            // Add the line path
            svg.append("path")
                .datum(event.values)
                .attr("fill", "none")
                .attr("stroke", color(event.event))
                .attr("stroke-width", 3)
                .attr("d", line);

            // Add data points
            svg.selectAll(`.dot-${event.event.replace(/\s+/g, "-")}`)
                .data(event.values)
                .enter()
                .append("circle")
                .attr("class", `dot-${event.event.replace(/\s+/g, "-")}`)
                .attr("cx", (d) => x(d.date))
                .attr("cy", (d) => y(d.athleteCount))
                .attr("r", 5)
                .attr("fill", color(event.event))
                .attr("stroke", "#fff")
                .attr("stroke-width", 1.5)
                .append("title")
                .text(
                    (d) =>
                        `${event.event}\nDate: ${d3.timeFormat("%Y-%m-%d")(d.date)}\nAthletes: ${d.athleteCount}`
                );

            // Add data labels
            svg.selectAll(`.label-${event.event.replace(/\s+/g, "-")}`)
                .data(event.values)
                .enter()
                .append("text")
                .attr("class", `label-${event.event.replace(/\s+/g, "-")}`)
                .attr("x", (d) => x(d.date))
                .attr("y", (d) => y(d.athleteCount) - 10)
                .attr("text-anchor", "middle")
                .style("font-size", "10px")
                .style("font-weight", "bold")
                .style("fill", color(event.event))
                .text((d) => d.athleteCount);
        });

        // Add legend
        const legend = svg
            .append("g")
            .attr("transform", `translate(${width + 20}, 20)`);

        events.forEach((event, i) => {
            const legendRow = legend
                .append("g")
                .attr("transform", `translate(0, ${i * 25})`);

            legendRow
                .append("rect")
                .attr("width", 15)
                .attr("height", 15)
                .attr("fill", color(event));

            legendRow.append("text").attr("x", 25).attr("y", 12).text(event);
        });
    }, [data]);

    if (loading)
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-lg">Loading Olympic athlete data...</div>
            </div>
        );

    if (error)
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-lg text-red-500">{error}</div>
            </div>
        );

    return (
        <div className="flex flex-col items-center justify-center p-4">
            <svg ref={svgRef} className="bg-white rounded shadow"></svg>
        </div>
    );
};

export default EventsChart;
