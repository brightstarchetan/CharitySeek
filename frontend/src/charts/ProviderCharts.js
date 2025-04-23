import React from "react";

import svgChart4 from "./svgs/svgexport-4.svg";
import svgChart5 from "./svgs/svgexport-5.svg";
import CharitiesChart from "./svgs/CharitiesChart.svg";

function ProviderCharts() {
    return (
        <div className="container my-4" style={{ paddingTop: "70px" }}>
            <h2 className="text-center mb-5">
                Explore visualizations for our developer site, ASPIRE below:
            </h2>

            <div className="d-flex justify-content-center align-items-center mb-4">
                <div className="text-center" style={{ maxWidth: "800px" }}>
                    <img
                        src={svgChart4}
                        alt="Athletes Medal Distribution Chart"
                        className="img-fluid"
                    />
                </div>
            </div>

            <div className="d-flex justify-content-center align-items-center mb-4">
                <div className="text-center" style={{ maxWidth: "800px" }}>
                    <img
                        src={svgChart5}
                        alt="Events Timeline Chart"
                        className="img-fluid"
                    />
                </div>
            </div>

            <div className="d-flex justify-content-center align-items-center mb-4">
                <div className="text-center" style={{ maxWidth: "800px" }}>
                    <img
                        src={CharitiesChart}
                        alt="Charity Athlete Distribution Chart"
                        className="img-fluid"
                    />
                </div>
            </div>

            <h1 className="text-center mb-6 fw-bold">ASPIRE Critiques</h1>
            <p className="text-center mb-6 fw-bold">What did they do well?</p>
            <p className="text-center mb-4">
                ASPIRE successfully created an interactive and responsive
                website to promote adaptive atheletes, and connect users with
                how to support adaptive sports and atheletes.
            </p>

            <p className="text-center mb-6 fw-bold">
                {" "}
                How effective was their RESTful API?
            </p>
            <p className="text-center mb-4">
                ASPIRE's RESTful API was very helpful for creating our
                visualizations. The API was very simple to use, and the
                documentation was very helpful to learn how to use their API.
            </p>

            <p className="text-center mb-6 fw-bold">
                {" "}
                How well did they implement your user stories?
            </p>
            <p className="text-center mb-4">
                ASPIRE did a good job responding to and implementing our user
                stories. They always promptly responded, giving us time
                estimates and communicating when a user story was out of scope.
                They successfully implemented most of our user stories, and when
                it wasn't possible they gave us reasonable alternatives.
            </p>

            <p className="text-center mb-6 fw-bold">
                {" "}
                What did we learn from their website?
            </p>
            <p className="text-center mb-4">
                We learned from their website that we could organize our about
                page into cards, which organized our information and made it
                more pretty.
            </p>

            <p className="text-center mb-6 fw-bold">
                {" "}
                What can they do better?
            </p>
            <p className="text-center mb-4">
                I think they could try and make their loading screens more
                interesting as currently it is just a static animation. Perhaps
                a full screen animation could help hide some of the loading
                screens better.
            </p>

            <p className="text-center mb-6 fw-bold">
                {" "}
                What puzzles us about their website?
            </p>
            <p className="text-center mb-4">
                We wonder how they got their email us link to work and whether
                they actually check that email.
            </p>
        </div>
    );
}

export default ProviderCharts;
