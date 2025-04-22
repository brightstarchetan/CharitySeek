import React from "react";
import svgChart1 from "./svgs/svgexport-1.svg";
import svgChart2 from "./svgs/svgexport-2.svg";
import svgChart3 from "./svgs/svgexport-3.svg";
import svgChart4 from "./svgs/svgexport-4.svg";
import svgChart5 from "./svgs/svgexport-5.svg";
import CharitiesChart from "./svgs/CharitiesChart.svg";

function Charts() {
    return (
        <div className="container my-4" style={{ paddingTop: "70px" }}>
            <h1 className="text-center mb-4">Visualizations</h1>
            <h2 className="text-center mb-5">
                Explore visualizations for this site below:
            </h2>

            <div className="mb-4">
                <img
                    src={svgChart1}
                    alt="Nonprofit Distribution Chart"
                    className="img-fluid"
                />
            </div>
            <div className="mb-4">
                <img
                    src={svgChart2}
                    alt="Foodbank Distribution Chart"
                    className="img-fluid"
                />
            </div>
            <div className="mb-4">
                <img
                    src={svgChart3}
                    alt="Volunteer Events Chart"
                    className="img-fluid"
                />
            </div>

            <h1 className="text-center mb-6 fw-bold">Self-Critques</h1>
            <p className="text-center mb-6 fw-bold">What did we do well?</p>
            <p className="text-center mb-4">
                We successfully created a user-friendly website that connects
                people in Austin with local charity resources. The interface was
                intuitive, and we were able to gather and visualize valuable
                data about different organizations, their services, and how
                individuals can access them. Our teamwork and communication were
                strong, which helped us stay on track and meet deadlines.
            </p>

            <p className="text-center mb-6 fw-bold"> What did we learn?</p>
            <p className="text-center mb-4">
                {" "}
                We learned how to work collaboratively on a full-stack web
                development project using continuous integration principles,
                from ux design and pagination to RESTful APIs and cloud
                deployment. We also gained insight into the nonprofit ecosystem
                in Austin and the importance of accessible, centralized
                information for community support services.{" "}
            </p>

            <p className="text-center mb-6 fw-bold">
                {" "}
                What did we teach each other?
            </p>
            <p className="text-center mb-4">
                We shared knowledge in a variety of areas: some of us improved
                our front-end skills using React/Bootstrap, others got more
                comfortable with Gitlab pipelines, and we all helped each other
                troubleshoot issues ranging from pipeline failures to
                dockerfiles.
            </p>

            <p className="text-center mb-6 fw-bold"> What can we do better?</p>
            <p className="text-center mb-4">
                In the future, we could probably work on integrating the actual
                Google Maps API rather than hardcoding the maps. We could also
                look into adding animations to make our data more clear.
            </p>

            <h2 className="text-center mb-5">
                Explore visualizations for our developer site, ASPIRE below:
            </h2>
            <div className="mb-4">
                <img
                    src={svgChart4}
                    alt="Athletes Medal Distribution Chart"
                    className="img-fluid"
                />
            </div>
            <div className="mb-4">
                <img
                    src={svgChart5}
                    alt="Events Timeline Chart"
                    className="img-fluid"
                />
            </div>
            <div className="mb-4">
                <img
                    src={CharitiesChart}
                    alt="Charity Athlete Distribution Chart"
                    className="img-fluid"
                />
            </div>
        </div>
    );
}

export default Charts;
